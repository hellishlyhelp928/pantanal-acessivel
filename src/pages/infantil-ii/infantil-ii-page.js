import {
  DiscoveryTrail,
  mountDiscoveryTrail,
} from "../../components/common/discovery-trail.js";
import { icon } from "../../components/common/icon.js";
import { pantanalTopics } from "../../data/pantanal-topics.js";
import { SkipLink } from "../../components/common/skip-link.js";
import landscapeWide from "../../assets/home/pantanal-landscape-wide.webp";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { Footer } from "../../components/layout/footer.js";
import {
  JourneyProgress,
  mountJourneyProgress,
} from "../../components/common/journey-progress.js";
import { progressService } from "../../services/progress/progress-service.js";

const themes = pantanalTopics.map((topic) => ({
  ...topic,
  href: `#/infantil-ii/tema/${topic.id}`,
  actionLabel: "Abrir caderno de campo",
}));

export function InfantilIIPage() {
  return `${SkipLink()}${Header({ current: "explorar" })}<main id="conteudo" class="infantil-two">
    <section class="infantil-two__hero" aria-labelledby="infantil-two-title">
      ${Container(
        `<div class="infantil-two__hero-copy">
          <p class="eyebrow">Infantil II <span aria-hidden="true">·</span> 6–10 anos</p>
          <h1 id="infantil-two-title" tabindex="-1">Uma jornada de descobertas</h1>
          <p>Explore temas do Pantanal, observe com atenção e siga suas perguntas.</p>
        </div>
        <figure class="infantil-two__landscape">
          <img src="${landscapeWide}" alt="" width="1536" height="1024" />
          <figcaption>Água, vegetação e campos se encontram na paisagem pantaneira.</figcaption>
        </figure>`,
        "infantil-two__hero-inner",
      )}
    </section>
    ${Container(
      `${DiscoveryTrail({ themes, id: "infantil-two-trail" })}
      ${JourneyProgress({ variant: "infantil-ii", detail: false })}
      <aside class="infantil-two__next" aria-labelledby="infantil-two-next-title">
        <span class="infantil-two__next-mark" aria-hidden="true">${icon("spark")}</span>
        <div><p class="eyebrow">Primeiro desafio</p><h2 id="infantil-two-next-title">Detetives do Pantanal</h2><p>Ligue notas de observação aos temas de água, vegetação e fauna. As notas vêm dos materiais do projeto.</p><a class="button button--primary" href="#/jogos/observacao?origem=infantil-ii">Começar desafio ${icon("arrow")}</a></div>
      </aside>`,
      "infantil-two__content",
    )}
  </main>${Footer()}`;
}

export function mountInfantilIIPage(root, progress = progressService) {
  const cleanupTrail = mountDiscoveryTrail(root, themes, progress);
  const unsubscribeProgress = mountJourneyProgress(root, progress);
  return () => {
    cleanupTrail();
    unsubscribeProgress();
  };
}
