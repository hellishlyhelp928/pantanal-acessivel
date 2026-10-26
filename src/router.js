import {
  EducadoresPage,
  mountEducadoresPage,
} from "./pages/educators/educators-page.js";
import {
  TeacherAuthPage,
  mountTeacherAuthPage,
} from "./pages/educators/teacher-auth-page.js";
import { AboutPage } from "./pages/about/about-page.js";
import { Home } from "./pages/home/home.js";
import { GamesHubPage } from "./pages/games/games-hub-page.js";
import { NotFoundPage } from "./pages/not-found-page.js";
import {
  AccessibilityPage,
  mountAccessibilityPage,
} from "./pages/accessibility/accessibility-page.js";
import {
  InfantilIPage,
  mountInfantilIPage,
} from "./pages/infantil-i/infantil-i-page.js";
import {
  InfantilIIPage,
  mountInfantilIIPage,
} from "./pages/infantil-ii/infantil-ii-page.js";
import {
  AnimalDetailPage,
  FaunaCatalogPage,
} from "./pages/fauna/fauna-pages.js";
import { getAnimalById } from "./data/animals.js";
import { getTopicById } from "./data/pantanal-topics.js";
import {
  TopicDetailPage,
  mountTopicDetailPage,
} from "./pages/infantil-ii/topic-detail-page.js";
import {
  ProgressPage,
  mountProgressPage,
} from "./pages/progress/progress-page.js";
import {
  AchievementCelebration,
  mountAchievementCelebration,
} from "./components/common/achievement-celebration.js";
import {
  InfantilIIObservationPage,
  InfantilIMatchPage,
  mountInfantilIIObservationPage,
  mountInfantilIMatchPage,
} from "./pages/games/game-pages.js";

const routes = {
  inicio: {
    page: Home,
    nav: "inicio",
    title: "Pantanal Acessível — descubra e cuide do Pantanal",
    description:
      "Uma plataforma educativa infantil para descobrir e cuidar do Pantanal.",
  },
  explorar: {
    page: Home,
    nav: "explorar",
    anchor: "experiencias",
    title: "Escolha sua experiência — Pantanal Acessível",
    description:
      "Escolha uma experiência educativa do Pantanal para sua idade.",
  },
  sobre: {
    page: AboutPage,
    nav: "sobre",
    title: "Conheça o Pantanal — Pantanal Acessível",
    description:
      "Conheça a proposta educativa do Pantanal Acessível e seu olhar para o bioma.",
  },
  "infantil-i": {
    page: InfantilIPage,
    mount: mountInfantilIPage,
    nav: "explorar",
    title: "Vamos descobrir? Infantil I — Pantanal Acessível",
    description:
      "Uma experiência visual de exploração do Pantanal para crianças de 2 a 5 anos.",
  },
  "infantil-ii": {
    page: InfantilIIPage,
    mount: mountInfantilIIPage,
    nav: "explorar",
    title: "Uma jornada de descobertas — Infantil II",
    description:
      "Explore temas do Pantanal numa jornada educativa para crianças de 6 a 10 anos.",
  },
  fauna: {
    page: FaunaCatalogPage,
    nav: "fauna",
    title: "Animais do Pantanal — Caderno de campo",
    description:
      "Conheça registros de animais e observações do Pantanal citados nas fontes do projeto.",
  },
  educadores: {
    page: EducadoresPage,
    mount: mountEducadoresPage,
    nav: "educadores",
    title: "Educadores — Pantanal Acessível",
    description:
      "Orientações para usar as experiências do Pantanal Acessível, sugestões de mediação e um roteiro de conversa imprimível.",
  },
  "educadores/entrar": {
    page: () => TeacherAuthPage({ mode: "signin" }),
    mount: (root) => mountTeacherAuthPage(root, "signin"),
    nav: "educadores",
    title: "Entrar como professor — Pantanal Acessível",
    description:
      "Acesso docente do Pantanal Acessível. Crianças não precisam criar conta.",
  },
  "educadores/criar-conta": {
    page: () => TeacherAuthPage({ mode: "signup" }),
    mount: (root) => mountTeacherAuthPage(root, "signup"),
    nav: "educadores",
    title: "Criar conta docente — Pantanal Acessível",
    description:
      "Crie uma conta de professor para futuras ferramentas docentes do Pantanal Acessível.",
  },
  jogos: {
    page: GamesHubPage,
    nav: "jogos",
    title: "Jogos do Pantanal — Pantanal Acessível",
    description:
      "Escolha jogos educativos para explorar o Pantanal em cada experiência infantil.",
  },
  acessibilidade: {
    page: AccessibilityPage,
    mount: mountAccessibilityPage,
    nav: "acessibilidade",
    title: "Acessibilidade — Pantanal Acessível",
    description:
      "Ajuste contraste, tamanho do texto e movimento para sua experiência.",
  },
  naoEncontrado: {
    page: NotFoundPage,
    title: "Página não encontrada — Pantanal Acessível",
    description:
      "Este caminho não está disponível. Volte ao início ou escolha uma experiência.",
  },
};

