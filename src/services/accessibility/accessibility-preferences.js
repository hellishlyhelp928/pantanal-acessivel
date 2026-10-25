import { localStorageService } from "../storage/local-storage.js";

export const accessibilityPreferencesKey = "pantanal:accessibility-preferences";

const defaults = Object.freeze({
  contrast: "normal",
  textScale: "normal",
  reduceMotion: false,
});

function normalize(value = {}) {
  return {
    contrast: value.contrast === "high" ? "high" : "normal",
    textScale: value.textScale === "large" ? "large" : "normal",
    reduceMotion: value.reduceMotion === true,
  };
}

export function createAccessibilityPreferences({
  storage = localStorageService,
  root = globalThis.document?.documentElement,
} = {}) {
  let preferences = { ...defaults };
  try {
    preferences = normalize(storage?.get(accessibilityPreferencesKey));
  } catch {
    // The settings still work for this page when local storage is unavailable.
  }

  function apply() {
    root?.setAttribute("data-contrast", preferences.contrast);
    root?.setAttribute("data-text-scale", preferences.textScale);
    root?.setAttribute(
      "data-motion",
      preferences.reduceMotion ? "reduce" : "normal",
    );
  }

  function save() {
    try {
      storage?.set(accessibilityPreferencesKey, preferences);
    } catch {
      // The settings remain active in memory for this session.
    }
    apply();
  }

  apply();

  return {
    getPreferences: () => ({ ...preferences }),
    setPreference(name, value) {
      if (!Object.hasOwn(defaults, name)) return false;
      preferences = normalize({ ...preferences, [name]: value });
      save();
      return true;
    },
    reset() {
      preferences = { ...defaults };
      save();
    },
    apply,
  };
}

export const accessibilityPreferences = createAccessibilityPreferences();
