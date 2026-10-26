import { SymbolArt } from "./symbol-art.js";
import { achievements } from "../../data/achievements.js";
import { pantanalTopics } from "../../data/pantanal-topics.js";
import {
  progressGames,
  progressService,
} from "../../services/progress/progress-service.js";
import { icon } from "./icon.js";

function achievementSeal(achievement, earned) {
  return `<li class="journey-progress__seal${earned ? " is-earned" : ""}" aria-label="${achievement.title}: ${earned ? "conquistada" : "ainda não conquistada"}">
    <span class="journey-progress__seal-art journey-progress__seal-art--${achievement.id}" aria-hidden="true">${SymbolArt(achievement.id === "water-explorer" ? "water" : achievement.id === "green-friend" ? "plants" : achievement.id === "fauna-observer" ? "fauna" : achievement.id === "challenge-keeper" ? "observe" : achievement.id === "pantanal-caregiver" ? "care" : "discover")}</span>
    <span>${achievement.title}</span>
    <span class="journey-progress__seal-state">${earned ? "Conquistada" : "A descobrir"}</span>
  </li>`;
}

export function JourneyProgress({
  variant = "infantil-ii",
  detail = true,
  progress = progressService.getProgress(),
} = {}) {
  const compact = variant === "infantil-i";
  const topics = compact
    ? pantanalTopics.filter(({ id }) => id !== "preservation")
    : pantanalTopics;
  const earned = new Set(progress.achievements);
  const found = topics.filter(({ id }) =>
    progress.visitedTopics.includes(id),
  ).length;
  const total = topics.length + (compact ? 0 : progressGames.length);
  const done =
    topics.filter(({ id }) => progress.visitedTopics.includes(id)).length +
    (compact
      ? 0
      : progress.completedGames.filter((id) => progressGames.includes(id))
          .length);
  const topicMarks = topics
    .map((topic) => {
      const visited = progress.visitedTopics.includes(topic.id);
      return `<li class="journey-progress__stop${visited ? " is-complete" : ""}" aria-label="${topic.label}: ${visited ? "visitado" : "a explorar"}">
      <span class="journey-progress__stop-icon" aria-hidden="true">${SymbolArt(topic.id === "water" ? "water" : topic.id === "vegetation" ? "plants" : topic.id === "fauna" ? "fauna" : "protect")}</span><span>${topic.label}</span><span class="journey-progress__stop-state">${visited ? "Descoberto" : "Explore"}</span>
    </li>`;
    })
    .join("");

  return `<section class="journey-progress${compact ? " journey-progress--compact" : ""}" data-journey-progress="${compact ? "infantil-i" : "infantil-ii"}" data-journey-detail="${detail}" aria-labelledby="journey-progress-title">
    <div class="journey-progress__heading"><div><p class="eyebrow">Sua jornada</p><h2 id="journey-progress-title">${compact ? "Descobertas" : "Um caminho feito de descobertas"}</h2></div>
      <span class="journey-progress__count" aria-label="${found} temas explorados">${SymbolArt("journey")}<strong>${found}</strong><span>${compact ? "temas" : "temas explorados"}</span></span>
    </div>
    <div class="journey-progress__meter" role="progressbar" aria-label="Progresso da jornada" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}" aria-valuetext="${done} de ${total} etapas concluídas"><span style="--journey-progress: ${total ? (done / total) * 100 : 0}%"></span></div>
    <div class="journey-progress__trail">
      <svg class="journey-progress__trail-art" viewBox="0 0 800 330" aria-hidden="true" focusable="false"><path d="M110 80C110 20 305 20 365 80s60 170 160 170 165-40 165-115" /></svg>
      <ol class="journey-progress__path" aria-label="Temas da jornada">${topicMarks}</ol>
    </div>
    <p class="journey-progress__trail-note">Uma trilha de temas para explorar, sem escala geográfica.</p>
    ${
      compact
        ? ""
        : `<div class="journey-progress__games" aria-label="Desafios educativos">
      <span class="journey-progress__game${progress.completedGames.includes("visual-pairs") ? " is-complete" : ""}">${icon("match")}<span>Encontre os pares</span><strong>${progress.completedGames.includes("visual-pairs") ? "Concluído" : "A explorar"}</strong></span>
      <span class="journey-progress__game${progress.completedGames.includes("observation-challenge") ? " is-complete" : ""}">${icon("spark")}<span>Detetives do Pantanal</span><strong>${progress.completedGames.includes("observation-challenge") ? "Concluído" : "A explorar"}</strong></span>
    </div>
    ${detail ? `<div class="journey-progress__collection"><h3>Selos de descoberta</h3><ul>${achievements.map((item) => achievementSeal(item, earned.has(item.id))).join("")}</ul></div>` : ""}`
    }
    <a class="journey-progress__link" href="#/jornada?origem=${compact ? "infantil-i" : "infantil-ii"}">${compact ? "Ver minha jornada" : "Abrir minha jornada"} ${icon("arrow")}</a>
  </section>`;
}

export function mountJourneyProgress(root, service = progressService) {
  function render() {
    const panels = [...root.querySelectorAll("[data-journey-progress]")];
    for (const panel of panels) {
      const variant = panel.dataset.journeyProgress;
      panel.outerHTML = JourneyProgress({
        variant,
        detail: panel.dataset.journeyDetail !== "false",
        progress: service.getProgress(),
      });
    }
  }

  return service.subscribe(render);
}
