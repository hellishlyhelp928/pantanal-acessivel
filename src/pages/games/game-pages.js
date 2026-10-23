import { icon } from "../../components/common/icon.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { ContentSourceNote } from "../../components/content/content-source-note.js";
import { pantanalTopics } from "../../data/pantanal-topics.js";
import { getAchievement } from "../../data/achievements.js";
import { progressService } from "../../services/progress/progress-service.js";
import {
  advanceObservationChallenge,
  answerObservationChallenge,
  createObservationChallengeState,
} from "../../games/observation-challenge.js";
import {
  chooseVisualPairCard,
  createVisualPairsState,
  isVisualPairCardOpen,
} from "../../games/visual-pairs.js";

const returnPages = {
  "infantil-i": { href: "#/infantil-i", label: "Infantil I" },
  "infantil-ii": { href: "#/infantil-ii", label: "Infantil II" },
};

function returnPage(from, fallback) {
  return returnPages[from] ?? returnPages[fallback];
}

function GameShell({
  from,
  fallback,
  title,
  eyebrow,
  intro,
  content,
  feedback,
}) {
  const page = returnPage(from, fallback);
  return `${SkipLink()}${Header({ current: "explorar" })}<main id="conteudo" class="game-page">
    ${Container(
      `<a class="game-page__back" href="${page.href}">Voltar para ${page.label}</a>
      <header class="game-page__heading">
        <p class="eyebrow">${eyebrow}</p>
        <h1 tabindex="-1">${title}</h1>
        <p>${intro}</p>
      </header>
      <section class="game-panel" aria-label="${title}">
        <div data-game-content>${content}</div>
        <p class="game-feedback" data-game-announcement role="status" aria-live="polite" aria-atomic="true">${feedback}</p>
      </section>
      <p class="game-page__note">Sem cronômetro ou pontuação. A conclusão fica registrada neste dispositivo.</p>
      <a class="game-page__back" href="#/jornada?origem=${page.href.endsWith("infantil-i") ? "infantil-i" : "infantil-ii"}">Ver minha jornada</a>
      <a class="game-page__back game-page__back--bottom" href="${page.href}">Sair do jogo ${icon("arrow")}</a>`,
      "game-page__container",
    )}
  </main><footer class="site-footer"><div class="container site-footer__inner"><a class="site-footer__brand" href="#/inicio">Pantanal Acessível</a><p>Uma proposta educativa para descobrir e cuidar do Pantanal.</p><a href="#/inicio">Voltar para o início</a></div></footer>`;
}

function renderVisualPairs(state) {
  const topicsById = new Map(pantanalTopics.map((topic) => [topic.id, topic]));
  const isComplete = state.matchedTopicIds.length === 3;

  return `<div class="visual-pairs" data-visual-pairs>
    <div class="visual-pairs__heading"><p class="eyebrow">Jogo visual</p><h2>Encontre os pares</h2><p>Toque em duas cartas para encontrar desenhos iguais.</p></div>
    <ul class="visual-pairs__board" aria-label="Seis cartas para combinar">
      ${state.cards
        .map((card, index) => {
          const topic = topicsById.get(card.topicId);
          const isOpen = isVisualPairCardOpen(state, card);
          const isMatched = state.matchedTopicIds.includes(card.topicId);
          return `<li><button class="visual-pairs__card${isOpen ? " is-open" : ""}${isMatched ? " is-matched" : ""}" type="button" data-pair-card="${card.id}" aria-label="${isOpen ? `Carta ${index + 1}, ${topic.label}, aberta${isMatched ? ", par encontrado" : ""}` : `Carta ${index + 1}, fechada`}" aria-pressed="${isOpen}">
            <span class="visual-pairs__card-flip" aria-hidden="true"><span class="visual-pairs__card-face visual-pairs__card-back">${icon("spark")}</span><span class="visual-pairs__card-face visual-pairs__card-front">${icon(topic.icon)}</span></span>
            ${isMatched ? '<span class="visual-pairs__matched-mark" aria-hidden="true">✓</span>' : ""}
          </button></li>`;
        })
        .join("")}
    </ul>
    ${isComplete ? `<div class="visual-pairs__complete"><span class="visual-pairs__complete-seal" aria-hidden="true">${icon("spark")}</span><p><strong>Todos os pares encontrados!</strong><span>Você descobriu os símbolos do Pantanal.</span></p></div><button class="button button--primary" type="button" data-pairs-restart>Jogar de novo</button>` : ""}
    <p class="visual-pairs__legend">As figuras representam água, vegetação e fauna, temas do projeto.</p>
  </div>`;
}

export function InfantilIMatchPage({ from = "infantil-i" } = {}) {
  const state = createVisualPairsState();
  return GameShell({
    from,
    fallback: "infantil-i",
    eyebrow: "Infantil I · 2–5 anos",
    title: "Vamos combinar?",
    intro: "Olhe as figuras e encontre os pares iguais.",
    content: renderVisualPairs(state),
    feedback: state.message,
  });
}

