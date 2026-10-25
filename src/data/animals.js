export const animals = [
  {
    id: "jacare-registro-de-campo",
    commonName: "Jacaré",
    category: "Fauna — observação registrada",
    habitat: null,
    shortDescription:
      "O relatório da visita registra jacarés entre os animais observados em pontos de acúmulo de água na Transpantaneira.",
    curiosity: null,
    conservationNote: null,
    sourceIds: ["geography-pocone-part-3"],
    visual: {
      assetId: "jacare-abstrato",
      kind: "project-created-svg",
      alt: "Ilustração educativa de um jacaré; o relatório não identifica a espécie.",
      status:
        "Ilustração criada pelo projeto; não representa uma espécie identificada",
    },
    contentStatus: "registro contextual citado em fonte do projeto",
  },
  {
    id: "pato-selvagem-registro-de-campo",
    commonName: "Pato selvagem",
    category: "Fauna — observação registrada",
    habitat: null,
    shortDescription:
      "O relatório da visita cita a observação de um pato selvagem, sem identificar a espécie.",
    curiosity: null,
    conservationNote: null,
    sourceIds: ["geography-pocone-part-3"],
    visual: {
      assetId: "ave-abstrata",
      kind: "project-created-svg",
      alt: "Ilustração educativa de uma ave aquática; o relatório não identifica a espécie.",
      status:
        "Ilustração criada pelo projeto; não representa uma espécie identificada",
    },
    contentStatus: "registro contextual citado em fonte do projeto",
  },
];

export function getAnimalById(id) {
  return animals.find((animal) => animal.id === id) ?? null;
}
