import { describe, expect, it, vi } from "vitest";
import { createAudioService } from "../../src/services/audio/audio-service.js";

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
});