export function routeForHash(hash = "") {
  if (hash && !hash.startsWith("#/")) return null;

  const routePath = hash === "#/" ? "inicio" : hash.slice(2).split("?", 1)[0];
  const query = hash.includes("?") ? hash.slice(hash.indexOf("?") + 1) : "";
  const params = new URLSearchParams(query);
  const requestedOrigin = params.get("origem");
  const from = ["infantil-i", "infantil-ii"].includes(requestedOrigin)
    ? requestedOrigin
    : "";

  if (routePath === "jornada") {
    return {
      key: "jornada",
      page: ProgressPage,
      mount: mountProgressPage,
      nav: "jornada",
      from,
      title: "Minha jornada — Pantanal Acessível",
      description:
        "Veja temas descobertos, desafios concluídos e selos educativos salvos neste dispositivo.",
    };
  }

  const gameMatch = routePath.match(/^jogos\/(pares|observacao)$/);
  if (gameMatch) {
    const isInfantilI = gameMatch[1] === "pares";
    const experience = isInfantilI ? "infantil-i" : "infantil-ii";
    return {
      key: `jogos/${gameMatch[1]}`,
      page: isInfantilI ? InfantilIMatchPage : InfantilIIObservationPage,
      mount: isInfantilI
        ? mountInfantilIMatchPage
        : mountInfantilIIObservationPage,
      nav: "jogos",
      from: requestedOrigin === experience ? experience : "",
      title: isInfantilI
        ? "Encontre os pares — Infantil I"
        : "Detetives do Pantanal — Infantil II",
      description: isInfantilI
        ? "Combine figuras de água, vegetação e fauna em um jogo visual."
        : "Associe observações documentadas do Pantanal a seus temas.",
    };
  }

  if (routePath === "fauna") {
    return { ...routes.fauna, key: "fauna", from };
  }

  if (routePath === "jogos") {
    return { ...routes.jogos, key: "jogos", from };
  }

  const topicMatch = routePath.match(/^infantil-ii\/tema\/([a-z0-9-]+)$/);
  if (topicMatch) {
    const topic = getTopicById(topicMatch[1]);
    if (topic) {
      return {
        key: `infantil-ii/tema/${topic.id}`,
        page: TopicDetailPage,
        mount: () => mountTopicDetailPage(topic),
        nav: "explorar",
        from: from || "infantil-ii",
        topic,
        title: `${topic.title} — Exploradores do Pantanal`,
        description: topic.summary,
      };
    }
  }

  const animalMatch = routePath.match(/^fauna\/([a-z0-9-]+)$/);
  if (animalMatch) {
    const animal = getAnimalById(animalMatch[1]);
    if (animal) {
      return {
        ...routes.fauna,
        page: AnimalDetailPage,
        key: `fauna/${animal.id}`,
        from,
        animal,
        title: `${animal.commonName} — Animais do Pantanal`,
        description: animal.shortDescription,
      };
    }
  }

  const routeName = routePath || "inicio";
  return routes[routeName]
    ? { ...routes[routeName], key: routeName, from }
    : { ...routes.naoEncontrado, key: "naoEncontrado", from };
}

export function renderRoute(hash = "") {
  const route = routeForHash(hash) ?? routeForHash("");
  return {
    route,
    markup: route.page({
      current: route.nav,
      from: route.from,
      animal: route.animal,
      topic: route.topic,
    }),
  };
}

export function mountRouter(root) {
  let initialRender = true;
  let cleanupPage = null;

  function render() {
    const hash = window.location.hash;
    const isFragment = Boolean(hash && !hash.startsWith("#/"));
    const fragmentId = isFragment ? hash.slice(1) : "";
    const knownHomeFragments = new Set([
      "conteudo",
      "inicio",
      "experiencias",
      "aprendizado",
    ]);
    const route =
      routeForHash(hash) ??
      (isFragment && initialRender && knownHomeFragments.has(fragmentId)
        ? { ...routes.inicio, key: "inicio" }
        : isFragment && !document.getElementById(fragmentId)
          ? { ...routes.naoEncontrado, key: "naoEncontrado" }
          : null);
    if (!route) return;

    cleanupPage?.();
    root.innerHTML = `${route.page({
      current: route.nav,
      from: route.from,
      animal: route.animal,
      topic: route.topic,
    })}${AchievementCelebration()}`;
    const cleanupCelebration = mountAchievementCelebration(root);
    const cleanupRoute = route.mount?.(root);
    cleanupPage = () => {
      cleanupRoute?.();
      cleanupCelebration();
    };
    document.title = route.title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", route.description);
    for (const selector of [
      'meta[property="og:title"]',
      'meta[name="twitter:title"]',
    ]) {
      document.querySelector(selector)?.setAttribute("content", route.title);
    }
    for (const selector of [
      'meta[property="og:description"]',
      'meta[name="twitter:description"]',
    ]) {
      document
        .querySelector(selector)
        ?.setAttribute("content", route.description);
    }

    if (route.anchor) {
      requestAnimationFrame(() => {
        const destination = document.getElementById(route.anchor);
        destination?.scrollIntoView();
        destination?.focus();
      });
    } else if (isFragment && initialRender) {
      requestAnimationFrame(() => {
        const destination = document.getElementById(fragmentId);
        destination?.scrollIntoView();
        destination?.focus();
      });
    } else if (!initialRender) {
      window.scrollTo(0, 0);
      root.querySelector("main h1")?.focus();
    }

    initialRender = false;
  }

  window.addEventListener("hashchange", render);
  render();

  return () => {
    cleanupPage?.();
    window.removeEventListener("hashchange", render);
  };
}
