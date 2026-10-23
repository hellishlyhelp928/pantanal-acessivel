import { describe, expect, it, vi } from "vitest";
import { contentSources } from "../../src/data/content-sources.js";
import {
  answerObservationChallenge,
  advanceObservationChallenge,
  createObservationChallengeState,
} from "../../src/games/observation-challenge.js";
import {
  chooseVisualPairCard,
  createVisualPairsState,
} from "../../src/games/visual-pairs.js";
import {
  InfantilIIObservationPage,
  InfantilIMatchPage,
  mountInfantilIIObservationPage,
  mountInfantilIMatchPage,
} from "../../src/pages/games/game-pages.js";
import { renderRoute, routeForHash } from "../../src/router.js";
import {
  createProgressService,
  PROGRESS_STORAGE_KEY,
} from "../../src/services/progress/progress-service.js";

function fakeRoot() {
  const content = {
    innerHTML: "",
    querySelector: vi.fn(() => ({ focus: vi.fn() })),
  };
  const announcement = { textContent: "" };
  const handlers = new Map();
  return {
    content,
    announcement,
    addEventListener: vi.fn((type, handler) => handlers.set(type, handler)),
    removeEventListener: vi.fn((type) => handlers.delete(type)),
    querySelector: vi.fn((selector) =>
      selector === "[data-game-announcement]" ? announcement : content,
    ),
    click(targets) {
      handlers.get("click")({
        target: {
          closest: (selector) => targets[selector] ?? null,
        },
      });
    },
  };
}

