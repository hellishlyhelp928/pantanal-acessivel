import { achievements } from "../../data/achievements.js";
import { localStorageService } from "../storage/local-storage.js";

export const PROGRESS_STORAGE_KEY = "pantanal-acessivel.progress.v1";
export const progressTopics = ["water", "vegetation", "fauna", "preservation"];
export const progressGames = ["visual-pairs", "observation-challenge"];

const achievementIds = new Set(achievements.map(({ id }) => id));

function uniqueAllowed(values, allowed) {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter((value) => allowed.has(value)))];
}

function normalizeProgress(value) {
  const topicIds = new Set(progressTopics);
  const gameIds = new Set(progressGames);
  const visitedTopics = uniqueAllowed(value?.visitedTopics, topicIds);
  return {
    version: 1,
    visitedTopics,
    completedGames: uniqueAllowed(value?.completedGames, gameIds),
    discoveries: uniqueAllowed(value?.discoveries, topicIds),
    achievements: uniqueAllowed(value?.achievements, achievementIds),
  };
}

function unlock(progress) {
  const unlocked = new Set(progress.achievements);
  const hasActivity =
    progress.visitedTopics.length + progress.completedGames.length > 0;
  if (hasActivity) unlocked.add("first-discovery");
  const topicAchievements = {
    water: "water-explorer",
    vegetation: "green-friend",
    fauna: "fauna-observer",
    preservation: "pantanal-caregiver",
  };
  for (const topicId of progress.visitedTopics)
    unlocked.add(topicAchievements[topicId]);
  if (
    progressGames.every((gameId) => progress.completedGames.includes(gameId))
  ) {
    unlocked.add("challenge-keeper");
  }
  const next = [...unlocked];
  return {
    ...progress,
    achievements: next,
  };
}

export function createProgressService(storage = localStorageService) {
  let progress = unlock(normalizeProgress(storage.get(PROGRESS_STORAGE_KEY)));

  function save() {
    storage.set(PROGRESS_STORAGE_KEY, progress);
  }

  function update(mutator) {
    const previous = new Set(progress.achievements);
    const draft = normalizeProgress(progress);
    mutator(draft);
    progress = unlock(draft);
    save();
    return {
      progress: getProgress(),
      newAchievements: progress.achievements.filter((id) => !previous.has(id)),
    };
  }

  function getProgress() {
    return structuredClone(progress);
  }

  return {
    getProgress,
    visitTopic(topicId) {
      if (!progressTopics.includes(topicId))
        return { progress: getProgress(), newAchievements: [] };
      return update((draft) => {
        if (!draft.visitedTopics.includes(topicId))
          draft.visitedTopics.push(topicId);
        if (!draft.discoveries.includes(topicId))
          draft.discoveries.push(topicId);
      });
    },
    completeGame(gameId) {
      if (!progressGames.includes(gameId))
        return { progress: getProgress(), newAchievements: [] };
      return update((draft) => {
        if (!draft.completedGames.includes(gameId))
          draft.completedGames.push(gameId);
      });
    },
  };
}

export const progressService = createProgressService();
