import {
  aboutPage,
  experiencePage,
  explorePage,
  faunaPage,
  gamesPage,
  homePage,
  journalPage,
  notFoundPage,
  topicPage,
} from "./expedition/field-pages.js";
import { gamePage, mountGame } from "./expedition/game-pages.js";
import { fieldGames } from "./data/field-games.js";
import {
  educatorsPage,
  lessonsPage,
  mountLessons,
  teacherAuthPage,
} from "./expedition/teacher-pages.js";
import { mountTeacherAuthPage } from "./pages/educators/teacher-auth-page.js";
import {
  AccessibilityPage,
  mountAccessibilityPage,
} from "./pages/accessibility/accessibility-page.js";
import { getAnimalById } from "./data/animals.js";
import { getTopicById } from "./data/pantanal-topics.js";
import { progressService } from "./services/progress/progress-service.js";

const routes = {
  inicio: { page: homePage, title: "O Pantanal está vivo!" },
  explorar: { page: explorePage, title: "Para onde vamos?" },
  "infantil-i": {
    page: experiencePage,
    title: "Pequenos Curiosos",
    from: "infantil-i",
  },
  "infantil-ii": {
    page: experiencePage,
    title: "Exploradores",
    from: "infantil-ii",
  },
  jogos: { page: gamesPage, title: "Jogos" },
  jornada: { page: journalPage, title: "Meu diário de campo" },
  fauna: { page: faunaPage, title: "Álbum de campo" },
  sobre: { page: aboutPage, title: "Sobre e fontes" },
  educadores: { page: educatorsPage, title: "O Pantanal em sala" },
  "educadores/roteiros": {
    page: lessonsPage,
    mount: mountLessons,
    title: "Roteiros de campo",
  },
  "educadores/entrar": {
    page: teacherAuthPage,
    mount: (root) => mountTeacherAuthPage(root, "signin"),
    mode: "signin",
    title: "Entrar no caderno",
  },
  "educadores/criar-conta": {
    page: teacherAuthPage,
    mount: (root) => mountTeacherAuthPage(root, "signup"),
    mode: "signup",
    title: "Criar conta docente",
  },
  acessibilidade: {
    page: AccessibilityPage,
    mount: (root) => mountAccessibilityPage(root),
    title: "Acessibilidade",
  },
  naoEncontrado: { page: notFoundPage, title: "Página não encontrada" },
};

const retiredGames = new Map([
  ["jogos/pares", "jogos/bicho-a-vista"],
  ["jogos/observacao", "jogos/travessia"],
]);

export function routeForHash(hash = "") {
  if (hash && !hash.startsWith("#/")) return null;
  const [path, query = ""] = hash.slice(2).split("?", 2);
  const requested = new URLSearchParams(query).get("origem");
  const from = ["infantil-i", "infantil-ii"].includes(requested)
    ? requested
    : "";
  const key = retiredGames.get(path) ?? (path || "inicio");

  if (Object.hasOwn(routes, key)) return { key, from, ...routes[key] };

  if (key.startsWith("jogos/")) {
    const game = fieldGames.find((item) => key === `jogos/${item.slug}`);
    if (game)
      return {
        key,
        from,
        game,
        page: gamePage,
        mount: mountGame,
        title: game.title,
        description: game.description,
      };
  }

  if (key.startsWith("fauna/")) {
    const animal = getAnimalById(key.slice("fauna/".length));
    if (animal)
      return {
        key,
        from,
        animal,
        page: faunaPage,
        title: animal.commonName,
        description: animal.shortDescription,
      };
  }

  if (key.startsWith("infantil-ii/tema/")) {
    const topic = getTopicById(key.slice("infantil-ii/tema/".length));
    if (topic)
      return {
        key,
        from: "infantil-ii",
        topic,
        page: topicPage,
        title: topic.title,
        description: topic.summary,
        mount: () => {
          progressService.visitTopic(topic.id);
        },
      };
  }

  return { ...routes.naoEncontrado, key: "naoEncontrado", from };
}

export function renderRoute(hash = "") {
  const route = routeForHash(hash) ?? routeForHash();
  return { route, markup: route.page(route) };
}

export function mountRouter(root) {
  let first = true;
  let cleanup;

  function render() {
    const hash = window.location.hash;
    if (!first && hash && !hash.startsWith("#/")) {
      if (hash === "#conteudo") root.querySelector("main").focus();
      return;
    }
    const { route, markup } = renderRoute(hash);
    cleanup?.();
    root.innerHTML = markup;
    cleanup = route.mount?.(root, route);
    document.title = `${route.title} | Pantanal Acessível`;
    const description =
      route.description ??
      "Jogos e atividades de campo para descobrir o Pantanal de Poconé.";
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:description"]',
      'meta[name="twitter:description"]',
    ]) {
      document.querySelector(selector)?.setAttribute("content", description);
    }
    for (const selector of [
      'meta[property="og:title"]',
      'meta[name="twitter:title"]',
    ]) {
      document.querySelector(selector)?.setAttribute("content", document.title);
    }

    if (hash === "#conteudo") root.querySelector("main").focus();
    else if (!first) {
      window.scrollTo(0, 0);
      root.querySelector("h1").focus({ preventScroll: true });
    }
    first = false;
  }

  function skip(event) {
    const link = event.target.closest(".skip-link");
    if (!link) return;
    event.preventDefault();
    const main = root.querySelector("main");
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  }

  root.addEventListener("click", skip);
  window.addEventListener("hashchange", render);
  render();
  return () => {
    cleanup?.();
    root.removeEventListener("click", skip);
    window.removeEventListener("hashchange", render);
  };
}
