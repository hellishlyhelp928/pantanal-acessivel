import heroScene from "../assets/home/pantanal-landscape-wide.webp";
import heroSceneMobile from "../assets/home/pantanal-landscape-mobile.webp";
import fieldbook from "../assets/home/exploradores-fieldbook.webp";
import curiousSign from "../assets/home/pequenos-curiosos-sign.webp";
import trailSticker from "../assets/symbols/trilha.webp";
import waterSticker from "../assets/symbols/agua.webp";
import faunaSticker from "../assets/symbols/fauna.webp";
import { art } from "./art.js";
import { action, heading, layout, photograph } from "./layout.js";
import { fieldGames } from "../data/field-games.js";
import { animals } from "../data/animals.js";
import { pantanalTopics } from "../data/pantanal-topics.js";
import { photographs } from "../data/photographs.js";
import { achievements } from "../data/achievements.js";
import { progressService } from "../services/progress/progress-service.js";
import { escapeHTML } from "../utils/html.js";

const topicIcons = {
  water: "water",
  vegetation: "leaf",
  fauna: "paw",
  preservation: "sun",
};

const experiences = [
  {
    slug: "infantil-i",
    number: "01",
    age: "2–5 anos",
    title: "Pequenos Curiosos",
    detail: "Ache os bichos e veja de perto.",
    icon: "paw",
    color: "ochre",
  },
  {
    slug: "infantil-ii",
    number: "02",
    age: "6–10 anos",
    title: "Exploradores",
    detail: "Atravesse uma baía e investigue o caminho da água.",
    icon: "compass",
    color: "lagoon",
  },
];

function routesToExplore() {
  return `<section class="wrap expeditions" aria-labelledby="expedicoes">
    <div class="section-title"><p class="kicker">Abra o caderno</p><h2 id="expedicoes">Qual trilha vamos seguir?</h2></div>
    <div class="experience-book">
      <img class="experience-book__art" src="${fieldbook}" width="900" height="600" alt="" aria-hidden="true" loading="lazy">
      <div class="experience-list">${experiences
      .map(
        ({
          slug,
          number,
          age,
          title,
          detail,
          color,
        }) => `<a class="experience-tile experience-tile--${slug} theme-${color}" href="#/${slug}">
      <span class="experience-tile__text"><small>TRILHA ${number} · ${age}</small><strong>${title}</strong><span>${detail}</span><span class="tile-enter">Bora! ${art("arrow")}</span></span>
      <img class="tile-illustration" src="${slug === "infantil-i" ? faunaSticker : trailSticker}" alt="" aria-hidden="true" loading="lazy"></a>`,
      )
      .join("")}</div>
    </div>
  </section>`;
}

export function homePage() {
  return layout({
    content: `<section class="hero">
    <div class="hero-copy">
      <p class="kicker"><span class="index-mark">✳</span> Uma aventura em Poconé</p>
      <h1 tabindex="-1">Tem um mundo inteiro <em>por descobrir!</em></h1>
      <p>Abra os olhos, siga as pegadas e venha brincar no Pantanal.</p>
      ${action("explorar", "Começar a expedição")}
      <span class="hero-note">${art("paw")} Duas trilhas para pequenos exploradores.</span>
    </div>
    <figure class="hero-figure"><picture><source media="(max-width: 42rem)" srcset="${heroSceneMobile}"><img src="${heroScene}" width="1500" height="1000" alt="Paisagem ilustrada do Pantanal ao entardecer, com um tuiuiú na margem, vitórias-régias e água brilhando." fetchpriority="high"></picture><figcaption>UM DIA À BEIRA DA BAÍA <span>✳</span></figcaption></figure>
    <img class="hero-doodle hero-doodle--trail" src="${trailSticker}" alt="" aria-hidden="true">
    <img class="hero-doodle hero-doodle--water" src="${waterSticker}" alt="" aria-hidden="true">
  </section>
  ${routesToExplore()}
  <section class="field-strip"><div class="wrap field-strip__inner"><div><p class="kicker">Olha só o que tem por aqui</p><h2>O Pantanal de verdade também está no caderno.</h2><p>Veja fotos de animais, rios e paisagens que inspiraram esta expedição.</p>${action("fauna", "Ver o álbum", "outline")}</div><figure>${photograph("water")}<figcaption>Rio Pixaim, Pantanal mato-grossense <span>✳</span></figcaption></figure></div></section>`,
  });
}

