export const achievements = [
  {
    id: "first-discovery",
    title: "Primeira descoberta",
    description: "Você começou a explorar o Pantanal.",
    icon: "spark",
  },
  {
    id: "water-explorer",
    title: "Explorador das águas",
    description: "Você visitou o tema Água.",
    icon: "water",
  },
  {
    id: "green-friend",
    title: "Amigo da vegetação",
    description: "Você visitou o tema Vegetação.",
    icon: "leaf",
  },
  {
    id: "fauna-observer",
    title: "Observador da fauna",
    description: "Você visitou o tema Fauna.",
    icon: "paw",
  },
  {
    id: "pantanal-caregiver",
    title: "Cuidador do Pantanal",
    description: "Você refletiu sobre Preservação.",
    icon: "marsh",
  },
  {
    id: "challenge-keeper",
    title: "Guardião da expedição",
    description: "Você concluiu uma coleção de desafios do Pantanal.",
    icon: "match",
  },
];

export function getAchievement(id) {
  return achievements.find((achievement) => achievement.id === id) ?? null;
}
