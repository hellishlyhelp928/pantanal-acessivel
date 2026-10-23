import { pantanalTopics } from "../data/pantanal-topics.js";

const matchTopics = pantanalTopics.filter((topic) =>
  ["water", "vegetation", "fauna"].includes(topic.id),
);

export function createVisualPairsState(random = null) {
  const cardsByTopic = matchTopics.map((topic) =>
    [1, 2].map((copy) => ({ id: `${topic.id}-${copy}`, topicId: topic.id })),
  );
  const [water, vegetation, fauna] = cardsByTopic;
  const cards = [
    water[0],
    vegetation[0],
    fauna[0],
    vegetation[1],
    water[1],
    fauna[1],
  ];
  if (random) {
    for (let index = cards.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]];
    }
  }

  return {
    cards,
    matchedTopicIds: [],
    openCardIds: [],
    message: "Toque em duas cartas para encontrar desenhos iguais.",
  };
}

export function chooseVisualPairCard(state, cardId) {
  const card = state.cards.find((item) => item.id === cardId);
  if (
    !card ||
    state.matchedTopicIds.includes(card.topicId) ||
    state.openCardIds.includes(card.id)
  ) {
    return state;
  }

  const openCardIds =
    state.openCardIds.length === 2
      ? [card.id]
      : [...state.openCardIds, card.id];

  if (openCardIds.length < 2) {
    return {
      ...state,
      openCardIds,
      message: "Agora escolha outra carta.",
    };
  }

  const [firstId, secondId] = openCardIds;
  const firstCard = state.cards.find((item) => item.id === firstId);
  const secondCard = state.cards.find((item) => item.id === secondId);

  if (firstCard.topicId === secondCard.topicId) {
    const matchedTopicIds = [...state.matchedTopicIds, firstCard.topicId];
    const topic = matchTopics.find((item) => item.id === firstCard.topicId);
    const isComplete = matchedTopicIds.length === matchTopics.length;

    return {
      ...state,
      matchedTopicIds,
      openCardIds: [],
      message: isComplete
        ? "Você encontrou todos os pares!"
        : `Par encontrado: ${topic.label}. Escolha mais duas cartas.`,
    };
  }

  return {
    ...state,
    openCardIds,
    message: "Essas figuras são diferentes. Olhe e tente outra combinação.",
  };
}

export function isVisualPairCardOpen(state, card) {
  return (
    state.matchedTopicIds.includes(card.topicId) ||
    state.openCardIds.includes(card.id)
  );
}
