import { describe, expect, it } from "vitest";
import { createLocalStorage } from "../../src/services/storage/local-storage.js";

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

describe("local storage service", () => {
  it("stores and retrieves JSON values through its API", () => {
    const storage = createLocalStorage(memoryStorage());
    expect(storage.set("preferences", { volume: 0.5 })).toBe(true);
    expect(storage.get("preferences")).toEqual({ volume: 0.5 });
  });

  it("returns null for missing or malformed values", () => {
    const backing = memoryStorage();
    backing.setItem("broken", "{");
    const storage = createLocalStorage(backing);
    expect(storage.get("missing")).toBeNull();
    expect(storage.get("broken")).toBeNull();
  });

  it("fails safely when browser storage is unavailable", () => {
    const storage = createLocalStorage(null);
    expect(storage.get("preferences")).toBeNull();
    expect(storage.set("preferences", {})).toBe(false);
    expect(storage.remove("preferences")).toBe(false);
  });

  it("removes values using the same boundary", () => {
    const storage = createLocalStorage(memoryStorage());
    storage.set("progress", { level: 1 });
    expect(storage.remove("progress")).toBe(true);
    expect(storage.get("progress")).toBeNull();
  });
});