export function explorePage() {
  return layout({
    active: "explorar",
    content: `<div class="wrap page-top">${heading("Ponto de partida", "Para onde vamos?", "Escolha uma trilha para jogar e explorar.")}</div>${routesToExplore()}`,
  });
}

function gameLink(game, from = "") {
  return `jogos/${game.slug}${from ? `?origem=${from}` : ""}`;
}

export function gameList(games, from = "") {
  const visuals = {
    "animal-search": [heroSceneMobile, "Paisagem ilustrada do Pantanal com um tuiuiú na margem."],
    "wetland-crossing": [trailSticker, "Uma trilha desenhada entre plantas."],
    "water-cycle": [waterSticker, "Ondas desenhadas em azul e verde."],
  };
  return `<div class="game-list">${games.map((game) => {
    const [visual, alt] = visuals[game.id] ?? visuals["animal-search"];
    return `<article class="game-ticket game-ticket--${game.id} theme-${game.color}"><div class="ticket-visual"><span class="ticket-number">${game.number}</span><img src="${visual}" alt="${alt}" loading="lazy"></div><div class="ticket-copy"><p class="kicker">${game.age} <span>·</span> SEM PRESSA</p><h2>${game.title}</h2><p>${game.description}</p>${action(gameLink(game, from), game.action, "outline")}</div></article>`;
  }).join("")}</div>`;
}

export function gamesPage({ from }) {
  return layout({
    active: "jogos",
    content: `<div class="wrap page-top flow">
    ${from ? `<a class="back-link" href="#/${from}">‹ Voltar à trilha</a>` : ""}
    ${heading("Brincadeiras do Pantanal", "Hora de jogar!", "Três atividades. Jogue no seu ritmo, sem cronômetro.")}
    ${gameList(fieldGames, from)}
  </div>`,
  });
}

export function experiencePage({ from }) {
  const current = experiences.find((item) => item.slug === from);
  const young = from === "infantil-i";
  const games = fieldGames.filter((game) => game.experience === from);
  return layout({
    active: "explorar",
    mainClass: young ? "young-mode" : "",
    content: `
    <div class="wrap page-top flow">
      <a class="back-link" href="#/explorar">‹ Trocar de trilha</a>
      <div class="trail-head theme-${current.color}"><div>${heading(`Trilha ${current.number} · ${current.age}`, current.title, current.detail)}</div>${art(current.icon)}</div>
      ${
        young
          ? `<div class="young-actions">
        <a class="young-action--sign theme-ochre" href="#/${gameLink(games[0], from)}"><img src="${curiousSign}" alt="" aria-hidden="true"><strong>Levantar as folhas</strong></a>
        <a class="young-action--album theme-lagoon" href="#/fauna?origem=${from}">${art("bird")}<strong>Ver os animais</strong></a>
      </div>`
          : `${gameList(games, from)}
      <section aria-labelledby="field-topics"><h2 id="field-topics">Notas de campo</h2><ul class="topic-list">${pantanalTopics.map((topic) => `<li><a href="#/infantil-ii/tema/${topic.id}">${art(topicIcons[topic.id])}<span>${topic.label}</span>${art("arrow")}</a></li>`).join("")}</ul></section>`
      }
    </div>`,
  });
}

export function topicPage({ topic }) {
  const imageKey = {
    water: "water",
    vegetation: "vegetation",
    fauna: "fauna",
    preservation: "landscape",
  }[topic.id];
  return layout({
    active: "explorar",
    content: `<article class="wrap page-top flow"><a class="back-link" href="#/infantil-ii">‹ Voltar às notas de campo</a>
    ${heading("Nota de campo", topic.title, topic.summary)}
    <div class="field-detail"><figure>${photograph(imageKey, "", true)}</figure><div class="field-detail__note"><p class="kicker">Para pensar</p><h2>${topic.prompt}</h2>${topic.id === "fauna" ? action("fauna?origem=infantil-ii", "Ver os animais", "outline") : ""}<a href="#/sobre">Ver as fontes do projeto</a></div></div></article>`,
  });
}

