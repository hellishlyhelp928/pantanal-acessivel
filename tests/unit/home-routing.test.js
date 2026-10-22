import { afterEach, describe, expect, it, vi } from "vitest";
import { Navigation } from "../../src/components/navigation/navigation.js";
import { Home } from "../../src/pages/home/home.js";
import { mountRouter, renderRoute, routeForHash } from "../../src/router.js";

afterEach(() => vi.unstubAllGlobals());

describe("product home", () => {
  it("introduces the product, its audiences, and its learning approach", () => {
    const markup = Home();

    expect(markup).toContain("Uma plataforma educativa infantil");
    expect(markup).toContain("Escolha sua experiência");
    expect(markup).toContain("Infantil I");
    expect(markup).toContain("Infantil II");
    expect(markup).toContain("Conheça o Pantanal");
    expect(markup).toContain("Como aprendemos");
    expect(markup).toContain("Para quem ensina");
    expect(markup).toContain('href="#/infantil-i"');
    expect(markup).toContain('href="#/infantil-ii"');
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

  it("renders the initial route and updates content and title on hash changes", () => {
    let hashchange;
    const description = { setAttribute: vi.fn() };
    const scrollIntoView = vi.fn();
    const focus = vi.fn();
    const root = {
      innerHTML: "",
      querySelector: () => ({ focus }),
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
    expect(root.innerHTML).toContain(
      "Um convite para conhecer e cuidar do Pantanal",
    );
    expect(documentMock.title).toContain("descubra e cuide");

    windowMock.location.hash = "#/infantil-i";
    hashchange();
    expect(root.innerHTML).toContain("Descobrir com os sentidos");
    expect(documentMock.title).toContain("Infantil I em preparação");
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

  it.each([
    ["#/infantil-i", "Infantil I", "2–5 anos"],
    ["#/infantil-ii", "Infantil II", "6–10 anos"],
    ["#/educadores", "professores e pedagogos", "está sendo preparada"],
  ])("renders the %s placeholder with a home link", (hash, text, status) => {
    const { markup } = renderRoute(hash);

    expect(markup).toContain(text);
    expect(markup).toContain(status);
    expect(markup).toContain('href="#/inicio"');
    expect(markup).toContain('class="skip-link"');
  });
});
