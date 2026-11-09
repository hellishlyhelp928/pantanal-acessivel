import { describe, expect, it } from "vitest";
import { animals, getAnimalById } from "../../src/data/animals.js";
import { contentSources } from "../../src/data/content-sources.js";
import { pantanalTopics } from "../../src/data/pantanal-topics.js";
import { renderRoute, routeForHash } from "../../src/router.js";

describe("Pantanal educational content", () => {
  it("keeps animal observations source-linked without showing unsupported fields", () => {
    expect(animals.map((animal) => animal.commonName)).toEqual([
      "Jacaré",
      "Capivara",
    ]);
    for (const animal of animals) {
      expect(animal.sourceIds.length).toBeGreaterThan(0);
      expect(animal.sourceIds.every((id) => contentSources[id])).toBe(true);
      expect(animal.habitat).toBeNull();
      expect(animal.curiosity).toBeNull();
      expect(animal.conservationNote).toBeNull();
      expect(["project-created-svg", "licensed-photograph"]).toContain(
        animal.visual.kind,
      );
      expect(animal.visual.alt).toBeTruthy();
      expect(getAnimalById(animal.id)).toBe(animal);
    }
  });

  it("records sourced water, vegetation, fauna relations, and preservation topics", () => {
    expect(pantanalTopics.map((topic) => topic.id)).toEqual([
      "water",
      "vegetation",
      "fauna",
      "preservation",
    ]);
    expect(
      pantanalTopics.every((topic) =>
        topic.sourceIds.every((id) => contentSources[id]),
      ),
    ).toBe(true);
  });

  it("renders a source-cited animal catalog and short individual record", () => {
    const catalog = renderRoute("#/fauna?origem=infantil-i");

    expect(catalog.route.key).toBe("fauna");
    expect(catalog.route.from).toBe("infantil-i");
    expect(catalog.markup).toContain("Jacaré");
    expect(catalog.markup).toContain("Capivara");
    expect(catalog.markup).not.toContain("TBD");
    expect(catalog.markup).not.toContain("provisória");
    expect(catalog.markup).toContain("Voltar à trilha");

    const detail = renderRoute(
      "#/fauna/jacare-registro-de-campo?origem=infantil-i",
    );
    expect(detail.route.key).toBe("fauna/jacare-registro-de-campo");
    expect(detail.markup).toContain("não identifica a espécie do relato");
    expect(detail.markup).toContain("Leyo");
    expect(detail.markup).toContain('href="#/fauna?origem=infantil-i"');
    const capybara = renderRoute(
      "#/fauna/capivara-pantanal?origem=infantil-ii",
    );
    expect(capybara.markup).toContain("Wolves201");
    expect(capybara.markup).toContain("CC BY-SA 4.0");
  });

  it("preserves the originating experience through fauna routes", () => {
    expect(routeForHash("#/fauna?origem=infantil-ii").from).toBe("infantil-ii");
    expect(
      routeForHash("#/fauna/capivara-pantanal?origem=infantil-ii").from,
    ).toBe("infantil-ii");
    expect(routeForHash("#/fauna/unknown-animal").key).toBe("naoEncontrado");
  });
});
