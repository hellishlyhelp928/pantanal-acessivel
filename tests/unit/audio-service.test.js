import { describe, expect, it, vi } from "vitest";
import { createAudioService } from "../../src/services/audio/audio-service.js";
import { createLocalStorage } from "../../src/services/storage/local-storage.js";

describe("audio service", () => {
  it("does not autoplay and safely handles missing assets", async () => {
    const service = createAudioService();
    expect(await service.play("unknown")).toBe(false);
  });

  it("handles playback rejection and clamps volume", async () => {
    class FakeAudio {
      addEventListener() {}
      play() {
        return Promise.reject(new Error("blocked"));
      }
      pause = vi.fn();
    }
    const service = createAudioService({
      sources: { tap: "/tap.mp3" },
      AudioConstructor: FakeAudio,
    });
    expect(service.setVolume(2)).toBe(true);
    expect(service.getVolume()).toBe(1);
    expect(await service.play("tap")).toBe(false);
  });

  it("persists audio preferences and interrupts playback when muted", async () => {
    const values = new Map();
    const storage = createLocalStorage({
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: (key) => values.delete(key),
    });
    const instances = [];
    class FakeAudio {
      constructor() {
        this.pause = vi.fn();
        instances.push(this);
      }
      addEventListener() {}
      play() {
        return Promise.resolve();
      }
    }

    const options = {
      sources: { animal: "/animal.mp3" },
      AudioConstructor: FakeAudio,
      storage,
    };
    const service = createAudioService(options);
    service.setVolume(0.4);
    expect(await service.play("animal")).toBe(true);
    service.setMuted(true);

    expect(instances[0].pause).toHaveBeenCalledOnce();
    expect(instances[0].currentTime).toBe(0);

    const restored = createAudioService(options);
    expect(restored.getVolume()).toBe(0.4);
    expect(restored.isMuted()).toBe(true);
    expect(await restored.play("animal")).toBe(false);
  });
});
