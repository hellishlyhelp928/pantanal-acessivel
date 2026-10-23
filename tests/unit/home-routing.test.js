import { afterEach, describe, expect, it, vi } from "vitest";
import { Navigation } from "../../src/components/navigation/navigation.js";
import { Home } from "../../src/pages/home/home.js";
import { mountRouter, renderRoute, routeForHash } from "../../src/router.js";

afterEach(() => vi.unstubAllGlobals());

describe("product home", () => {
  it("introduces the product, its audiences, and its learning approach", () => {
    const markup = Home();

    expect(markup).toContain("Um mundo");
    expect(markup).toContain("Escolha sua aventura");
    expect(markup).toContain("Pequenos Curiosos");
    expect(markup).toContain("Exploradores do Pantanal");
    expect(markup).toContain("Conheça o Pantanal");
    expect(markup).toContain("Como aprendemos");
    expect(markup).toContain("Educadores também fazem parte");
    expect(markup).toContain('href="#/infantil-i"');
    expect(markup).toContain('href="#/infantil-ii"');
    expect(markup).toContain('href="#/explorar"');
    expect(markup).toContain(
      'srcset="/src/assets/home/pantanal-landscape-mobile.webp"',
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
    expect(navigation.match(/<li>/g) ?? []).toHaveLength(4);
    expect(Navigation({ current: "inicio" })).toContain(
      'href="#/inicio" aria-current="page"',
    );
  });

  it("uses home navigation routes that already exist", () => {
    const navigation = Navigation({ current: "inicio", variant: "home" });

    expect(navigation).toContain('class="navigation navigation--home"');
    expect(navigation).toContain('href="#/jornada"');
    expect(navigation).toContain('href="#/fauna"');
    expect(navigation).toContain('href="#/jogos/pares?origem=infantil-i"');
    expect(navigation).toContain('href="#/educadores"');
    expect(navigation.match(/<li>/g) ?? []).toHaveLength(6);
  });
});

describe("hash router", () => {
  it.each([
    ["", "inicio", undefined],
    ["#/inicio", "inicio", undefined],
    ["#/explorar", "explorar", "experiencias"],
    ["#/sobre", "sobre", "sobre"],
    ["#/infantil-i", "infantil-i", undefined],
    ["#/infantil-ii", "infantil-ii", undefined],
    ["#/educadores", "educadores", undefined],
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
    expect(root.innerHTML).toContain("Um mundo");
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

  it("renders the Educadores placeholder with a home link", () => {
    const hash = "#/educadores";
    const text = "professores e pedagogos";
    const status = "está sendo preparada";
    const { markup } = renderRoute(hash);

    expect(markup).toContain(text);
    expect(markup).toContain(status);
    expect(markup).toContain('href="#/inicio"');
    expect(markup).toContain('class="skip-link"');
  });
});
