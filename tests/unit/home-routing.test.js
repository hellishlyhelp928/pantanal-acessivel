import { afterEach, describe, expect, it, vi } from "vitest";
import { Navigation } from "../../src/components/navigation/navigation.js";
import { Home } from "../../src/pages/home/home.js";
import { mountRouter, renderRoute, routeForHash } from "../../src/router.js";

afterEach(() => vi.unstubAllGlobals());

describe("product home", () => {
  it("introduces the product, its audiences, and its learning approach", () => {
    const markup = Home();

    expect(markup).toContain("Onde a vida");
    expect(markup).toContain("Escolha sua aventura");
    expect(markup).toContain("Pequenos Curiosos");
    expect(markup).toContain("Exploradores do Pantanal");
    expect(markup).toContain(
      'src="/src/assets/photography/araras-azuis.webp" class="adventure-choice__image"',
    );
    expect(markup).toContain(
      'src="/src/assets/photography/onca-pantanal.webp" class="adventure-choice__image"',
    );
    expect(markup).not.toContain("pequenos-curiosos-sign.webp");
    expect(markup).not.toContain("exploradores-fieldbook.webp");
    expect(markup).toContain("paisagens do Pantanal");
    expect(markup).toContain("Como aprendemos");
    expect(markup).toContain("Sou aluno");
    expect(markup).toContain("Sou professor");
    expect(markup).toContain('href="#/infantil-i"');
    expect(markup).toContain('href="#/infantil-ii"');
    expect(markup).toContain('href="#/explorar"');
    expect(markup).toContain('href="#/educadores/entrar"');
    expect(markup).toContain(
      'srcset="/src/assets/photography/panorama-mobile.webp"',
    );
    expect(markup).toContain('role="heading" aria-level="3"');
    expect(markup).not.toContain("Peças da interface");
    expect(markup).not.toContain('role="progressbar"');
    expect(markup).toContain('class="skip-link"');
  });

  it("offers concise primary navigation and marks the current destination", () => {
    const navigation = Navigation({ current: "explorar" });

    expect(navigation).toContain('aria-label="Navegação principal"');
    expect(navigation).toContain('href="#/inicio"');
    expect(navigation).toContain('href="#/explorar" aria-current="location"');
    expect(navigation).toContain('href="#/educadores"');
    expect(navigation).toContain('href="#/sobre"');
    expect(navigation.match(/<li>/g) ?? []).toHaveLength(16);
    expect(Navigation({ current: "inicio" })).toContain(
      'href="#/inicio" aria-current="page"',
    );
  });

  it("uses home navigation routes that already exist", () => {
    const navigation = Navigation({ current: "inicio", variant: "home" });

    expect(navigation).toContain('class="navigation navigation--home"');
    expect(navigation).toContain('href="#/jornada"');
    expect(navigation).toContain('href="#/fauna"');
    expect(navigation).toContain('href="#/jogos"');
    expect(navigation).toContain('href="#/educadores"');
    expect(navigation.match(/<li>/g) ?? []).toHaveLength(16);
  });
});

