import { describe, expect, it } from "vitest";
import { Button, IconButton } from "../../src/components/common/button.js";
import { ExperiencePanel } from "../../src/components/common/experience-panel.js";
import { icon } from "../../src/components/common/icon.js";
import { ProgressIndicator } from "../../src/components/common/progress-indicator.js";

describe("design system primitives", () => {
  it("keeps button actions semantic and exposes disabled state", () => {
    expect(Button({ label: "Continuar", disabled: true })).toContain(
      "disabled",
    );
    expect(
      IconButton({ label: "Silenciar", icon: icon("soundOff"), pressed: true }),
    ).toContain('aria-pressed="true"');
  });

  it("clamps progress values and labels the progressbar", () => {
    const progress = ProgressIndicator({
      label: "Amostra",
      value: 8,
      max: 5,
      sample: true,
    });
    expect(progress).toContain('role="progressbar"');
    expect(progress).toContain('aria-valuenow="5"');
    expect(progress).toContain("AMOSTRA");
  });

  it("provides an age-specific linked panel without choosing an official mascot", () => {
    const panel = ExperiencePanel({
      id: "test",
      age: "2–5 anos",
      title: "Explorar",
      description: "Prévia",
      variant: "senses",
      href: "#/infantil-i",
      actionLabel: "Entrar",
      cues: [{ name: "leaf", label: "Olhar" }],
    });
    expect(panel).toContain('aria-labelledby="test-title"');
    expect(panel).toContain('href="#/infantil-i"');
    expect(panel).toContain("Entrar");
    expect(panel).not.toContain("Em preparação");
    expect(panel).not.toMatch(/onça|jacaré|tucano|arara/i);
  });
});
