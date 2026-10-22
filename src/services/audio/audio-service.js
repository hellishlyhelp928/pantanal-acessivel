import { localStorageService } from "../storage/local-storage.js";

/** Central audio control. Supply real asset URLs when content is approved. */
export function createAudioService({
  sources = {},
  AudioConstructor = globalThis.Audio,
  storage = localStorageService,
  preferenceKey = "pantanal:audio-preferences",
} = {}) {
  const active = new Set();
  let volume = 1;
  let muted = false;

  try {
    const preferences = storage?.get(preferenceKey);
    if (Number.isFinite(preferences?.volume)) {
      volume = Math.min(1, Math.max(0, preferences.volume));
    }
    if (typeof preferences?.muted === "boolean") muted = preferences.muted;
  } catch {
    // Audio remains usable when persisted preferences cannot be read.
  }

  function savePreferences() {
    try {
      storage?.set(preferenceKey, { volume, muted });
    } catch {
      // Audio controls remain usable when persistence is unavailable.
    }
  }

  function stopAll() {
    for (const audio of active) {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {
        // Continue interrupting any other active clips.
      }
    }
    active.clear();
  }

  return {
    async play(name) {
      const source = sources[name];
      if (!source || !AudioConstructor || muted) return false;
      let audio;
      try {
        audio = new AudioConstructor(source);
        audio.volume = volume;
        active.add(audio);
        audio.addEventListener("ended", () => active.delete(audio), {
          once: true,
        });
        await audio.play();
        return true;
      } catch {
        if (audio) active.delete(audio);
        return false;
      }
    },
    stopAll,
    setVolume(value) {
      if (!Number.isFinite(value)) return false;
      volume = Math.min(1, Math.max(0, value));
      for (const audio of active) audio.volume = volume;
      savePreferences();
      return true;
    },
    setMuted(value) {
      muted = Boolean(value);
      if (muted) stopAll();
      savePreferences();
    },
    getVolume: () => volume,
    isMuted: () => muted,
  };
}

export const audioService = createAudioService();
