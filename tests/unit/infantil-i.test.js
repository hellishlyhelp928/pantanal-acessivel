import { describe, expect, it, vi } from "vitest";
import {
  InfantilIPage,
  mountInfantilIPage,
} from "../../src/pages/infantil-i/infantil-i-page.js";

describe("Infantil I visual exploration", () => {
  it("offers simple named choices with visual cues and no automatic audio", () => {
    const markup = InfantilIPage();

    expect(markup).toContain("Vamos descobrir?");
    expect(markup).toContain('aria-label="Escolha o que explorar"');
    expect(markup).toContain('aria-label="Explorar Água"');
    expect(markup).toContain('aria-label="Explorar Plantas"');
    expect(markup).toContain('aria-label="Explorar Animais"');
    expect(markup).toContain('href="#/fauna?origem=infantil-i"');
    expect(markup).toContain('href="#/jogos/pares?origem=infantil-i"');
    expect(markup).toContain("Encontre os pares");
    expect(markup).toContain('aria-live="polite"');
    expect(markup).toContain('class="skip-link"');
    expect(markup).not.toMatch(/autoplay|<audio|<video/i);
  });

  it("updates the selected visual and announces the choice; cleanup removes handlers", () => {
    const buttons = ["water", "plants", "animals"].map((id) => {
      const button = {
        dataset: { exploration: id },
        setAttribute: vi.fn(),
        addEventListener: vi.fn((_name, listener) => {
          button.listener = listener;
        }),
        removeEventListener: vi.fn(),
      };
      return button;
    });
    const scene = { setAttribute: vi.fn() };
    const response = { textContent: "" };
    const animalsLink = { hidden: true };
    const root = {
      querySelectorAll: () => buttons,
      querySelector: (selector) =>
        selector === "[data-scene]"
          ? scene
          : selector === "[data-exploration-response]"
            ? response
            : animalsLink,
    };
    const cleanup = mountInfantilIPage(root);

    buttons[1].listener({ currentTarget: buttons[1] });

    expect(
      buttons.map((button) =>
        button.setAttribute.mock.calls.some(
          ([attribute, value]) =>
            attribute === "aria-pressed" && value === "true",
        ),
      ),
    ).toEqual([false, true, false]);
    expect(scene.setAttribute).toHaveBeenCalledWith("data-scene", "plants");
    expect(response.textContent).toContain("Vamos observar as plantas.");
    expect(animalsLink.hidden).toBe(true);

    buttons[2].listener({ currentTarget: buttons[2] });
    expect(animalsLink.hidden).toBe(false);

    cleanup();
    expect(
      buttons.every(
        (button) => button.removeEventListener.mock.calls.length === 1,
      ),
    ).toBe(true);
  });
});
