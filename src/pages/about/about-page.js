import { Footer } from "../../components/layout/footer.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { icon } from "../../components/common/icon.js";

import { PantanalMark } from "../../components/common/pantanal-mark.js";

export function AboutPage() {
  return `${SkipLink()}${Header({ current: "sobre" })}<main id="conteudo" class="about-page">
    ${Container(
      `<header class="about-page__hero">
        <p class="eyebrow">Sobre o projeto</p>
        <h1 tabindex="-1">Aprender sobre o Pantanal começa por olhar de perto.</h1>
        <p>O Pantanal Acessível aproxima crianças, educadores e comunidade escolar das paisagens e histórias do bioma por meio de exploração, observação e brincadeira.</p>
      </header>
      <section class="about-page__territory" aria-labelledby="about-territory-title">
        <div class="about-page__territory-art" aria-hidden="true">${PantanalMark("water")}</div>
        <div>
          <p class="eyebrow">Território e observação</p>
          <h2 id="about-territory-title">Poconé e a Transpantaneira</h2>
          <p>Um relatório de visita escolar reuniu observações de água, vegetação, fauna, atividades humanas e cultura local. O registro descreve baías rasas, variações sazonais e mudanças na paisagem entre estiagem e cheia.</p>
          <p class="about-page__source">A página apresenta uma síntese do material escolar do projeto; não substitui uma fonte científica ou um guia de campo.</p>
        </div>
      </section>
      <section class="about-page__principles" aria-labelledby="about-principles-title">
        <p class="eyebrow">Como queremos aprender</p>
        <h2 id="about-principles-title">Uma experiência para diferentes jeitos de descobrir</h2>
        <div class="about-page__audiences">
          <article><span class="about-page__age">2–5 anos</span><h3>Pequenos Curiosos</h3><p>Escolhas visuais simples para explorar com autonomia e apoio de adultos.</p><a href="#/infantil-i">Entrar na experiência ${icon("arrow")}</a></article>
          <article><span class="about-page__age">6–10 anos</span><h3>Exploradores do Pantanal</h3><p>Uma jornada com temas, registros e desafios para quem gosta de investigar.</p><a href="#/infantil-ii">Seguir a expedição ${icon("arrow")}</a></article>
        </div>
      </section>
      <p class="about-page__care">Conhecer é um começo. O convite do projeto é observar com atenção e cuidar do lugar que compartilhamos.</p>`,
      "about-page__container",
    )}
  </main>${Footer()}`;
}
