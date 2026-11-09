import { describe, expect, it } from "vitest";
import { renderRoute, routeForHash } from "../../src/router.js";

describe("expedition routing", () => {
  it.each([
    ["", "inicio"],
    ["#/", "inicio"],
    ["#/inicio", "inicio"],
    ["#/explorar", "explorar"],
    ["#/infantil-i", "infantil-i"],
    ["#/infantil-ii", "infantil-ii"],
    ["#/jogos", "jogos"],
    ["#/jornada", "jornada"],
    ["#/sobre", "sobre"],
    ["#/educadores", "educadores"],
    ["#/educadores/roteiros", "educadores/roteiros"],
    ["#/educadores/entrar", "educadores/entrar"],
    ["#/educadores/criar-conta", "educadores/criar-conta"],
    ["#/acessibilidade", "acessibilidade"],
    ["#/fauna", "fauna"],
    ["#/infantil-ii/tema/water", "infantil-ii/tema/water"],
    ["#/unknown", "naoEncontrado"],
    ["#/constructor", "naoEncontrado"],
  ])("renders %s as %s", (hash, key) => {
    const { route, markup } = renderRoute(hash);
    expect(route.key).toBe(key);
    expect(markup).toContain('<main id="conteudo"');
    expect(markup).toContain('<h1 tabindex="-1">');
    expect(markup).toContain("Pular para o conteúdo");
  });

  it("routes children to two trails and exposes the public educator area", () => {
    const home = renderRoute("#/inicio").markup;
    expect(home).toContain("Começar a expedição");
    expect(home).toContain('href="#/infantil-i"');
    expect(home).toContain('href="#/infantil-ii"');
    expect(home).toContain('href="#/educadores"');
    expect(home).toContain("onça-pintada e um tuiuiú");

    const teachers = renderRoute("#/educadores").markup;
    expect(teachers).toContain('aria-label="Navegação docente"');
    expect(teachers).toContain('href="#/educadores/roteiros"');
    expect(teachers).not.toContain("data-teacher-auth-form");
    expect(renderRoute("#/educadores/roteiros").markup).toContain("data-print");
  });

  it("provides email sign-in and separate signup fields", () => {
    expect(renderRoute("#/educadores/entrar").markup).toContain(
      'autocomplete="current-password"',
    );
    const signup = renderRoute("#/educadores/criar-conta").markup;
    expect(signup).toContain('name="displayName"');
    expect(signup).toContain('name="confirmPassword"');
  });

  it("recognizes the skip fragment separately and validates origin", () => {
    expect(routeForHash("#conteudo")).toBeNull();
    expect(routeForHash("#/jornada?origem=invalid").from).toBe("");
    expect(routeForHash("#/jornada?origem=infantil-i").from).toBe("infantil-i");
  });
});
