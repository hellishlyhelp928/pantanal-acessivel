import { describe, expect, it, vi } from "vitest";
import {
  createProgressService,
  LEGACY_PROGRESS_STORAGE_KEY,
  PROGRESS_STORAGE_KEY,
} from "../../src/services/progress/progress-service.js";
import { mountJourneyProgress } from "../../src/components/common/journey-progress.js";
import { mountAchievementCelebration } from "../../src/components/common/achievement-celebration.js";

function memoryStorage(initial = null, key = PROGRESS_STORAGE_KEY) {
  const values = new Map(initial ? [[key, initial]] : []);
  return {
    get: (storageKey) => values.get(storageKey) ?? null,
    set: (storageKey, value) => {
      values.set(storageKey, structuredClone(value));
      return true;
    },
    remove: (storageKey) => values.delete(storageKey),
    values,
  };
}

describe("local progress service", () => {
  it("records known topics and derives their seals from activity", () => {
    const progress = createProgressService(memoryStorage());
    const result = progress.visitTopic("water");
    expect(result.progress.visitedTopics).toEqual(["water"]);
    expect(result.progress.achievements).toEqual([
      "first-discovery",
      "water-explorer",
    ]);
    expect(progress.visitTopic("unknown").progress.visitedTopics).toEqual([
      "water",
    ]);
  });

  it("persists only source activities and restores derived awards", () => {
    const storage = memoryStorage();
    const progress = createProgressService(storage);
    progress.visitTopic("fauna");
    progress.completeGame("visual-pairs");
    const stored = storage.values.get(PROGRESS_STORAGE_KEY);
    expect(stored).toEqual({
      version: 2,
      visitedTopics: ["fauna"],
      completedGames: ["visual-pairs"],
    });
    expect(JSON.stringify(stored)).not.toMatch(/email|name|age|school|user/i);

    const restored = createProgressService(storage).getProgress();
    expect(restored.visitedTopics).toEqual(["fauna"]);
    expect(restored.completedGames).toEqual(["visual-pairs"]);
    expect(restored.achievements).toContain("fauna-observer");
  });

  it("migrates v1 activities without losing progress and derives old seals", () => {
    const storage = memoryStorage(
      {
        version: 1,
        visitedTopics: ["water", "fauna", "invalid"],
        completedGames: ["visual-pairs"],
        discoveries: ["water", "fauna"],
        achievements: ["challenge-keeper"],
      },
      LEGACY_PROGRESS_STORAGE_KEY,
    );
    const progress = createProgressService(storage);
    expect(progress.getProgress()).toEqual({
      version: 2,
      visitedTopics: ["water", "fauna"],
      completedGames: ["visual-pairs"],
      achievements: ["first-discovery", "water-explorer", "fauna-observer"],
    });
    expect(storage.values.get(PROGRESS_STORAGE_KEY)).toEqual({
      version: 2,
      visitedTopics: ["water", "fauna"],
      completedGames: ["visual-pairs"],
    });
    expect(storage.values.has(LEGACY_PROGRESS_STORAGE_KEY)).toBe(false);
  });

  it("keeps the v1 source if a migration write fails", () => {
    const stored = {
      version: 1,
      visitedTopics: ["vegetation"],
      completedGames: [],
    };
    const service = createProgressService({
      get: (key) => (key === LEGACY_PROGRESS_STORAGE_KEY ? stored : null),
      set: () => false,
      remove: vi.fn(),
    });
    expect(service.getProgress().visitedTopics).toEqual(["vegetation"]);
  });

  it("unlocks challenge collection only after both games", () => {
    const progress = createProgressService(memoryStorage());
    expect(progress.completeGame("visual-pairs").newAchievements).toEqual([
      "first-discovery",
    ]);
    expect(progress.completeGame("visual-pairs").newAchievements).toEqual([]);
    expect(
      progress.completeGame("observation-challenge").newAchievements,
    ).toEqual(["challenge-keeper"]);
  });

  it("notifies subscribers synchronously once per actual activity change", () => {
    const progress = createProgressService(memoryStorage());
    const listener = vi.fn();
    const unsubscribe = progress.subscribe(listener);
    progress.visitTopic("water");
    progress.visitTopic("water");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0][0]).toMatchObject({
      type: "topic-visited",
      newAchievements: ["first-discovery", "water-explorer"],
      progress: { visitedTopics: ["water"] },
    });
    unsubscribe();
    progress.completeGame("visual-pairs");
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("updates mounted journey markup immediately and unsubscribes on cleanup", () => {
    const progress = createProgressService(memoryStorage());
    const panel = { dataset: { journeyProgress: "infantil-i" }, outerHTML: "" };
    const root = { querySelectorAll: vi.fn(() => [panel]) };
    const cleanup = mountJourneyProgress(root, progress);
    progress.visitTopic("water");
    expect(panel.outerHTML).toContain('aria-valuenow="1"');
    expect(panel.outerHTML).toContain("Descoberto");
    cleanup();
    const before = panel.outerHTML;
    progress.visitTopic("vegetation");
    expect(panel.outerHTML).toBe(before);
  });

  it("announces new seals in a dismissible celebration and cleans up its timer", () => {
    vi.useFakeTimers();
    const progress = createProgressService(memoryStorage());
    const toast = { hidden: true, innerHTML: "" };
    const handlers = new Map();
    const root = {
      querySelector: () => toast,
      addEventListener: (name, handler) => handlers.set(name, handler),
      removeEventListener: (name) => handlers.delete(name),
    };
    const cleanup = mountAchievementCelebration(root, progress);
    progress.visitTopic("water");
    expect(toast.hidden).toBe(false);
    expect(toast.innerHTML).toContain("Explorador das águas");
    handlers.get("click")({ target: { closest: () => ({}) } });
    expect(toast.hidden).toBe(true);
    cleanup();
    expect(handlers.has("click")).toBe(false);
    vi.useRealTimers();
  });

  it("keeps in-memory progress functional when storage is unavailable", () => {
    const service = createProgressService({
      get: () => null,
      set: () => false,
    });
    service.visitTopic("vegetation");
    expect(service.getProgress().achievements).toContain("green-friend");
  });
});
