import { describe, expect, it } from "vitest";
import {
  createProgressService,
  PROGRESS_STORAGE_KEY,
} from "../../src/services/progress/progress-service.js";

function memoryStorage(initial = null) {
  const values = new Map(initial ? [[PROGRESS_STORAGE_KEY, initial]] : []);
  return {
    get: (key) => values.get(key) ?? null,
    set: (key, value) => values.set(key, structuredClone(value)),
    remove: (key) => values.delete(key),
    values,
  };
}

describe("local progress service", () => {
  it("records only known topics and creates discoveries and achievements", () => {
    const storage = memoryStorage();
    const progress = createProgressService(storage);
    const result = progress.visitTopic("water");
    expect(result.progress.visitedTopics).toEqual(["water"]);
    expect(result.progress.discoveries).toEqual(["water"]);
    expect(result.newAchievements).toEqual([
      "first-discovery",
      "water-explorer",
    ]);
    expect(progress.visitTopic("unknown").progress.visitedTopics).toEqual([
      "water",
    ]);
  });

  it("persists and restores safe IDs without personal data", () => {
    const storage = memoryStorage();
    const progress = createProgressService(storage);
    progress.visitTopic("fauna");
    progress.completeGame("visual-pairs");
    const serialized = JSON.stringify(storage.values.get(PROGRESS_STORAGE_KEY));
    expect(serialized).not.toMatch(/email|name|age|school|user/i);

    const restored = createProgressService(storage).getProgress();
    expect(restored.visitedTopics).toEqual(["fauna"]);
    expect(restored.completedGames).toEqual(["visual-pairs"]);
    expect(restored.achievements).toContain("fauna-observer");
  });

  it("unlocks challenge collection only after both games and does not repeat rewards", () => {
    const progress = createProgressService(memoryStorage());
    expect(progress.completeGame("visual-pairs").newAchievements).toEqual([
      "first-discovery",
    ]);
    expect(progress.completeGame("visual-pairs").newAchievements).toEqual([]);
    expect(
      progress.completeGame("observation-challenge").newAchievements,
    ).toEqual(["challenge-keeper"]);
  });

  it("sanitizes corrupted and unknown stored values", () => {
    const storage = memoryStorage({
      visitedTopics: ["water", "water", "fake"],
      completedGames: ["unsafe"],
      discoveries: ["fauna", "unsafe"],
      achievements: ["unknown"],
      email: "private@example.invalid",
    });
    expect(createProgressService(storage).getProgress()).toEqual({
      version: 1,
      visitedTopics: ["water"],
      completedGames: [],
      discoveries: ["fauna"],
      achievements: ["first-discovery", "water-explorer"],
    });
  });

  it("derives awards from activity instead of trusting stored award IDs", () => {
    const storage = memoryStorage({ achievements: ["challenge-keeper"] });
    expect(createProgressService(storage).getProgress().achievements).toEqual(
      [],
    );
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
