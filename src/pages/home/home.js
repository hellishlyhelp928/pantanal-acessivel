import { AudioControl } from "../../components/common/audio-control.js";
import { Badge } from "../../components/common/badge.js";
import { Button } from "../../components/common/button.js";
import { Card } from "../../components/common/card.js";
import { Dialog } from "../../components/common/dialog.js";
import { ExperiencePanel } from "../../components/common/experience-panel.js";
import { icon } from "../../components/common/icon.js";
import { ProgressIndicator } from "../../components/common/progress-indicator.js";
import { Section } from "../../components/common/section.js";
import { WetlandIllustration } from "../../components/common/wetland-illustration.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";

const infantOne = ExperiencePanel({
  id: "infantil-um",
  age: "2–5 anos · Infantil I",
  title: "Descobrir com os sentidos",
  description:
    "Imagens, sons e escolhas simples para explorar sem depender da leitura.",
  variant: "senses",
  cues: [
    { name: "leaf", label: "Olhar" },
    { name: "sound", label: "Ouvir" },
    { name: "marsh", label: "Explorar" },
  ],
});

const infantTwo = ExperiencePanel({
  id: "infantil-dois",
  age: "6–10 anos · Infantil II",
  title: "Seguir pistas e aprender",
  description:
    "Quizzes, quebra-cabeças e histórias em quadrinhos são ideias para esta trilha.",
  variant: "trail",
  cues: [
    { name: "marsh", label: "Explorar" },
    { name: "spark", label: "Desafiar" },
    { name: "leaf", label: "Descobrir" },
  ],
});

const componentPreview = Card({
  className: "component-sample__surface component-sample__card",
  labelledBy: "sample-card-title",
  content: `${Badge("CONTEÚDO", "clay")}<h3 id="sample-card-title">Um espaço para descobrir</h3><p>Cartões podem receber atividades e conteúdo aprovado nas próximas etapas.</p>`,
});

const componentsSection = Section({
  id: "componentes",
  eyebrow: "Peças da interface",
  title: "Uma linguagem que se repete",
  description:
    "Botões, cartões, indicadores e diálogos compartilham as mesmas formas, cores e regras de interação.",
  className: "component-section",
  content: `<div class="component-grid">
      <div class="component-sample component-sample--controls">
        <p class="component-sample__label">Botões e estados</p>
        <div class="component-sample__buttons">
          ${Button({ label: "Abrir aviso", icon: icon("arrow"), dataDialogOpen: "sample-dialog" })}
          ${Button({ label: "Ação secundária", variant: "secondary" })}
          ${Button({ label: "Indisponível", disabled: true })}
        </div>
        <p class="small-copy">Passe o mouse, use Tab ou pressione para ver os estados.</p>
      </div>
      <div class="component-sample component-sample--audio">
        <p class="component-sample__label">Preferência de áudio</p>
        ${AudioControl()}
      </div>
      <div class="component-sample component-sample--progress">
        <p class="component-sample__label">Indicador demonstrativo</p>
        ${ProgressIndicator({ label: "Avanço de exemplo", value: 3, max: 5, sample: true })}
      </div>
      ${componentPreview}
    </div>
    ${Dialog({ id: "sample-dialog", title: "Diálogo acessível", content: "<p>Este exemplo usa o elemento nativo <code>dialog</code> e pode ser fechado pelo botão ou pela tecla Escape.</p>" })}`,
});

export function Home() {
  const experiences = Section({
    id: "experiencias",
    eyebrow: "Dois jeitos de explorar",
    title: "Cada descoberta no seu tempo",
    description:
      "A proposta prevê experiências adequadas a diferentes idades e formas de aprender.",
    className: "experience-section",
    content: `<div class="experience-grid">${infantOne}${infantTwo}</div>`,
  });

  const educators = `<section class="educator-section" id="educadores" aria-labelledby="educator-title">
    ${Container(
      `<div class="educator-section__mark" aria-hidden="true">${icon("marsh")}</div>
      <div class="educator-section__copy">
        <p class="eyebrow">Um espaço para quem ensina</p>
        <h2 id="educator-title">A sala de aula também faz parte da jornada.</h2>
        <p>A proposta prevê orientações, planos de aula e materiais de apoio para professores e pedagogos. Esta área ainda será definida.</p>
      </div>
      <span class="educator-section__note">Para educadores · em preparação</span>`,
      "educator-section__inner",
    )}
  </section>`;

  const hero = `<section class="hero" id="inicio" aria-labelledby="hero-title">
    ${Container(
      `<div class="hero__copy">
        <p class="eyebrow hero__eyebrow">Uma jornada de descobertas</p>
        <h1 id="hero-title">Um convite para conhecer e cuidar do Pantanal.</h1>
        <p class="hero__intro">Uma plataforma educativa para aproximar a sala de aula do universo infantil e despertar o cuidado com o bioma pantaneiro.</p>
        <a class="button button--primary hero__action" href="#experiencias">Conheça as experiências ${icon("arrow")}</a>
        <div class="hero__topics" aria-label="Temas do Pantanal">
          <span>Água</span><span>Vegetação</span><span>Fauna</span>
        </div>
      </div>
      <div class="hero__scene">
        <div class="hero__art">${WetlandIllustration()}</div>
        <div class="hero__art-note"><span class="hero__art-dot"></span><span>Paisagem inspirada no Pantanal</span></div>
        <span class="hero__sticker" aria-hidden="true">${icon("spark")}<span>Olhar<br />curioso</span></span>
      </div>`,
      "hero__inner",
    )}
  </section>`;

  return `${SkipLink()}${Header()}<main id="conteudo">${hero}${experiences}${educators}${componentsSection}</main>
    <footer class="site-footer">${Container(`<span class="site-footer__mark">${icon("marsh")}</span><p>Pantanal Acessível <span>· Fundação visual em construção</span></p>`, "site-footer__inner")}</footer>`;
}