function animalPhoto(animal) {
  return animal.visual.photoKey ?? "fauna";
}

export function faunaPage({ from, animal }) {
  const suffix = from ? `?origem=${from}` : "";
  return layout({
    active: "explorar",
    content: `<div class="wrap page-top flow">
    ${animal || from ? `<a class="back-link" href="#/${animal ? `fauna${suffix}` : from}">‹ ${animal ? "Voltar ao álbum" : "Voltar à trilha"}</a>` : ""}
    ${heading("Álbum de campo", animal?.commonName ?? "Quem vive por aqui?", animal?.shortDescription ?? "Veja de perto dois animais do Pantanal.")}
    ${animal ? `<figure class="single-photo">${photograph(animalPhoto(animal), "", true)}<figcaption>${animal.visual.status}</figcaption></figure>` : `<div class="album">${animals.map((item) => `<a href="#/fauna/${item.id}${suffix}">${photograph(animalPhoto(item))}<strong>${item.commonName} ${art("arrow")}</strong></a>`).join("")}</div>`}
  </div>`,
  });
}

export function journalPage({ from = "" } = {}) {
  const state = progressService.getProgress();
  return layout({
    active: "jornada",
    content: `<div class="wrap page-top flow">
    ${from ? `<a class="back-link" href="#/${from}">‹ Voltar à trilha</a>` : ""}
    ${heading("Expedição pessoal", "Meu diário de campo", "Seu progresso fica neste dispositivo.")}
    <section aria-labelledby="jogos-diario"><h2 id="jogos-diario">Jogos concluídos</h2><ul class="journal-list">${fieldGames
      .map((game) => {
        const done = state.completedGames.includes(game.id);
        return `<li><a href="#/${gameLink(game)}">${art(done ? "check" : game.icon)}<span><strong>${game.title}</strong><small>${done ? "Concluído" : "Ainda por jogar"}</small></span>${art("arrow")}</a></li>`;
      })
      .join("")}</ul></section>
    <section aria-labelledby="selos-diario"><h2 id="selos-diario">Selos de campo</h2>
      ${
        state.achievements.length
          ? `<ul class="stamps">${achievements
              .filter((item) => state.achievements.includes(item.id))
              .map(
                (item) =>
                  `<li>${art("check")}<strong>${item.title}</strong></li>`,
              )
              .join("")}</ul>`
          : `<p>Jogue ou leia uma nota de campo para ganhar seu primeiro selo.</p>`
      }
    </section>
  </div>`,
  });
}

export function aboutPage() {
  return layout({
    content: `<article class="wrap page-top flow reading-page">
    ${heading("Sobre o projeto", "Um Pantanal acessível.", "Uma proposta educativa para observar, brincar e conversar sobre o Pantanal.")}
    <section><h2>De onde vêm as histórias</h2><p>A visita de campo a Poconé e à Transpantaneira inspirou as atividades. As notas registram observações do relatório escolar. As fotografias ajudam a comparar detalhes da paisagem e dos animais.</p><p>Os mapas de jogo são esquemáticos e a ilustração é uma interpretação artística.</p><ul class="source-list"><li><cite>Trabalho de Geografia: Poconé</cite>, parte 3, seções sobre bioma, vegetação e hidrografia.</li><li><a href="https://www.infoteca.cnptia.embrapa.br/bitstream/doc/807537/1/DOC94.pdf">Pulso de inundação: processo ecológico essencial à vida no Pantanal</a> · Embrapa Pantanal (PDF).</li></ul></section>
    <section><h2>Créditos das fotografias</h2><ul class="source-list">${Object.values(
      photographs,
    )
      .map(
        (photo) =>
          `<li><a href="${photo.source}">${escapeHTML(photo.alt)}</a><br>${escapeHTML(photo.author)} · <a href="${photo.licenseUrl}">${photo.license}</a></li>`,
      )
      .join("")}</ul></section>
  </article>`,
  });
}

export function notFoundPage() {
  return layout({
    content: `<div class="wrap page-top flow">${heading("Fora da trilha", "Esse caminho terminou aqui.", "Volte ao mapa para escolher um destino.")}${action("inicio", "Voltar ao início")}</div>`,
  });
}
