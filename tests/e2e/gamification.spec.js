import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("Home hero and age paths lead to the existing experiences", async ({
  page,
}) => {
  await expect(
    page.getByRole("heading", { name: "Um mundo para descobrir" }),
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
  for (const width of [320, 360, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const hash of [
      "#/inicio",
      "#/infantil-i",
      "#/infantil-ii",
      "#/jogos/pares",
      "#/jogos/observacao",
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
          .locator(".navigation--home a")
          .first()
          .evaluate((element) => element.getBoundingClientRect().height);
        expect(
          target,
          `home navigation target at ${width}px`,
        ).toBeGreaterThanOrEqual(44);
      }
    }
  }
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
