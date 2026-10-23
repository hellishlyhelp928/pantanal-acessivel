import { describe, expect, it, vi } from "vitest";
import {
  InfantilIIPage,
  mountInfantilIIPage,
} from "../../src/pages/infantil-ii/infantil-ii-page.js";

describe("Infantil II discovery journey", () => {
  it("renders a semantic conceptual trail with four documented themes", () => {
    const markup = InfantilIIPage();

    expect(markup).toContain("Uma jornada de descobertas");
    expect(markup).toContain("6–10 anos");
    expect(markup).toContain("Água");
    expect(markup).toContain("Vegetação");
    expect(markup).toContain("Fauna");
    expect(markup).toContain("Preservação");
    expect(markup).toContain("não um mapa geográfico");
    expect(markup).toContain("Detetives do Pantanal");
    expect(markup).toContain('href="#/jogos/observacao?origem=infantil-ii"');
    expect(markup).toContain('<ol class="discovery-trail__stops">');
    expect(markup).toContain('aria-pressed="false"');
    expect(markup).toContain('aria-controls="infantil-two-trail-detail"');
    expect(markup).toContain('data-trail-session role="status"');
    expect(markup).toContain('href="#/fauna?origem=infantil-ii"');
    expect(markup).toContain("Pular para o conteúdo");
    expect(markup).not.toMatch(/autoplay|<audio|<video|ranking|pontuação/i);
  });

  it("tracks visited themes for the mounted session, announces state, and cleans up", () => {
    const ids = ["water", "vegetation", "fauna", "preservation"];
    const buttons = ids.map((id) => {
      const marker = { hidden: true };
      const button = {
        dataset: { trailTheme: id },
        setAttribute: vi.fn(),
        querySelector: () => marker,
        addEventListener: vi.fn((_type, listener) => {
          button.listener = listener;
        }),
        removeEventListener: vi.fn(),
        marker,
      };
      return button;
    });
    const nodes = {
      "[data-trail-title]": { textContent: "" },
      "[data-trail-prompt]": { textContent: "" },
      "[data-trail-session]": { textContent: "" },
    };
    const faunaLink = { hidden: true };
    const root = {
      querySelectorAll: () => buttons,
      querySelector: (selector) =>
        selector === '[data-trail-link="fauna"]' ? faunaLink : nodes[selector],
    };
    const cleanup = mountInfantilIIPage(root);

    buttons[2].listener({ currentTarget: buttons[2] });
    expect(faunaLink.hidden).toBe(false);
    buttons[3].listener({ currentTarget: buttons[3] });
    expect(faunaLink.hidden).toBe(true);
    buttons[2].listener({ currentTarget: buttons[2] });

    expect(nodes["[data-trail-title]"].textContent).toBe("Fauna e água");
    expect(nodes["[data-trail-prompt]"].textContent).toContain("Quais animais");
    expect(nodes["[data-trail-session]"].textContent).toBe(
      "Você abriu 2 paradas nesta visita.",
    );
    expect(buttons[2].marker.hidden).toBe(false);
    expect(buttons[3].marker.hidden).toBe(false);
    expect(buttons[2].setAttribute.mock.calls.at(-1)).toEqual([
      "aria-pressed",
      "true",
    ]);
    expect(buttons[3].setAttribute.mock.calls.at(-1)).toEqual([
      "aria-pressed",
      "false",
    ]);

    cleanup();
    expect(
      buttons.every(
        (button) => button.removeEventListener.mock.calls.length === 1,
      ),
    ).toBe(true);
  });
});
