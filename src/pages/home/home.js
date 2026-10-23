import landscapeWide from "../../assets/home/pantanal-landscape-wide.webp";
import landscapeMobile from "../../assets/home/pantanal-landscape-mobile.webp";
import curiousSign from "../../assets/home/pequenos-curiosos-sign.webp";
import explorerFieldbook from "../../assets/home/exploradores-fieldbook.webp";
import { icon } from "../../components/common/icon.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";

const learningSteps = [
  {
    icon: "water",
    title: "Observar",
    description: "Olhar com atenção a água, as plantas e os animais.",
  },
  {
    icon: "leaf",
    title: "Descobrir",
    description: "Conhecer os ciclos e as relações da vida pantaneira.",
  },
  {
    icon: "paw",
    title: "Brincar",
    description: "Aprender no seu ritmo com jogos e desafios.",
  },
  {
    icon: "spark",
    title: "Cuidar",
    description: "Entender como proteger este bioma único.",
  },
];

function AdventureChoice({ id, name, age, action, href, image }) {
  return `<a class="adventure-choice adventure-choice--${id}" href="${href}" aria-labelledby="${id}-name ${id}-age ${id}-action">
    <span class="adventure-choice__art"><img src="${image}" alt="" aria-hidden="true" loading="eager" /></span>
    <span class="adventure-choice__copy">
      <span class="adventure-choice__age" id="${id}-age">${age}</span>
      <span class="adventure-choice__name" id="${id}-name" role="heading" aria-level="3">${name}</span>
      <span class="adventure-choice__action" id="${id}-action">${action} ${icon("arrow")}</span>
    </span>
  </a>`;
}

const choices = [
  AdventureChoice({
    id: "pequenos-curiosos",
    name: "Pequenos Curiosos",
    age: "2–5 anos",
    action: "Brincar e descobrir",
    href: "#/infantil-i",
    image: curiousSign,
  }),
  AdventureChoice({
    id: "exploradores",
    name: "Exploradores do Pantanal",
    age: "6–10 anos",
    action: "Iniciar expedição",
    href: "#/infantil-ii",
    image: explorerFieldbook,
  }),
].join("");

const learningMarkup = learningSteps
  .map(
    (
      { icon: iconName, title, description },
      index,
    ) => `<li class="learning-step learning-step--${index + 1}">
      <span class="learning-step__icon" aria-hidden="true">${icon(iconName)}</span>
      <h3>${title}</h3>
      <p>${description}</p>
    </li>`,
  )
  .join("");

export function Home({ current = "inicio" } = {}) {
  return `${SkipLink()}<div class="home-page">
    ${Header({ current, variant: "home" })}
    <main id="conteudo">
      <div class="home-expedition">
        <picture class="home-expedition__landscape" aria-hidden="true">
          <source media="(max-width: 44rem)" srcset="${landscapeMobile}" />
          <img src="${landscapeWide}" alt="" width="1536" height="1024" fetchpriority="high" />
        </picture>
        <div class="home-expedition__wash" aria-hidden="true"></div>

        <section class="home-hero" id="inicio" aria-labelledby="hero-title">
          ${Container(
            `<div class="home-hero__copy">
            <h1 id="hero-title" tabindex="-1">Um mundo<br class="home-hero__line-break" /> para descobrir</h1>
            <p class="home-hero__intro">Explore o Pantanal, conheça sua natureza e descubra por que esse lugar precisa ser cuidado.</p>
            <a class="home-hero__action" href="#/explorar">Começar a explorar ${icon("arrow")}</a>
          </div>`,
            "home-hero__inner",
          )}
        </section>

        <section class="home-choices" id="experiencias" aria-labelledby="experience-title">
          ${Container(
            `<div class="home-choices__heading"><h2 id="experience-title">Escolha sua aventura</h2></div>
            <div class="home-choices__grid">${choices}</div>`,
            "home-choices__inner",
          )}
        </section>
      </div>

      <section class="home-learning" id="aprendizado" aria-labelledby="learning-title">
        ${Container(
          `<p class="home-learning__eyebrow">Pantanal Acessível</p>
          <h2 id="learning-title">Como aprendemos</h2>
          <ol class="learning-path" aria-label="Etapas para aprender explorando">${learningMarkup}</ol>
          <aside class="home-about" id="sobre" tabindex="-1" aria-label="Conheça o Pantanal">
            <p>Um bioma de água, vegetação e muitas formas de vida. Cada descoberta também convida a cuidar deste lugar.</p>
          </aside>
          <div class="home-bottom-cta">
            <p>Pronto para começar sua jornada pelo Pantanal?</p>
            <a href="#/explorar">Explorar experiências ${icon("arrow")}</a>
          </div>`,
          "home-learning__inner",
        )}
      </section>

      <section class="home-educators" id="educadores" aria-labelledby="educator-title">
        ${Container(
          `<div class="home-educators__copy">
          <p class="eyebrow">Para quem ensina</p>
          <h2 id="educator-title">Educadores também fazem parte da descoberta.</h2>
          <p>Um espaço de orientações e materiais pedagógicos está sendo preparado.</p>
        </div>
        <a class="home-educators__link" href="#/educadores">Conhecer o espaço de educadores ${icon("arrow")}</a>`,
          "home-educators__inner",
        )}
      </section>
    </main>
    <footer class="home-footer">
      ${Container(
        `<a href="#/inicio" class="home-footer__brand">Pantanal Acessível</a>
        <p>Uma proposta educativa para descobrir e cuidar do Pantanal.</p>
        <nav aria-label="Navegação do rodapé"><a href="#/inicio">Início</a><a href="#/explorar">Experiências</a><a href="#/educadores">Educadores</a></nav>`,
        "home-footer__inner",
      )}
    </footer>
  </div>`;
}
