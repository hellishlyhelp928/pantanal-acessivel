export const animals = [
  {
    id: "jacare-registro-de-campo",
    commonName: "Jacaré",
    scientificName: "TBD",
    category: "Fauna — observação registrada",
    habitat: "TBD",
    shortDescription:
      "O relatório da visita registra jacarés entre os animais observados em pontos de acúmulo de água na Transpantaneira.",
    curiosity: "TBD",
    conservationNote: "TBD",
    sourceIds: ["geography-pocone-part-3"],
    visual: {
      assetId: "jacare-abstrato",
      kind: "project-created-svg",
      alt: "Ilustração abstrata provisória de um jacaré; o relatório não identifica a espécie.",
      status: "provisório; não é retrato de espécie identificada",
    },
    contentStatus: "registro contextual; ficha biológica pendente de curadoria",
  },
  {
    id: "pato-selvagem-registro-de-campo",
    commonName: "Pato selvagem",
    scientificName: "TBD",
    category: "Fauna — observação registrada",
    habitat: "TBD",
    shortDescription:
      "O relatório da visita cita a observação de um pato selvagem, sem identificar a espécie.",
    curiosity: "TBD",
    conservationNote: "TBD",
    sourceIds: ["geography-pocone-part-3"],
    visual: {
      assetId: "ave-abstrata",
      kind: "project-created-svg",
      alt: "Ilustração abstrata provisória de uma ave aquática; a espécie não foi identificada no relatório.",
      status: "provisório; não é retrato de espécie identificada",
    },
    contentStatus:
      "registro contextual; identificação específica pendente de curadoria",
  },
];

export function getAnimalById(id) {
  return animals.find((animal) => animal.id === id) ?? null;
}
