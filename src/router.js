import { EducadoresPage } from "./pages/placeholders.js";
import { Home } from "./pages/home/home.js";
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
    page: Home,
    nav: "sobre",
    anchor: "sobre",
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
    nav: "explorar",
    title: "Animais do Pantanal — Caderno de campo",
    description:
      "Conheça registros de animais e observações do Pantanal citados nas fontes do projeto.",
  },
  educadores: {
    page: EducadoresPage,
    nav: "educadores",
    title: "Educadores — Pantanal Acessível",
    description:
      "Um espaço de apoio para professores e pedagogos está sendo preparado.",
  },
};

export function routeForHash(hash = "") {
  if (hash && !hash.startsWith("#/")) return null;

  const [routePath, query = ""] = hash.slice(2).split("?", 2);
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
      nav: "explorar",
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
      nav: "explorar",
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

  const routeName = routePath.split(/[?#]/, 1)[0] || "inicio";
  return routes[routeName]
    ? { ...routes[routeName], key: routeName, from }
    : { ...routes.inicio, key: "inicio" };
}

export function renderRoute(hash = "") {
  const route = routeForHash(hash) ?? routeForHash("");
  return {
    route,
    markup: route.page({
      current: route.nav,
      from: route.from,
      animal: route.animal,
    }),
  };
}

export function mountRouter(root) {
  let initialRender = true;
  let cleanupPage = null;

  function render() {
    const route = routeForHash(window.location.hash);
    if (!route) return;

    cleanupPage?.();
    root.innerHTML = `${route.page({
      current: route.nav,
      from: route.from,
      animal: route.animal,
    })}${AchievementCelebration()}`;
    const cleanupRoute = route.mount?.(root);
    const cleanupCelebration = mountAchievementCelebration(root);
    cleanupPage = () => {
      cleanupRoute?.();
      cleanupCelebration();
    };
    document.title = route.title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", route.description);

    if (route.anchor) {
      requestAnimationFrame(() => {
        const destination = document.getElementById(route.anchor);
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
