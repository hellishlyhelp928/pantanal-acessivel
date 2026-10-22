import { ExperiencePanel } from "../../components/common/experience-panel.js";
import { icon } from "../../components/common/icon.js";
import { Section } from "../../components/common/section.js";
import { WetlandIllustration } from "../../components/common/wetland-illustration.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";

const infantilI = ExperiencePanel({
  id: "infantil-i",
  age: "2–5 anos",
  title: "Infantil I",
  description:
    "Uma trilha visual e sensorial, com imagens, sons e escolhas simples.",
  variant: "senses",
  href: "#/infantil-i",
  actionLabel: "Entrar na experiência",
  cues: [
    { name: "leaf", label: "Olhar" },
    { name: "sound", label: "Ouvir" },
    { name: "marsh", label: "Explorar" },
  ],
});

const infantilII = ExperiencePanel({
  id: "infantil-ii",
  age: "6–10 anos",
  title: "Infantil II",
  description:
    "Uma trilha para explorar o Pantanal e aprender com novas descobertas.",
  variant: "trail",
  href: "#/infantil-ii",
  actionLabel: "Entrar na experiência",
  cues: [
    { name: "marsh", label: "Explorar" },
    { name: "spark", label: "Descobrir" },
    { name: "leaf", label: "Aprender" },
  ],
});

const experiences = Section({
  id: "experiencias",
  eyebrow: "Escolha sua experiência",
  title: "Um caminho para cada idade",
  description:
    "Explore do seu jeito. As experiências estão sendo preparadas para cada etapa da infância.",
  className: "experience-section",
  content: `<div class="experience-grid">${infantilI}${infantilII}</div>`,
});

const about = `<section class="pantanal-section" id="sobre" tabindex="-1" aria-labelledby="pantanal-title">
  ${Container(
    `<div class="pantanal-section__copy">
      <p class="eyebrow">Conheça o Pantanal</p>
      <h2 id="pantanal-title">Um lugar de água, vida e muitas relações.</h2>
      <p>A proposta do Pantanal Acessível convida crianças a descobrir a fauna, a flora e a presença da água na paisagem, enquanto aprendem sobre o cuidado com o bioma.</p>
      <p>Relatos de campo em Poconé e na Transpantaneira inspiram o olhar atento para a paisagem e suas mudanças ao longo do ano.</p>
      <a class="text-link" href="#/explorar">Conheça as experiências <span aria-hidden="true">→</span></a>
    </div>
    <figure class="pantanal-section__art">
      ${WetlandIllustration()}
      <figcaption>Ilustração provisória inspirada em água e vegetação. Os mascotes ainda serão definidos.</figcaption>
    </figure>`,
    "pantanal-section__inner",
  )}
</section>`;

const learning = Section({
  id: "aprendizado",
  eyebrow: "Como aprendemos",
  title: "Curiosidade que vira cuidado",
  description:
    "A proposta combina experiências visuais, sonoras e lúdicas para aproximar as crianças da natureza.",
  className: "learning-section",
  content: `<ul class="learning-path" aria-label="Jeitos de aprender">
      <li>${icon("leaf")}<span>Explorar</span></li>
      <li>${icon("spark")}<span>Observar</span></li>
      <li>${icon("sound")}<span>Ouvir</span></li>
      <li>${icon("spark")}<span>Jogar</span></li>
      <li>${icon("leaf")}<span>Descobrir</span></li>
      <li>${icon("marsh")}<span>Cuidar</span></li>
    </ul>`,
});

const educators = `<section class="educator-section" id="educadores" aria-labelledby="educator-title">
  ${Container(
    `<div class="educator-section__mark" aria-hidden="true">${icon("marsh")}</div>
    <div class="educator-section__copy">
      <p class="eyebrow">Para quem ensina</p>
      <h2 id="educator-title">A sala de aula também faz parte da descoberta.</h2>
      <p>A proposta prevê orientações, planos de aula e materiais pedagógicos de apoio para professores e pedagogos.</p>
    </div>
    <a class="button button--secondary educator-section__action" href="#/educadores">Conhecer o espaço docente <span aria-hidden="true">→</span></a>`,
    "educator-section__inner",
  )}
</section>`;

export function Home({ current = "inicio" } = {}) {
  const hero = `<section class="hero" id="inicio" aria-labelledby="hero-title">
    ${Container(
      `<div class="hero__copy">
        <p class="eyebrow hero__eyebrow">Pantanal Acessível</p>
        <h1 id="hero-title" tabindex="-1">Um convite para conhecer e cuidar do Pantanal.</h1>
        <p class="hero__intro">Uma plataforma educativa infantil para descobrir o Pantanal com curiosidade, imaginação e cuidado pela natureza.</p>
        <a class="button button--primary hero__action" href="#/explorar">Escolha por onde começar ${icon("arrow")}</a>
        <p class="hero__audience">Experiências para crianças de 2 a 10 anos</p>
      </div>
      <figure class="hero__scene">
        <div class="hero__art">${WetlandIllustration()}</div>
        <figcaption class="hero__art-note"><span class="hero__art-dot" aria-hidden="true"></span><span>Paisagem provisória inspirada no Pantanal</span></figcaption>
        <span class="hero__sticker" aria-hidden="true">${icon("spark")}<span>Olhar<br />curioso</span></span>
      </figure>`,
      "hero__inner",
    )}
  </section>`;

  return `${SkipLink()}${Header({ current })}<main id="conteudo">${hero}${experiences}${about}${learning}${educators}</main>
    <footer class="site-footer">${Container(`<a class="site-footer__brand" href="#/inicio">${icon("marsh")}<span>Pantanal Acessível</span></a><p>Uma proposta educativa para descobrir e cuidar do Pantanal.</p><nav aria-label="Navegação do rodapé"><a href="#/inicio">Início</a><a href="#/explorar">Experiências</a><a href="#/educadores">Educadores</a></nav>`, "site-footer__inner")}</footer>`;
}
