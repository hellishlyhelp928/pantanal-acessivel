import { describe, expect, it } from "vitest";
import { Footer } from "../../src/components/layout/footer.js";
import { photographs } from "../../src/data/photographs.js";

describe("licensed Pantanal photographs", () => {
  it("records verified jaguar and blue macaw sources and licenses", () => {
    expect(photographs.onca).toMatchObject({
      author: "Leonardo Ramos",
      source:
        "https://commons.wikimedia.org/wiki/File:On%C3%A7a_do_Pantanal.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    });
    expect(photographs.araras).toMatchObject({
      author: "Ebertfloresta",
      source:
        "https://commons.wikimedia.org/wiki/File:Araras_Azuis_no_Colorido_da_Flora_do_Pantanal.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    });
  });

  it("publishes both photo credits in the shared footer", () => {
    const footer = Footer();

    expect(footer).toContain(
      "https://commons.wikimedia.org/wiki/File:On%C3%A7a_do_Pantanal.jpg",
    );
    expect(footer).toContain(
      "https://commons.wikimedia.org/wiki/File:Araras_Azuis_no_Colorido_da_Flora_do_Pantanal.jpg",
    );
    expect(footer).toContain("Leonardo Ramos");
    expect(footer).toContain("Ebertfloresta");
  });
});
