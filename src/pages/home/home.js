import landscapeWide from "../../assets/photography/panorama.webp";
import landscapeMobile from "../../assets/photography/panorama-mobile.webp";
import riverPhoto from "../../assets/photography/rio.webp";
import vegetationPhoto from "../../assets/photography/vegetacao.webp";
import curiousSign from "../../assets/home/pequenos-curiosos-sign.webp";
import explorerFieldbook from "../../assets/home/exploradores-fieldbook.webp";
import { icon } from "../../components/common/icon.js";
import { SymbolArt } from "../../components/common/symbol-art.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Footer } from "../../components/layout/footer.js";
import { JaguarIllustration } from "../../components/common/jaguar-illustration.js";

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

function AdventureChoice({ id, name, age, action, href, image, photo }) {
  return `<a class="adventure-choice adventure-choice--${id}" href="${href}">
    <span class="adventure-choice__art"><span class="adventure-choice__photo"><img src="${photo}" alt="" aria-hidden="true" loading="lazy" /></span><img src="${image}" alt="" aria-hidden="true" loading="eager" />${id === "exploradores" ? `<span class="adventure-choice__jaguar" aria-hidden="true">${JaguarIllustration()}</span>` : ""}</span>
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
    photo: vegetationPhoto,
  }),
  AdventureChoice({
    id: "exploradores",
    name: "Exploradores do Pantanal",
    age: "6–10 anos",
    action: "Iniciar expedição",
    href: "#/infantil-ii",
    image: explorerFieldbook,
    photo: riverPhoto,
  }),
].join("");

const learningMarkup = learningSteps
  .map(
    (
      { icon: iconName, title, description },
      index,
    ) => `<li class="learning-step learning-step--${index + 1}">
      <span class="learning-step__icon" aria-hidden="true">${SymbolArt({ water: "water", leaf: "plants", paw: "fauna", spark: "care" }[iconName])}</span>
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
            <h1 id="hero-title" tabindex="-1">Onde a vida<br class="home-hero__line-break" /> acompanha as águas</h1>
            <p class="home-hero__intro">Conheça as paisagens do Pantanal, observe como a água transforma o caminho e descubra as vidas que se encontram por aqui.</p>
            <a class="home-hero__action" href="#/explorar">Começar a explorar ${icon("arrow")}</a>
          </div>`,
            "home-hero__inner",
          )}
        </section>

        <section class="home-choices" id="experiencias" tabindex="-1" aria-labelledby="experience-title">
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
          <aside class="home-about" aria-label="Conheça o Pantanal">
            <p>Em Poconé e na Transpantaneira, a paisagem observada no relatório do projeto muda com a água, alternando períodos de cheia e estiagem.</p>
          </aside>
          <div class="home-bottom-cta">
            <p>Pronto para começar sua jornada pelo Pantanal?</p>
            <a href="#/explorar">Explorar experiências ${icon("arrow")}</a>
          </div>`,
          "home-learning__inner",
        )}
      </section>

        <section class="home-audience" aria-labelledby="audience-title">
        ${Container(
          `<header class="home-audience__heading">
          <p class="eyebrow">Uma entrada para cada jornada</p>
          <h2 id="audience-title">Você vem descobrir ou ensinar?</h2>
        </header>
        <div class="home-audience__paths">
          <article class="home-audience__path home-audience__path--student">
            <p class="eyebrow">Sem conta · escolha por idade</p>
            <h3>Sou aluno</h3>
            <p>Escolha Pequenos Curiosos ou Exploradores do Pantanal para começar.</p>
            <a href="#/explorar" aria-label="Sou aluno: escolher minha experiência">Escolher minha experiência ${icon("arrow")}</a>
          </article>
          <article class="home-audience__path home-audience__path--teacher">
            <p class="eyebrow">Acesso docente</p>
            <h3>Sou professor</h3>
            <p>Entre ou crie uma conta docente. O espaço pedagógico continua público.</p>
            <a href="#/educadores/entrar" aria-label="Sou professor: entrar ou criar conta">Entrar ou criar conta ${icon("arrow")}</a>
            <a class="home-audience__secondary" href="#/educadores">Conhecer o espaço de educadores</a>
          </article>
        </div>`,
          "home-audience__inner",
        )}
      </section>
    </main>
    ${Footer({ variant: "home" })}
  </div>`;
}
