import { describe, expect, it } from "vitest";
import {
  accessibilityPreferencesKey,
  createAccessibilityPreferences,
} from "../../src/services/accessibility/accessibility-preferences.js";

function createStorage(initial = null) {
  let value = initial;
  return {
    get: () => value,
    set: (_key, next) => {
      value = structuredClone(next);
      return true;
    },
    current: () => value,
  };
}

function createRoot() {
  const attributes = new Map();
  return {
    setAttribute: (name, value) => attributes.set(name, value),
    getAttribute: (name) => attributes.get(name),
  };
}

describe("accessibility preferences", () => {
  it("applies, persists, and restores preferences without personal data", () => {
    const storage = createStorage();
    const root = createRoot();
    const preferences = createAccessibilityPreferences({ storage, root });

    preferences.setPreference("contrast", "high");
    preferences.setPreference("textScale", "large");
    preferences.setPreference("reduceMotion", true);

    expect(root.getAttribute("data-contrast")).toBe("high");
    expect(root.getAttribute("data-text-scale")).toBe("large");
    expect(root.getAttribute("data-motion")).toBe("reduce");
    expect(storage.current()).toEqual({
      contrast: "high",
      textScale: "large",
      reduceMotion: true,
    });
    expect(storage.current()).not.toHaveProperty("name");
    expect(accessibilityPreferencesKey).toContain("accessibility-preferences");
  });

  it("normalizes invalid values and restores defaults", () => {
    const storage = createStorage({ contrast: "bright", textScale: "huge" });
    const preferences = createAccessibilityPreferences({ storage });

    expect(preferences.getPreferences()).toEqual({
      contrast: "normal",
      textScale: "normal",
      reduceMotion: false,
    });
    preferences.setPreference("unknown", true);
    preferences.reset();
    expect(preferences.getPreferences().reduceMotion).toBe(false);
  });

  it("works in memory if storage is unavailable", () => {
    const root = createRoot();
    const preferences = createAccessibilityPreferences({
      storage: null,
      root,
    });

    preferences.setPreference("contrast", "high");
    expect(preferences.getPreferences().contrast).toBe("high");
    expect(root.getAttribute("data-contrast")).toBe("high");
  });
});
