import {
  DiscoveryTrail,
  mountDiscoveryTrail,
} from "../../components/common/discovery-trail.js";
import { icon } from "../../components/common/icon.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { WetlandIllustration } from "../../components/common/wetland-illustration.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";

const themes = [
  {
    id: "water",
    title: "Água",
    hint: "Siga o caminho das águas",
    icon: "water",
    prompt: "Que perguntas você tem sobre a água no Pantanal?",
  },
  {
    id: "vegetation",
    title: "Vegetação",
    hint: "Repare nas formas e cores",
    icon: "leaf",
    prompt: "Que formas e cores você gostaria de observar nas plantas?",
  },
  {
    id: "fauna",
    title: "Fauna",
    hint: "Pense nos animais do bioma",
    icon: "paw",
    prompt: "Quais animais você gostaria de conhecer melhor?",
  },
  {
    id: "preservation",
    title: "Preservação",
    hint: "Imagine formas de cuidar",
    icon: "spark",
    prompt: "Que atitudes podem ajudar a cuidar da natureza?",
  },
];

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
          ${WetlandIllustration()}
          <figcaption>Uma paisagem ilustrada provisória para acompanhar a jornada.</figcaption>
        </figure>`,
        "infantil-two__hero-inner",
      )}
    </section>
    ${Container(
      `${DiscoveryTrail({ themes, id: "infantil-two-trail" })}
      <aside class="infantil-two__next" aria-labelledby="infantil-two-next-title">
        <span class="infantil-two__next-mark" aria-hidden="true">${icon("spark")}</span>
        <div><p class="eyebrow">Mais adiante</p><h2 id="infantil-two-next-title">Histórias e desafios virão depois</h2><p>Esta trilha é um começo. Conteúdos guiados e atividades serão construídos em outras etapas.</p></div>
      </aside>`,
      "infantil-two__content",
    )}
  </main><footer class="site-footer"><div class="container site-footer__inner"><a class="site-footer__brand" href="#/inicio">Pantanal Acessível</a><p>Uma proposta educativa para descobrir e cuidar do Pantanal.</p><a href="#/inicio">Voltar para o início</a></div></footer>`;
}

export function mountInfantilIIPage(root) {
  return mountDiscoveryTrail(root, themes);
}
