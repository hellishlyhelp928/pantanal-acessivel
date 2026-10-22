import { icon } from "../components/common/icon.js";
import { Container } from "../components/layout/container.js";
import { Header } from "../components/layout/header.js";
import { SkipLink } from "../components/common/skip-link.js";

function PlaceholderPage({ current, eyebrow, title, description }) {
  return `${SkipLink()}${Header({ current })}<main id="conteudo" class="placeholder-page">
    ${Container(
      `<div class="placeholder-page__content">
      <p class="eyebrow">${eyebrow}</p>
      <h1 tabindex="-1">${title}</h1>
      <p>${description}</p>
      <p class="placeholder-page__status">Esta experiência está sendo preparada.</p>
      <a class="button button--primary placeholder-page__home" href="#/inicio">Voltar para o início ${icon("arrow")}</a>
    </div>`,
      "placeholder-page__inner",
    )}
  </main><footer class="site-footer"><div class="container site-footer__inner"><a class="site-footer__brand" href="#/inicio">Pantanal Acessível</a><p>Uma proposta educativa para descobrir e cuidar do Pantanal.</p></div></footer>`;
}

export function InfantilIPage() {
  return PlaceholderPage({
    current: "explorar",
    eyebrow: "2–5 anos · Infantil I",
    title: "Descobrir com os sentidos",
    description:
      "Esta experiência está sendo preparada com exploração visual, imagens, sons e escolhas simples para crianças que ainda não leem.",
  });
}

export function InfantilIIPage() {
  return PlaceholderPage({
    current: "explorar",
    eyebrow: "6–10 anos · Infantil II",
    title: "Explorar e aprender",
    description:
      "Esta experiência está sendo preparada para crianças que já leem, com conteúdo e atividades educativas em etapas futuras.",
  });
}

export function EducadoresPage() {
  return PlaceholderPage({
    current: "educadores",
    eyebrow: "Para professores e pedagogos",
    title: "Um espaço para quem ensina",
    description:
      "A proposta prevê orientações, planos de aula, cartilhas e materiais pedagógicos de apoio. Esta área ainda está sendo preparada.",
  });
}
