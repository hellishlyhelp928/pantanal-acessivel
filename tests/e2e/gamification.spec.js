import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("children find the animals and their diary persists after a reload", async ({
  page,
}) => {
  await page.goto("/#/inicio");
  await page.getByRole("link", { name: "Começar a expedição" }).click();
  await page.getByRole("link", { name: /Pequenos Curiosos/ }).click();
  await page.getByRole("link", { name: "Procurar os bichos" }).click();
  for (const name of [
    "Procurar no capim",
    "Procurar na margem",
    "Procurar perto da água",
  ]) {
    await page.getByRole("button", { name }).click();
  }
  await expect(
    page.getByRole("heading", { name: "Você encontrou todos os bichos!" }),
  ).toBeFocused();
  await page.getByRole("link", { name: "Abrir meu diário" }).click();
  await expect(
    page.getByRole("link", { name: "Bicho à vista! Concluído" }),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByText("Primeira descoberta")).toBeVisible();
});

test("traversal supports the keyboard, blocked cells, undo, and both maps", async ({
  page,
}) => {
  await page.goto("/#/jogos/travessia");
  const tile = (index) =>
    page.locator(`[data-play="step"][data-value="${index}"]`);
  await tile(12).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("status")).toContainText("Aqui tem água");
  await page.keyboard.press("ArrowUp");
  await expect(tile(8)).toHaveAttribute("aria-current", "location");
  await page.getByRole("button", { name: "Voltar um passo" }).click();
  await expect(tile(12)).toBeFocused();

  for (const index of [8, 9, 5, 6, 7, 3]) await tile(index).click();
  await page.getByRole("button", { name: "Próximo mapa" }).click();
  for (const index of [8, 4, 5, 6, 2, 3]) await tile(index).click();
  await expect(
    page.getByRole("heading", { name: "Você atravessou as duas baías!" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Jogar de novo" }).click();
  await expect(page.getByText("Mapa 1 de 2")).toBeVisible();
});

test("children compare levels, get feedback, and complete all three landscapes", async ({
  page,
}) => {
  await page.goto("/#/jogos/cheia-e-seca");
  await page.getByRole("button", { name: "Conferir nível" }).click();
  await expect(page.getByRole("status")).toContainText("mais alto");

  for (const [index, name] of ["Alto", "Baixo", "Médio"].entries()) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(
      page.getByRole("button", { name, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Conferir nível" }).click();
    if (index < 2)
      await page.getByRole("button", { name: "Próxima paisagem" }).click();
  }
  await expect(
    page.getByRole("heading", {
      name: "Você montou a cheia, a seca e a vazante!",
    }),
  ).toBeFocused();
});

test("teachers can print a public lesson and change persistent accessibility settings", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-printed", "true");
  });
  await page.goto("/#/educadores");
  await page.getByRole("link", { name: "Roteiros para imprimir" }).click();
  await page.getByRole("button", { name: "Imprimir roteiros" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-printed", "true");
  await expect(
    page.getByRole("heading", { name: "Quem apareceu na margem?" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Acessibilidade", exact: true })
    .first()
    .click();
  await page.getByRole("checkbox", { name: "Alto contraste" }).check();
  await page.getByRole("checkbox", { name: "Texto maior" }).check();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
  await expect(page.locator("html")).toHaveAttribute(
    "data-text-scale",
    "large",
  );
  await page.getByRole("button", { name: "Restaurar padrão" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-contrast", "normal");
  await expect(page.locator("html")).toHaveAttribute(
    "data-text-scale",
    "normal",
  );
});

test("public routes fit phone and desktop and pass WCAG A/AA automated checks", async ({
  page,
}) => {
  test.setTimeout(90000);
  const paths = [
    "inicio",
    "infantil-i",
    "infantil-ii",
    "jogos/bicho-a-vista",
    "jogos/travessia",
    "jogos/cheia-e-seca",
    "educadores",
    "educadores/entrar",
    "acessibilidade",
    "fauna",
    "jornada",
    "sobre",
  ];
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await page.goto(`/#/${path}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `${path} overflows at ${width}px`).toBe(false);
    }
  }

  for (const path of [
    "inicio",
    "jogos/travessia",
    "jogos/bicho-a-vista",
    "jogos/cheia-e-seca",
    "educadores",
    "acessibilidade",
  ]) {
    await page.goto(`/#/${path}`);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(violations, path).toEqual([]);
  }
});
