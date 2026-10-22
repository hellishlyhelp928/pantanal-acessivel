/** Central audio control. Supply real asset URLs when content is approved. */
export function createAudioService({
  sources = {},
  AudioConstructor = globalThis.Audio,
} = {}) {
  const active = new Set();
  let volume = 1;
  let muted = false;

  function stopAll() {
    for (const audio of active) {
      audio.pause();
      audio.currentTime = 0;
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
      return true;
    },
    setMuted(value) {
      muted = Boolean(value);
      if (muted) stopAll();
    },
    getVolume: () => volume,
    isMuted: () => muted,
  };
}

export const audioService = createAudioService();
