import { pantanalTopics } from "../data/pantanal-topics.js";

const challengeTopicIds = ["water", "vegetation", "fauna"];

export function getObservationChallenges() {
  const topics = pantanalTopics.filter((topic) =>
    challengeTopicIds.includes(topic.id),
  );

  return topics.map((topic) => ({
    id: `${topic.id}-observation`,
    topicId: topic.id,
    topicTitle: topic.title,
    label: topic.label,
    icon: topic.icon,
    note: topic.summary,
    sourceIds: topic.sourceIds,
    choices: topics.map(({ id, label, icon: iconName }) => ({
      id,
      label,
      icon: iconName,
    })),
  }));
}

export function createObservationChallengeState(
  challenges = getObservationChallenges(),
) {
  return {
    challenges,
    activeIndex: 0,
    selectedTopicId: "",
    feedback: "",
  };
}

export function answerObservationChallenge(state, topicId) {
  const challenge = state.challenges[state.activeIndex];
  if (
    !challenge ||
    !challenge.choices.some((choice) => choice.id === topicId)
  ) {
    return state;
  }

  const isCorrect = topicId === challenge.topicId;
  return {
    ...state,
    selectedTopicId: isCorrect ? topicId : "",
    feedback: isCorrect ? "correct" : "try-again",
  };
}

export function advanceObservationChallenge(state) {
  if (state.feedback !== "correct") return state;
  if (state.activeIndex >= state.challenges.length - 1) {
    return {
      ...state,
      activeIndex: state.challenges.length,
      selectedTopicId: "",
      feedback: "complete",
    };
  }

  return {
    ...state,
    activeIndex: state.activeIndex + 1,
    selectedTopicId: "",
    feedback: "",
  };
}
