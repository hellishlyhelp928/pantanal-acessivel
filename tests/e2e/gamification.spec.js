import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("Home hero and age paths lead to the existing experiences", async ({
  page,
}) => {
  await expect(
    page.getByRole("heading", { name: /Onde a vida acompanha as águas/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: /Pequenos Curiosos/ }).click();
  await expect(page).toHaveURL(/#\/infantil-i$/);
  await expect(
    page.getByRole("heading", { name: "Vamos descobrir?" }),
  ).toBeVisible();

  await page.goto("/#/inicio");
  await page.getByRole("link", { name: /Exploradores do Pantanal/ }).click();
  await expect(page).toHaveURL(/#\/infantil-ii$/);
  await expect(
    page.getByRole("heading", { name: "Uma jornada de descobertas" }),
  ).toBeVisible();

  await page.goto("/#/inicio");
  await page.getByRole("link", { name: /Começar a explorar/ }).click();
  await expect(page).toHaveURL(/#\/explorar$/);
  await expect(
    page.getByRole("heading", { name: "Escolha sua aventura" }),
  ).toBeVisible();
});

test("Home uses the field-guide palette and photographic audience cards", async ({
  page,
}) => {
  await page.goto("/#/inicio");

  await expect
    .poll(() =>
      page
        .locator(".home-hero h1")
        .evaluate((heading) => getComputedStyle(heading).color),
    )
    .toBe("rgb(24, 63, 53)");
  await expect(page.locator(".adventure-choice")).toHaveCount(2);
  await expect(
    page.locator(".adventure-choice--pequenos-curiosos img"),
  ).toHaveAttribute("src", /araras-azuis\.webp$/);
  await expect(
    page.locator(".adventure-choice--exploradores img"),
  ).toHaveAttribute("src", /onca-pantanal\.webp$/);

  const imageHeight = await page
    .locator(".adventure-choice--pequenos-curiosos img")
    .evaluate((image) => image.getBoundingClientRect().height);
  expect(imageHeight).toBeGreaterThanOrEqual(180);
});

test("Infantil I explores, finishes pairs, and restores its journey after reload", async ({
  page,
}) => {
  await page.getByRole("link", { name: /Começar a explorar/ }).click();
  await page.locator('a[href="#/infantil-i"]').click();
  await page.getByRole("button", { name: /Explorar Água/ }).click();
  const celebration = page.locator("[data-achievement-celebration]");
  await expect(celebration).toContainText("Primeira descoberta");
  await expect(celebration).toContainText("Explorador das águas");
  await celebration.getByRole("button", { name: "Fechar aviso" }).click();
  await expect(celebration).toBeHidden();
  await expect(page.locator(".journey-progress__meter")).toHaveAttribute(
    "aria-valuenow",
    "1",
  );

  await page.locator('a[href="#/jogos/pares?origem=infantil-i"]').click();
  for (const topic of ["water", "vegetation", "fauna"]) {
    await page.locator(`[data-pair-card="${topic}-1"]`).click();
    await page.locator(`[data-pair-card="${topic}-2"]`).click();
  }
  await expect(page.getByText("Todos os pares encontrados!")).toBeVisible();
  await page.getByRole("link", { name: "Ver minha jornada" }).click();
  await expect(page).toHaveURL(/#\/jornada\?origem=infantil-i/);
  await expect(page.getByText("Explorador das águas")).toBeVisible();
  await expect(page.getByText("Encontre os pares")).toBeVisible();
  await expect(page.locator(".journey-progress__meter")).toHaveAttribute(
    "aria-valuenow",
    "2",
  );

  await page.reload();
  await expect(page.getByText("Explorador das águas")).toBeVisible();
  await expect(
    page.getByText("Conquistada", { exact: true }).first(),
  ).toBeVisible();
  await expect(
    page.getByText("Concluído", { exact: true }).first(),
  ).toBeVisible();
});

test("Infantil II records its theme and completed field-notes challenge", async ({
  page,
}) => {
  await page.goto("/#/infantil-ii");
  await page.getByRole("button", { name: /Água e baías/ }).click();
  await expect(page.locator("[data-achievement-celebration]")).toContainText(
    "Explorador das águas",
  );
  await expect(page.locator(".journey-progress__meter")).toHaveAttribute(
    "aria-valuenow",
    "1",
  );

  await page.locator('a[href="#/jogos/observacao?origem=infantil-ii"]').click();
  for (const topic of ["Água", "Vegetação", "Fauna"]) {
    await page.getByRole("button", { name: topic, exact: true }).click();
    await page
      .getByRole("button", { name: /Próxima nota|Ver resultado/ })
      .click();
  }
  await expect(
    page.getByText("Desafio concluído", { exact: true }).first(),
  ).toBeVisible();
  await page.getByRole("link", { name: "Ver minha jornada" }).click();
  await expect(page.getByText("Água", { exact: true })).toBeVisible();
  await expect(page.getByText("Detetives do Pantanal")).toBeVisible();
  await expect(
    page.getByText("Concluído", { exact: true }).last(),
  ).toBeVisible();
});

test("Infantil I, Infantil II, and pairs fit narrow mobile widths", async ({
  page,
}) => {
  for (const width of [320, 360, 390, 768, 1024, 1280, 1366, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    for (const hash of [
      "#/inicio",
      "#/infantil-i",
      "#/infantil-ii",
      "#/jogos/pares",
      "#/jogos/observacao",
      "#/jogos",
      "#/fauna",
      "#/educadores",
      "#/educadores/entrar",
      "#/educadores/criar-conta",
      "#/sobre",
      "#/acessibilidade",
      "#/jornada",
      "#/infantil-ii/tema/water",
      "#/fauna/jacare-registro-de-campo",
      "#/rota-desconhecida",
    ]) {
      await page.goto(`/${hash}`);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content, `${hash} at ${width}px`).toBeLessThanOrEqual(
        dimensions.viewport,
      );
      if (hash === "#/inicio" && width < 704) {
        const target = await page
          .locator(".navigation__mobile summary")
          .evaluate((element) => element.getBoundingClientRect().height);
        expect(
          target,
          `home navigation target at ${width}px`,
        ).toBeGreaterThanOrEqual(44);
        await page.locator(".navigation__mobile summary").click();
        await expect(
          page.locator('.navigation__mobile a[href="#/jogos"]'),
        ).toBeVisible();
      }
    }
  }
});

test("Infantil I offers large exploration choices early on narrow screens", async ({
  page,
}) => {
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto("/#/infantil-i");
    const choices = page.locator(".infantil-one__choice");
    await expect(choices).toHaveCount(3);
    const firstChoice = await choices.first().boundingBox();
    expect(firstChoice?.y).toBeLessThanOrEqual(720 * 0.85);
    for (const choice of await choices.all()) {
      const bounds = await choice.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(100);
    }
    await choices.first().click();
    await expect(choices.first()).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".infantil-one__scene")).toHaveAttribute(
      "data-scene",
      "water",
    );
  }
});

test("Infantil I scene and selection feedback respect reduced motion", async ({
  page,
}) => {
  await page.goto("/#/infantil-i");
  await page.getByRole("button", { name: /Explorar Plantas/ }).click();
  await expect
    .poll(() =>
      page
        .locator(".scene-photo--plants")
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe("infantil-scene-reveal");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: /Explorar Água/ }).click();
  await expect
    .poll(() =>
      page
        .locator(".scene-photo--water")
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe("none");
  await expect
    .poll(() =>
      page
        .locator(".infantil-one__choice--water .infantil-one__choice-art")
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe("none");
});

test("the shared navigation reaches games, Educadores, and an accessible 404", async ({
  page,
}) => {
  await page.getByRole("link", { name: "Jogos", exact: true }).first().click();
  await expect(page).toHaveURL(/#\/jogos$/);
  await expect(
    page.getByRole("heading", { name: "Jogos do Pantanal" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Educadores", exact: true })
    .first()
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Planeje uma conversa com o Pantanal.",
    }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Experiências por idade" }).click();
  await expect(page).toHaveURL(/#educators-experiences$/);
  await expect(
    page.getByRole("heading", {
      name: "Duas experiências, jeitos diferentes de explorar",
    }),
  ).toBeInViewport();
  await page.goto("/#/rota-desconhecida");
  await expect(
    page.getByRole("heading", { name: "Vamos voltar para a trilha?" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar ao início" }).focus();
  await expect(
    page.getByRole("link", { name: "Voltar ao início" }),
  ).toBeFocused();
  await page.goto("/#fragmento-que-nao-existe");
  await expect(
    page.getByRole("heading", { name: "Vamos voltar para a trilha?" }),
  ).toBeVisible();
});

test("topic records have useful detail routes and mark the topic visited", async ({
  page,
}) => {
  await page.goto("/#/infantil-ii");
  await page.getByRole("button", { name: /Água e baías/ }).click();
  await page
    .getByRole("link", { name: "Abrir caderno de campo" })
    .first()
    .click();
  await expect(page).toHaveURL(/#\/infantil-ii\/tema\/water$/);
  await expect(
    page.getByRole("heading", { name: "Água e baías" }),
  ).toBeVisible();
  await expect(
    page.getByText(/baías são descritas como pontos rasos/),
  ).toBeVisible();
  await page.goBack();
  await expect(
    page.getByRole("button", { name: /Água e baías/ }),
  ).toHaveAttribute("aria-pressed", "false");
});

test("accessibility preferences update the page and remain local", async ({
  page,
}) => {
  await page.goto("/#/acessibilidade");
  await page.getByLabel("Alto contraste").check();
  await page.getByLabel("Texto maior").check();
  await page.getByLabel("Reduzir movimento").check();
  await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
  await expect(page.locator("html")).toHaveAttribute(
    "data-text-scale",
    "large",
  );
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduce");
  await page.reload();
  await expect(page.getByLabel("Alto contraste")).toBeChecked();
  await expect(page.getByLabel("Texto maior")).toBeChecked();
  await expect(page.getByLabel("Reduzir movimento")).toBeChecked();
});

test("the Educadores field guide opens the browser print flow", async ({
  page,
}) => {
  await page.goto("/#/educadores");
  await page.evaluate(() => {
    Object.defineProperty(window, "print", {
      configurable: true,
      value: () => {
        window.__printRequested = true;
      },
    });
  });
  await page.getByRole("button", { name: /Imprimir este roteiro/ }).click();
  await expect
    .poll(() => page.evaluate(() => window.__printRequested))
    .toBe(true);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".educators-page__printable")).toBeVisible();
  await expect(page.locator(".educators-page__hero")).toBeHidden();
  await page.emulateMedia({ media: "screen" });
});

test("keyboard navigation can focus the in-page Explore destination", async ({
  page,
}) => {
  await page.goto("/#/inicio");
  await page.getByRole("link", { name: /Começar a explorar/ }).click();
  await expect(page).toHaveURL(/#\/explorar$/);
  await expect(page.locator("#experiencias")).toBeFocused();
});

test("reduced-motion keeps the completed-seal state without its animation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#/infantil-i");
  await page.getByRole("button", { name: /Explorar Água/ }).click();
  await expect(page.getByRole("status")).toContainText("Explorador das águas");
  await page.getByRole("link", { name: "Ver minha jornada" }).click();
  const sealArt = page.locator(
    ".journey-progress__seal.is-earned .journey-progress__seal-art",
  );
  await expect(sealArt.first()).toBeVisible();
  await expect
    .poll(() =>
      sealArt.evaluateAll((elements) =>
        elements.every(
          (element) => getComputedStyle(element).animationName === "none",
        ),
      ),
    )
    .toBe(true);
  await expect(
    page.getByText("Conquistada", { exact: true }).first(),
  ).toBeVisible();
});

test("primary pages have no automated WCAG A/AA violations", async ({
  page,
}) => {
  for (const hash of [
    "#/inicio",
    "#/infantil-i",
    "#/infantil-ii",
    "#/infantil-ii/tema/water",
    "#/fauna",
    "#/fauna/jacare-registro-de-campo",
    "#/jogos",
    "#/educadores",
    "#/educadores/entrar",
    "#/educadores/criar-conta",
    "#/acessibilidade",
    "#/sobre",
    "#/rota-desconhecida",
  ]) {
    await page.goto(`/${hash}`);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations,
      `${hash}: ${results.violations.map(({ id }) => id).join(", ")}`,
    ).toEqual([]);
  }
});

test("Home offers account-free student access and teacher sign-in/signup", async ({
  page,
}) => {
  await page.getByRole("link", { name: /Sou aluno/ }).click();
  await expect(page).toHaveURL(/#\/explorar$/);
  await page.getByRole("link", { name: /Pequenos Curiosos/ }).click();
  await expect(page).toHaveURL(/#\/infantil-i$/);

  await page.goto("/#/inicio");
  await page.getByRole("link", { name: /Sou aluno/ }).click();
  await page.getByRole("link", { name: /Exploradores do Pantanal/ }).click();
  await expect(page).toHaveURL(/#\/infantil-ii$/);

  await page.goto("/#/inicio");
  await page.getByRole("link", { name: /Sou professor/ }).click();
  await expect(page).toHaveURL(/#\/educadores\/entrar$/);
  await expect(
    page.getByRole("heading", { name: "Entrar no caderno" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "ainda precisa ser configurada" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Entrar" })).toBeDisabled();

  await page.getByRole("link", { name: /Criar conta docente/ }).click();
  await expect(page).toHaveURL(/#\/educadores\/criar-conta$/);
  await expect(page.getByLabel("Como devemos chamar você?")).toBeVisible();
  await expect(page.getByLabel("Confirme a senha")).toBeVisible();

  await page.goto("/#/educadores");
  await expect(
    page.getByRole("heading", { name: "Planeje uma conversa com o Pantanal." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Criar conta docente" }),
  ).toBeVisible();
});