export function mountInfantilIMatchPage(root, progress = progressService) {
  let state = createVisualPairsState();
  const content = root.querySelector("[data-game-content]");
  const announcement = root.querySelector("[data-game-announcement]");

  function onClick(event) {
    const cardButton = event.target.closest("[data-pair-card]");
    if (cardButton) {
      const wasComplete = state.matchedTopicIds.length === 3;
      state = chooseVisualPairCard(state, cardButton.dataset.pairCard);
      content.innerHTML = renderVisualPairs(state);
      let reward = "";
      if (!wasComplete && state.matchedTopicIds.length === 3) {
        const result = progress.completeGame("visual-pairs");
        reward = result.newAchievements
          .map((id) => getAchievement(id)?.title)
          .filter(Boolean)
          .join(", ");
      }
      announcement.textContent = reward
        ? `${state.message} Novo selo: ${reward}.`
        : state.message;
      const restart = content.querySelector("[data-pairs-restart]");
      if (restart) restart.focus();
      else
        content
          .querySelector(`[data-pair-card="${cardButton.dataset.pairCard}"]`)
          ?.focus();
      return;
    }

    if (event.target.closest("[data-pairs-restart]")) {
      state = createVisualPairsState(Math.random);
      content.innerHTML = renderVisualPairs(state);
      announcement.textContent = state.message;
      content.querySelector("[data-pair-card]")?.focus();
    }
  }

  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}

function renderObservationChallenge(state) {
  const challenge = state.challenges[state.activeIndex];
  if (!challenge || state.feedback === "complete") {
    return `<div class="observation-challenge observation-challenge--complete">
      <span class="observation-challenge__complete-seal" aria-hidden="true">${icon("spark")}</span>
      <p class="eyebrow">Desafio concluído</p><h2>Você conectou as notas aos temas!</h2>
      <p>As observações vieram dos materiais do projeto.</p>
      <button class="button button--primary" type="button" data-observation-restart>Jogar de novo</button>
    </div>`;
  }

  const isCorrect = state.feedback === "correct";
  const choices = challenge.choices
    .map((choice) => {
      const selected = isCorrect && state.selectedTopicId === choice.id;
      return `<li><button class="observation-challenge__choice${selected ? " is-correct" : ""}" type="button" data-observation-choice="${choice.id}" aria-pressed="${selected}" ${isCorrect ? "disabled" : ""}>
        <span class="observation-challenge__choice-icon" aria-hidden="true">${icon(choice.icon)}</span><span>${choice.label}</span>
        ${selected ? '<span class="observation-challenge__choice-state" aria-hidden="true">✓</span>' : ""}
      </button></li>`;
    })
    .join("");
  const nextLabel =
    state.activeIndex === state.challenges.length - 1
      ? "Ver resultado"
      : "Próxima nota";

  return `<article class="observation-challenge${state.feedback === "try-again" ? " has-retry" : ""}">
    <p class="observation-challenge__notebook-label"><span aria-hidden="true">${icon("leaf")}</span><span class="eyebrow">Caderno de campo · Nota de observação</span></p>
    <blockquote tabindex="-1" data-observation-note>${challenge.note}</blockquote>
    <fieldset class="observation-challenge__fieldset">
      <legend>Qual tema combina com esta nota?</legend>
      <ul class="observation-challenge__choices">${choices}</ul>
    </fieldset>
    ${isCorrect ? `<button class="button button--primary" type="button" data-observation-next>${nextLabel}</button>` : ""}
    ${ContentSourceNote({
      sourceIds: challenge.sourceIds,
      note: "Esta nota é uma síntese atribuída ao material listado acima.",
    })}
  </article>`;
}

export function InfantilIIObservationPage({ from = "infantil-ii" } = {}) {
  const state = createObservationChallengeState();
  return GameShell({
    from,
    fallback: "infantil-ii",
    eyebrow: "Infantil II · 6–10 anos",
    title: "Detetives do Pantanal",
    intro: "Leia uma nota e ligue-a ao tema certo.",
    content: renderObservationChallenge(state),
    feedback: "Escolha o tema que combina com a nota.",
  });
}

export function mountInfantilIIObservationPage(
  root,
  progress = progressService,
) {
  let state = createObservationChallengeState();
  const content = root.querySelector("[data-game-content]");
  const announcement = root.querySelector("[data-game-announcement]");

  function onClick(event) {
    const choice = event.target.closest("[data-observation-choice]");
    if (choice) {
      state = answerObservationChallenge(
        state,
        choice.dataset.observationChoice,
      );
      content.innerHTML = renderObservationChallenge(state);
      announcement.textContent =
        state.feedback === "correct"
          ? `Isso! A nota combina com ${state.challenges[state.activeIndex].label.toLowerCase()}.`
          : "Essa nota combina com outro tema. Tente de novo.";
      const next = content.querySelector("[data-observation-next]");
      if (next) next.focus();
      else
        content
          .querySelector(
            `[data-observation-choice="${choice.dataset.observationChoice}"]`,
          )
          ?.focus();
      return;
    }

    if (event.target.closest("[data-observation-next]")) {
      state = advanceObservationChallenge(state);
      content.innerHTML = renderObservationChallenge(state);
      if (state.feedback === "complete") {
        const result = progress.completeGame("observation-challenge");
        const reward = result.newAchievements
          .map((id) => getAchievement(id)?.title)
          .filter(Boolean)
          .join(", ");
        announcement.textContent = reward
          ? `Desafio concluído. Você conectou as notas aos temas. Novo selo: ${reward}.`
          : "Desafio concluído. Você conectou as notas aos temas.";
      } else
        announcement.textContent =
          "Próxima nota. Escolha o tema que combina com ela.";
      const restart = content.querySelector("[data-observation-restart]");
      if (restart) restart.focus();
      else content.querySelector("[data-observation-note]")?.focus();
      return;
    }

    if (event.target.closest("[data-observation-restart]")) {
      state = createObservationChallengeState();
      content.innerHTML = renderObservationChallenge(state);
      announcement.textContent = "Desafio reiniciado. Escolha o tema da nota.";
      content.querySelector("[data-observation-note]")?.focus();
    }
  }

  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}
