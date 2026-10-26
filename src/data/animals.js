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
      assetId: "jacare-pantanal-leyo",
      kind: "licensed-photograph",
      alt: "Fotografia de referência de jacaré no Pantanal; não identifica o animal observado no relatório.",
      status:
        "Foto de referência por Leyo, CC BY-SA 3.0 CH; não identifica a espécie do relato",
    },
    contentStatus: "registro contextual citado em fonte do projeto",
  },
  {
    id: "capivara-pantanal",
    commonName: "Capivara",
    category: "Fauna — referência fotográfica",
    habitat: null,
    shortDescription:
      "Nesta fotografia do Pantanal, uma capivara aparece na água, junto à margem com vegetação. Observe seu contorno e os reflexos ao redor.",
    curiosity: null,
    conservationNote: null,
    sourceIds: ["commons-capybara-fleischmann"],
    visual: {
      assetId: "capivara-pantanal-fleischmann",
      photoKey: "capybara",
      kind: "licensed-photograph",
      alt: "Capivara na água junto à margem com vegetação no Pantanal.",
      status: "Fotografia de Jan Fleischmann / Wolves201, CC BY-SA 4.0",
    },
    contentStatus:
      "referência fotográfica externa; não é observação do relatório escolar",
  },
];

export function getAnimalById(id) {
  return animals.find((animal) => animal.id === id) ?? null;
}
