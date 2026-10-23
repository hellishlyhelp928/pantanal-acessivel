import {
  JourneyProgress,
  mountJourneyProgress,
} from "../../components/common/journey-progress.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";

export function ProgressPage({ from = "infantil-ii" } = {}) {
  const back = from === "infantil-i" ? "infantil-i" : "infantil-ii";
  return `${SkipLink()}${Header({ current: "explorar" })}<main id="conteudo" class="progress-page">
    ${Container(
      `<a class="progress-page__back" href="#/${back}">Voltar para a jornada</a>
      <header class="progress-page__heading"><p class="eyebrow">Pantanal Acessível</p><h1 tabindex="-1">Minha jornada</h1><p>Suas descobertas ficam guardadas somente neste dispositivo.</p></header>
      ${JourneyProgress({ variant: "infantil-ii" })}
      <p class="progress-page__privacy">Este progresso não usa conta e não guarda nome, idade ou outros dados pessoais.</p>`,
      "progress-page__container",
    )}
  </main><footer class="site-footer"><div class="container site-footer__inner"><a class="site-footer__brand" href="#/inicio">Pantanal Acessível</a><p>Uma proposta educativa para descobrir e cuidar do Pantanal.</p><a href="#/inicio">Voltar para o início</a></div></footer>`;
}

export function mountProgressPage(root) {
  return mountJourneyProgress(root);
}
