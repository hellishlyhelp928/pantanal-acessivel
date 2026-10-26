import { animals, getAnimalById } from "../../data/animals.js";
import { pantanalTopics } from "../../data/pantanal-topics.js";
import { AnimalCard } from "../../components/content/animal-card.js";
import { AnimalVisual } from "../../components/content/animal-visual.js";
import { ContentSourceNote } from "../../components/content/content-source-note.js";
import { TopicCard } from "../../components/content/topic-card.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { Footer } from "../../components/layout/footer.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { TopicPhotograph } from "../../components/content/topic-photograph.js";
import { icon } from "../../components/common/icon.js";
import { escapeHTML } from "../../utils/html.js";

const origins = {
  "infantil-i": { href: "#/infantil-i", label: "Infantil I" },
  "infantil-ii": { href: "#/infantil-ii", label: "Infantil II" },
};

function returnExperience(from) {
  return origins[from] ?? { href: "#/explorar", label: "Escolher experiência" };
}

function Breadcrumbs({ current, from }) {
  const experience = returnExperience(from);
  return `<nav class="content-breadcrumbs" aria-label="Você está aqui">
    <ol><li><a href="#/inicio">Início</a></li><li><a href="${experience.href}">${experience.label}</a></li><li><a href="#/fauna?origem=${from || ""}">Animais</a></li>${current ? `<li><span aria-current="page">${current}</span></li>` : ""}</ol>
  </nav>`;
}

function SourceContext() {
  return `<p class="fauna-page__source-context">Cada nota indica sua origem. A foto de jacaré é uma referência visual, não uma identificação do animal do relato; a capivara vem de uma fotografia externa identificada como feita no Pantanal.</p>`;
}

export function FaunaCatalogPage({ from = "" } = {}) {
  return `${SkipLink()}${Header({ current: "explorar" })}<main id="conteudo" class="fauna-page">
    ${Container(
      `${Breadcrumbs({ current: "Animais", from })}
      <header class="fauna-page__heading">
        <div class="fauna-page__heading-copy">
          <p class="eyebrow">Caderno de campo</p>
          <h1 tabindex="-1">Animais do Pantanal</h1>
          <p>Abra o caderno de campo e conheça registros e fotografias do Pantanal.</p>
        </div>
        <div class="fauna-page__heading-art" aria-hidden="true">${TopicPhotograph("preservation")}</div>
      </header>
      <section class="fauna-page__animal-section" aria-labelledby="fauna-list-title">
        <div class="fauna-page__section-heading"><p class="eyebrow">Registros disponíveis</p><h2 id="fauna-list-title">Encontros com a fauna</h2></div>
        <ul class="animal-card-list">${animals.map((animal) => AnimalCard({ animal, origin: from })).join("")}</ul>
        ${SourceContext()}
      </section>
      <section class="fauna-page__topics" aria-labelledby="fauna-topics-title">
        <div class="fauna-page__section-heading"><p class="eyebrow">Olhe ao redor</p><h2 id="fauna-topics-title">Um bioma, muitas relações</h2><p>Estas primeiras notas vêm de observações registradas no relatório escolar e da proposta do projeto.</p></div>
        <ul class="topic-card-list">${pantanalTopics.map((topic) => TopicCard({ topic })).join("")}</ul>
      </section>
      <a class="fauna-page__return" href="${returnExperience(from).href}">Voltar para ${returnExperience(from).label} ${icon("arrow")}</a>`,
      "fauna-page__container",
    )}
  </main>${Footer()}`;
}

export function AnimalDetailPage({ animal, from = "" } = {}) {
  if (!animal || !getAnimalById(animal.id)) {
    return FaunaCatalogPage({ from });
  }

  const originQuery = from ? `?origem=${from}` : "";
  const sourceNote = ContentSourceNote({ sourceIds: animal.sourceIds });

  return `${SkipLink()}${Header({ current: "explorar" })}<main id="conteudo" class="animal-detail-page">
    ${Container(
      `${Breadcrumbs({ current: animal.commonName, from })}
      <a class="animal-detail-page__back" href="#/fauna${originQuery}">← Voltar aos animais</a>
      <article class="animal-detail">
        <div class="animal-detail__visual-wrap">${AnimalVisual({ animal, className: "animal-detail__visual" })}<span class="animal-detail__status">${animal.visual.photoKey === "capybara" ? "Referência fotográfica" : "Registro de observação"}</span></div>
        <div class="animal-detail__copy">
          <p class="eyebrow">Fauna <span aria-hidden="true">·</span> Pantanal</p>
          <h1 tabindex="-1">${escapeHTML(animal.commonName)}</h1>
          <p class="animal-detail__description">${escapeHTML(animal.shortDescription)}</p>
          <p class="animal-detail__caveat">${animal.visual.photoKey === "capybara" ? "Esta foto é uma referência externa. A capivara não é apresentada como animal observado na visita escolar." : "O registro conta o que foi observado, sem atribuir uma espécie ou características que a fonte não informa."}</p>
          ${sourceNote}
        </div>
      </article>
      <a class="fauna-page__return" href="#/fauna${originQuery}">Ver outros animais ${icon("arrow")}</a>
      <a class="animal-detail-page__experience" href="${returnExperience(from).href}">Voltar para ${returnExperience(from).label}</a>`,
      "animal-detail-page__container",
    )}
  </main>${Footer()}`;
}
