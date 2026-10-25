import {
  JourneyProgress,
  mountJourneyProgress,
} from "../../components/common/journey-progress.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { Footer } from "../../components/layout/footer.js";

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
  </main>${Footer()}`;
}

export function mountProgressPage(root) {
  return mountJourneyProgress(root);
}