describe("educational minigames", () => {
  it("pairs project topic symbols without timers or scoring", () => {
    const initial = createVisualPairsState();
    expect(initial.cards).toHaveLength(6);
    expect(new Set(initial.cards.map((card) => card.topicId))).toEqual(
      new Set(["water", "vegetation", "fauna"]),
    );

    let state = chooseVisualPairCard(initial, "water-1");
    expect(state.openCardIds).toEqual(["water-1"]);
    state = chooseVisualPairCard(state, "vegetation-1");
    expect(state.matchedTopicIds).toEqual([]);
    expect(state.message).toContain("diferentes");
    state = chooseVisualPairCard(state, "fauna-1");
    expect(state.openCardIds).toEqual(["fauna-1"]);
    state = chooseVisualPairCard(state, "fauna-2");
    expect(state.matchedTopicIds).toEqual(["fauna"]);
    expect(state.message).toContain("Fauna");
  });

  it("finishes all visual pairs and can be restarted as a fresh session", () => {
    let state = createVisualPairsState();
    for (const topicId of ["water", "vegetation", "fauna"]) {
      state = chooseVisualPairCard(state, `${topicId}-1`);
      state = chooseVisualPairCard(state, `${topicId}-2`);
    }
    expect(state.matchedTopicIds).toHaveLength(3);
    expect(state.message).toContain("todos os pares");
    expect(createVisualPairsState().matchedTopicIds).toEqual([]);
  });

  it("uses only source-linked observations in Infantil II and supports retry", () => {
    let state = createObservationChallengeState();
    expect(state.challenges.map((challenge) => challenge.topicId)).toEqual([
      "water",
      "vegetation",
      "fauna",
    ]);
    for (const challenge of state.challenges) {
      expect(challenge.note).toBeTruthy();
      expect(challenge.sourceIds.length).toBeGreaterThan(0);
      expect(challenge.sourceIds.every((id) => contentSources[id])).toBe(true);
      expect(challenge.choices.map((choice) => choice.id)).toContain(
        challenge.topicId,
      );
    }

    state = answerObservationChallenge(state, "fauna");
    expect(state.feedback).toBe("try-again");
    expect(state.activeIndex).toBe(0);
    state = answerObservationChallenge(state, "water");
    expect(state.feedback).toBe("correct");
    state = advanceObservationChallenge(state);
    expect(state.activeIndex).toBe(1);
    expect(state.feedback).toBe("");
    expect(advanceObservationChallenge(state)).toBe(state);

    for (const challenge of state.challenges.slice(state.activeIndex)) {
      state = answerObservationChallenge(state, challenge.topicId);
      state = advanceObservationChallenge(state);
    }
    expect(state.feedback).toBe("complete");
  });

  it("renders age-specific game routes with a return path", () => {
    expect(routeForHash("#/jornada?origem=infantil-i").from).toBe("infantil-i");
    expect(renderRoute("#/jornada").markup).toContain("Selos de descoberta");
    const pairRoute = routeForHash("#/jogos/pares?origem=infantil-i");
    expect(pairRoute.key).toBe("jogos/pares");
    expect(pairRoute.from).toBe("infantil-i");
    expect(renderRoute("#/jogos/pares?origem=infantil-i").markup).toContain(
      "Voltar para Infantil I",
    );
    const pairsMarkup = InfantilIMatchPage();
    expect(pairsMarkup).toContain('data-pair-card="water-1"');
    expect(pairsMarkup).toContain('aria-label="Carta 1, fechada"');
    expect(pairsMarkup).toContain('role="status" aria-live="polite"');
    expect(pairsMarkup).not.toMatch(/autoplay|<audio|<video/i);

    const observationRoute = routeForHash(
      "#/jogos/observacao?origem=infantil-ii",
    );
    expect(observationRoute.key).toBe("jogos/observacao");
    expect(observationRoute.from).toBe("infantil-ii");
    const markup = renderRoute("#/jogos/observacao?origem=infantil-ii").markup;
    expect(markup).toContain("Qual tema combina com esta nota?");
    expect(markup).toContain("Ver origem deste conteúdo");
    expect(markup).toContain("Voltar para Infantil II");
    expect(markup).toContain('data-observation-choice="water"');
    expect(markup).toContain('aria-pressed="false"');
    expect(InfantilIIObservationPage()).toContain('role="status"');
  });

  it("mounts and cleans up game event handlers", () => {
    const pairRoot = fakeRoot();
    const cleanupPairs = mountInfantilIMatchPage(pairRoot);
    pairRoot.click({
      "[data-pair-card]": { dataset: { pairCard: "water-1" } },
    });
    expect(pairRoot.content.innerHTML).toContain('data-pair-card="water-1"');
    expect(pairRoot.announcement.textContent).toBe(
      "Agora escolha outra carta.",
    );
    expect(pairRoot.content.querySelector).toHaveBeenCalled();
    cleanupPairs();
    expect(pairRoot.removeEventListener).toHaveBeenCalledWith(
      "click",
      expect.any(Function),
    );

    const observationRoot = fakeRoot();
    const cleanupObservation = mountInfantilIIObservationPage(observationRoot);
    observationRoot.click({
      "[data-observation-choice]": { dataset: { observationChoice: "fauna" } },
    });
    expect(observationRoot.content.innerHTML).toContain(
      "data-observation-choice",
    );
    expect(observationRoot.announcement.textContent).toContain("Tente de novo");
    cleanupObservation();
    expect(observationRoot.removeEventListener).toHaveBeenCalledWith(
      "click",
      expect.any(Function),
    );
  });

  it("records game completion and unlocks the shared challenge seal", () => {
    const values = new Map();
    const progress = createProgressService({
      get: (key) => values.get(key) ?? null,
      set: (key, value) => values.set(key, value),
    });
    const pairRoot = fakeRoot();
    const cleanup = mountInfantilIMatchPage(pairRoot, progress);
    for (const topic of ["water", "vegetation", "fauna"]) {
      pairRoot.click({
        "[data-pair-card]": { dataset: { pairCard: `${topic}-1` } },
      });
      pairRoot.click({
        "[data-pair-card]": { dataset: { pairCard: `${topic}-2` } },
      });
    }
    expect(progress.getProgress().completedGames).toEqual(["visual-pairs"]);
    cleanup();

    const state = progress.getProgress();
    values.set(PROGRESS_STORAGE_KEY, state);
    const observationRoot = fakeRoot();
    const observationCleanup = mountInfantilIIObservationPage(
      observationRoot,
      progress,
    );
    for (const topic of ["water", "vegetation", "fauna"]) {
      observationRoot.click({
        "[data-observation-choice]": { dataset: { observationChoice: topic } },
      });
      observationRoot.click({ "[data-observation-next]": {} });
    }
    expect(progress.getProgress().completedGames).toEqual([
      "visual-pairs",
      "observation-challenge",
    ]);
    expect(progress.getProgress().achievements).toContain("challenge-keeper");
    expect(observationRoot.announcement.textContent).toContain(
      "Detetive de temas",
    );
    observationCleanup();
  });
});
