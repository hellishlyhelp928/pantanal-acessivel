export const pantanalTopics = [
  {
    id: "water",
    title: "Água e baías",
    label: "Água",
    hint: "Siga o caminho das águas",
    icon: "water",
    summary:
      "No relatório da visita, baías são descritas como pontos rasos de água que variam conforme as estações.",
    prompt: "Que perguntas você tem sobre a água no Pantanal?",
    sourceIds: ["geography-pocone-part-3"],
  },
  {
    id: "vegetation",
    title: "Vegetação",
    label: "Vegetação",
    hint: "Repare nas formas e cores",
    icon: "leaf",
    summary:
      "A visita registrou áreas abertas e trechos com árvores mais fechadas; o relatório relaciona essa variação ao solo e à presença de água.",
    prompt: "Que formas e cores você gostaria de observar nas plantas?",
    sourceIds: ["geography-pocone-part-3"],
  },
  {
    id: "fauna",
    title: "Fauna e água",
    label: "Fauna",
    hint: "Procure pistas sobre os animais",
    icon: "paw",
    summary:
      "O relatório cita jacarés e aves entre os animais observados em pontos de acúmulo de água na Transpantaneira.",
    prompt: "Quais animais o relatório registra perto de pontos de água?",
    sourceIds: ["geography-pocone-part-3"],
  },
  {
    id: "preservation",
    title: "Preservação",
    label: "Preservação",
    hint: "Imagine formas de cuidar",
    icon: "spark",
    summary:
      "Convidar crianças a conhecer e preservar o Pantanal é um objetivo declarado na proposta do projeto.",
    prompt: "Que atitudes podem ajudar a cuidar da natureza?",
    sourceIds: ["pantanal-accessible-proposal"],
  },
];

export function getTopicById(id) {
  return pantanalTopics.find((topic) => topic.id === id) ?? null;
}
