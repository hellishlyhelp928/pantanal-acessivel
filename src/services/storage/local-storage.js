/**
 * Small JSON storage boundary for preferences and future player data.
 * Callers handle null when a key is absent or storage is unavailable/corrupt.
 */
export function createLocalStorage(storage) {
  function getStorage() {
    return storage ?? globalThis.localStorage;
  }

  return {
    get(key) {
      try {
        const value = getStorage()?.getItem(key);
        return value === null || value === undefined ? null : JSON.parse(value);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        const target = getStorage();
        if (!target) return false;
        target.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    remove(key) {
      try {
        const target = getStorage();
        if (!target) return false;
        target.removeItem(key);
        return true;
      } catch {
        return false;
      }
    },
  };
}

export const localStorageService = createLocalStorage();
