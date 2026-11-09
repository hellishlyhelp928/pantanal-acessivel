import { describe, expect, it } from "vitest";
import {
  crossingMove,
  crossingStart,
  crossings,
  stages,
} from "../../src/expedition/game-rules.js";
import { fieldGames } from "../../src/data/field-games.js";
import { renderRoute, routeForHash } from "../../src/router.js";

describe("expedition games", () => {
  it("lists three playable games with the right age grouping", () => {
    const hub = renderRoute("#/jogos").markup;
    expect(fieldGames).toHaveLength(3);
    for (const game of fieldGames) {
      expect(hub).toContain(`href="#/jogos/${game.slug}"`);
      expect(routeForHash(`#/jogos/${game.slug}`).game).toBe(game);
    }
    expect(renderRoute("#/infantil-i").markup).toContain(
      "jogos/bicho-a-vista?origem=infantil-i",
    );
    expect(renderRoute("#/infantil-ii").markup).toContain(
      "jogos/travessia?origem=infantil-ii",
    );
    expect(hub).not.toContain("jogos/pares");
  });

  it("routes retired URLs to replacements without dropping the originating trail", () => {
    const old = routeForHash("#/jogos/pares?origem=infantil-i");
    expect(old.key).toBe("jogos/bicho-a-vista");
    expect(old.from).toBe("infantil-i");
    expect(routeForHash("#/jogos/observacao").key).toBe("jogos/travessia");
    expect(routeForHash("#/jogos/inexistente").key).toBe("naoEncontrado");
  });

  it.each([
    [0, [12, 8, 9, 5, 6, 7, 3]],
    [1, [12, 8, 4, 5, 6, 2, 3]],
  ])("can finish map %i over the indicated bridge", (index, path) => {
    const board = crossings[index];
    expect(crossingStart(board)).toBe(path[0]);
    const traversed = path
      .slice(1)
      .map((to, step) => crossingMove(board, path[step], to));
    expect(traversed.every((result) => result.ok)).toBe(true);
    expect(traversed.at(-1).arrived).toBe(true);
    expect(path.some((cell) => board.flat()[cell] === "bridge")).toBe(true);
  });

  it("blocks adjacent water, diagonal steps, row wrapping, and invalid indexes", () => {
    const board = crossings[0];
    expect(crossingMove(board, 12, 13)).toEqual({ ok: false, reason: "água" });
    expect(crossingMove(board, 12, 9).ok).toBe(false);
    expect(crossingMove(board, 11, 12).ok).toBe(false);
    expect(crossingMove(board, 12, 16).ok).toBe(false);
  });

  it("ties each water landscape to a distinct level", () => {
    expect(
      Object.fromEntries(stages.map((stage) => [stage.label, stage.target])),
    ).toEqual({
      Cheia: 2,
      Seca: 0,
      Vazante: 1,
    });
  });
});
