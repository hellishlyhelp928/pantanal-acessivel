import { fieldGames } from "../../data/field-games.js";
import { achievements } from "../../data/achievements.js";
import { localStorageService } from "../storage/local-storage.js";

export const PROGRESS_STORAGE_KEY = "pantanal-acessivel.progress.v2";
export const LEGACY_PROGRESS_STORAGE_KEY = "pantanal-acessivel.progress.v1";
export const progressTopics = ["water", "vegetation", "fauna", "preservation"];
const legacyGames = ["visual-pairs", "observation-challenge"];
export const progressGames = fieldGames.map(({ id }) => id);
const recognizedGames = [...legacyGames, ...progressGames];

const achievementIds = new Set(achievements.map(({ id }) => id));

function uniqueAllowed(values, allowed) {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter((value) => allowed.has(value)))];
}

function normalizeProgress(value) {
  const topicIds = new Set(progressTopics);
  const gameIds = new Set(recognizedGames);
  return {
    version: 2,
    visitedTopics: uniqueAllowed(value?.visitedTopics, topicIds),
    completedGames: uniqueAllowed(value?.completedGames, gameIds),
  };
}

function deriveAchievements(progress) {
  const unlocked = [];
  const hasActivity =
    progress.visitedTopics.length + progress.completedGames.length > 0;
  if (hasActivity) unlocked.push("first-discovery");

  const byTopic = {
    water: "water-explorer",
    vegetation: "green-friend",
    fauna: "fauna-observer",
    preservation: "pantanal-caregiver",
  };
  for (const topicId of progress.visitedTopics) unlocked.push(byTopic[topicId]);
  if (
    [legacyGames, progressGames].some((games) =>
      games.every((id) => progress.completedGames.includes(id)),
    )
  ) {
    unlocked.push("challenge-keeper");
  }
  return unlocked.filter((id) => achievementIds.has(id));
}

function cloneProgress(progress) {
  return {
    ...progress,
    visitedTopics: [...progress.visitedTopics],
    completedGames: [...progress.completedGames],
    achievements: deriveAchievements(progress),
  };
}

function sameActivities(left, right) {
  return (
    left.visitedTopics.join("|") === right.visitedTopics.join("|") &&
    left.completedGames.join("|") === right.completedGames.join("|")
  );
}

export function createProgressService(storage = localStorageService) {
  const currentValue = storage.get(PROGRESS_STORAGE_KEY);
  const legacyValue = currentValue
    ? null
    : storage.get(LEGACY_PROGRESS_STORAGE_KEY);
  let progress = normalizeProgress(currentValue ?? legacyValue);
  const listeners = new Set();

  if (!currentValue && legacyValue) {
    const saved = storage.set(PROGRESS_STORAGE_KEY, progress);
    if (saved) storage.remove(LEGACY_PROGRESS_STORAGE_KEY);
  }

  function getProgress() {
    return cloneProgress(progress);
  }

  function notify(event) {
    const snapshot = {
      ...event,
      progress: getProgress(),
      newAchievements: [...event.newAchievements],
    };
    for (const listener of listeners) {
      try {
        listener(snapshot);
      } catch {
        // A view listener must not prevent other subscribers from receiving updates.
      }
    }
  }

  function update(mutator, type) {
    const previous = getProgress();
    const next = normalizeProgress(progress);
    mutator(next);
    if (sameActivities(progress, next)) {
      return { progress: getProgress(), newAchievements: [] };
    }

    progress = next;
    storage.set(PROGRESS_STORAGE_KEY, progress);
    const current = getProgress();
    const previousAchievements = new Set(previous.achievements);
    const newAchievements = current.achievements.filter(
      (id) => !previousAchievements.has(id),
    );
    notify({ type, newAchievements });
    return { progress: current, newAchievements };
  }

  return {
    getProgress,
    subscribe(listener) {
      if (typeof listener !== "function") {
        throw new TypeError("Progress subscribers must be functions.");
      }
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    visitTopic(topicId) {
      if (!progressTopics.includes(topicId)) {
        return { progress: getProgress(), newAchievements: [] };
      }
      return update((draft) => {
        if (!draft.visitedTopics.includes(topicId)) {
          draft.visitedTopics.push(topicId);
        }
      }, "topic-visited");
    },
    completeGame(gameId) {
      if (!recognizedGames.includes(gameId)) {
        return { progress: getProgress(), newAchievements: [] };
      }
      return update((draft) => {
        if (!draft.completedGames.includes(gameId)) {
          draft.completedGames.push(gameId);
        }
      }, "game-completed");
    },
  };
}

export const progressService = createProgressService();