describe("hash router", () => {
  it.each([
    ["", "inicio", undefined],
    ["#/inicio", "inicio", undefined],
    ["#/explorar", "explorar", "experiencias"],
    ["#/sobre", "sobre", undefined],
    ["#/infantil-i", "infantil-i", undefined],
    ["#/infantil-ii", "infantil-ii", undefined],
    ["#/educadores", "educadores", undefined],
    ["#/educadores/entrar", "educadores/entrar", undefined],
    ["#/educadores/criar-conta", "educadores/criar-conta", undefined],
    ["#/jogos", "jogos", undefined],
    ["#/acessibilidade", "acessibilidade", undefined],
  ])("resolves %s to the %s page", (hash, key, anchor) => {
    const route = routeForHash(hash);
    expect(route.key).toBe(key);
    expect(route.anchor).toBe(anchor);
  });

  it("leaves in-page anchors such as the skip link to native browser behavior", () => {
    expect(routeForHash("#conteudo")).toBeNull();
  });

  it("uses the Infantil II page and lifecycle mount", () => {
    const route = routeForHash("#/infantil-ii");
    const { markup } = renderRoute("#/infantil-ii");

    expect(route.mount).toBeTypeOf("function");
    expect(markup).toContain("Uma jornada de descobertas");
  });

  it("renders the initial route and updates content and title on hash changes", () => {
    let hashchange;
    const description = { setAttribute: vi.fn() };
    const scrollIntoView = vi.fn();
    const focus = vi.fn();
    const root = {
      innerHTML: "",
      querySelectorAll: () => [],
      querySelector: () => ({ focus }),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    const windowMock = {
      location: { hash: "" },
      addEventListener: (_type, listener) => (hashchange = listener),
      removeEventListener: vi.fn(),
      scrollTo: vi.fn(),
    };
    const documentMock = {
      title: "",
      querySelector: () => description,
      getElementById: () => ({ scrollIntoView, focus }),
    };

    vi.stubGlobal("window", windowMock);
    vi.stubGlobal("document", documentMock);
    vi.stubGlobal("requestAnimationFrame", (callback) => callback());

    const unmount = mountRouter(root);
    expect(root.innerHTML).toContain("Onde a vida");
    expect(documentMock.title).toContain("descubra e cuide");

    windowMock.location.hash = "#/infantil-i";
    hashchange();
    expect(root.innerHTML).toContain("Vamos descobrir?");
    expect(documentMock.title).toContain("Vamos descobrir?");
    expect(description.setAttribute).toHaveBeenCalledWith(
      "content",
      expect.stringContaining("2 a 5 anos"),
    );
    expect(focus).toHaveBeenCalledOnce();

    windowMock.location.hash = "#/explorar";
    hashchange();
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(focus).toHaveBeenCalledTimes(2);
    unmount();
    expect(windowMock.removeEventListener).toHaveBeenCalledOnce();
  });

  it("renders a useful Educadores guide with a home link", () => {
    const hash = "#/educadores";
    const text = "Planeje uma conversa com o Pantanal.";
    const activity = "Observar, perguntar, relacionar";
    const { markup } = renderRoute(hash);

    expect(markup).toContain(text);
    expect(markup).toContain(activity);
    expect(markup).toContain("data-print-guide");
    expect(markup).toContain("Recursos disponíveis no site");
    expect(markup).toContain("Planos de aula completos");
    expect(markup).toContain('href="#/jornada"');
    expect(markup).toContain('href="#/inicio"');
    expect(markup).toContain('class="skip-link"');
    expect(markup).toContain('href="#/educadores/entrar"');
    expect(markup).toContain('href="#/educadores/criar-conta"');
  });

  it("renders accessible teacher sign-in and signup forms without protecting Educadores", () => {
    const signIn = renderRoute("#/educadores/entrar");
    const signup = renderRoute("#/educadores/criar-conta");
    const publicEducators = renderRoute("#/educadores");

    expect(signIn.markup).toContain("Entrar no caderno");
    expect(signIn.markup).toContain('type="email"');
    expect(signIn.markup).toContain('autocomplete="current-password"');
    expect(signup.markup).toContain("Criar conta docente");
    expect(signup.markup).toContain('name="displayName"');
    expect(signup.markup).toContain('name="confirmPassword"');
    expect(signup.markup).toContain("Crianças não precisam de conta");
    expect(publicEducators.markup).toContain(
      "Planeje uma conversa com o Pantanal.",
    );
    expect(publicEducators.route.mount).toBeTypeOf("function");
  });

  it("provides a games hub, topic details, accessibility settings, and a 404", () => {
    expect(renderRoute("#/jogos").markup).toContain("Jogos do Pantanal");
    expect(renderRoute("#/infantil-ii/tema/water").markup).toContain(
      "Água e baías",
    );
    expect(renderRoute("#/acessibilidade").markup).toContain(
      "Ajuste a leitura ao seu jeito.",
    );
    expect(renderRoute("#/rota-que-nao-existe").markup).toContain(
      "Esse caminho não está disponível",
    );
  });

  it("does not expose development placeholders on public routes", () => {
    const paths = [
      "#/inicio",
      "#/infantil-i",
      "#/infantil-ii",
      "#/infantil-ii/tema/water",
      "#/fauna",
      "#/jogos",
      "#/educadores",
      "#/acessibilidade",
      "#/sobre",
      "#/rota-inexistente",
    ];
    for (const path of paths) {
      expect(renderRoute(path).markup).not.toMatch(
        /\bTBD\b|provisóri[oa]|em preparação|está sendo preparada/i,
      );
    }
  });
});
