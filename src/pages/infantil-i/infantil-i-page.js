import { AnimalVisual } from "../../components/content/animal-visual.js";
import { animals } from "../../data/animals.js";
import { icon } from "../../components/common/icon.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { Footer } from "../../components/layout/footer.js";
import { SkipLink } from "../../components/common/skip-link.js";
import {
  JourneyProgress,
  mountJourneyProgress,
} from "../../components/common/journey-progress.js";
import { progressService } from "../../services/progress/progress-service.js";

const explorations = [
  { id: "water", label: "Água", icon: "water", prompt: "Vamos olhar a água." },
  {
    id: "plants",
    label: "Plantas",
    icon: "leaf",
    prompt: "Vamos observar as plantas.",
  },
  {
    id: "animals",
    label: "Animais",
    icon: "paw",
    prompt: "Vamos descobrir os animais.",
  },
];

function ExplorationChoices() {
  const visited = new Set(progressService.getProgress().visitedTopics);
  const topicId = { water: "water", plants: "vegetation", animals: "fauna" };
  return `<div class="infantil-one__choices" role="group" aria-label="Escolha o que explorar">
    ${explorations
      .map(
        ({
          id,
          label,
          icon: iconName,
        }) => `<button class="infantil-one__choice infantil-one__choice--${id}${visited.has(topicId[id]) ? " is-discovered" : ""}" type="button" data-exploration="${id}" aria-label="Explorar ${label}${visited.has(topicId[id]) ? ", descoberta registrada" : ""}" data-topic-id="${topicId[id]}" aria-pressed="false">
          <span class="infantil-one__choice-art" aria-hidden="true">${icon(iconName)}</span>
          <span class="infantil-one__choice-label">${label}</span>
          <span class="infantil-one__discovered-mark" aria-hidden="true">${visited.has(topicId[id]) ? "✓" : ""}</span>
        </button>`,
      )
      .join("")}
  </div>`;
}

function Scene() {
  return `<div class="infantil-one__scene" data-scene="welcome" aria-hidden="true">
    <div class="infantil-one__scene-animals">${animals.map((animal) => AnimalVisual({ animal, className: "infantil-one__scene-animal" })).join("")}</div>
    <span class="infantil-one__scene-sun"></span>
    <span class="infantil-one__scene-hill"></span>
    <span class="infantil-one__scene-water"></span>
    <span class="infantil-one__scene-reeds">${icon("leaf")}</span>
    <span class="infantil-one__scene-paw">${icon("paw")}</span>
  </div>`;
}

export function InfantilIPage() {
  return `${SkipLink()}${Header({ current: "explorar" })}<main id="conteudo" class="infantil-one">
    ${Container(
      `<header class="infantil-one__heading">
        <p class="eyebrow">Infantil I <span aria-hidden="true">·</span> 2–5 anos</p>
        <h1 tabindex="-1">Vamos descobrir?</h1>
        <p>Escolha uma figura para começar.</p>
      </header>
      <div class="infantil-one__experience">
        ${Scene()}
        <section class="infantil-one__explorer" aria-labelledby="infantil-one-explore-title">
          <h2 id="infantil-one-explore-title">O que vamos encontrar?</h2>
          ${ExplorationChoices()}
          <p class="infantil-one__response" data-exploration-response aria-live="polite" aria-atomic="true">Toque em uma figura.</p>
          <a class="infantil-one__animals-link" data-infantil-i-animals-link href="#/fauna?origem=infantil-i" hidden>Conhecer os animais ${icon("arrow")}</a>
        </section>
      </div>
      <section class="infantil-one__game-entry" aria-labelledby="infantil-one-game-title">
        <div class="infantil-one__game-entry-mark" aria-hidden="true">${icon("match")}</div>
        <div><p class="eyebrow">Jogo visual</p><h2 id="infantil-one-game-title">Encontre os pares</h2><p>Combine figuras de água, plantas e animais.</p></div>
        <a class="button button--primary" href="#/jogos/pares?origem=infantil-i">Jogar ${icon("arrow")}</a>
      </section>
      <p class="infantil-one__note">Este jogo não usa sons automáticos e pode ser jogado por toque ou teclado.</p>
      ${JourneyProgress({ variant: "infantil-i" })}`,
      "infantil-one__container",
    )}
  </main>${Footer()}`;
}

export function mountInfantilIPage(root, progress = progressService) {
  const buttons = [...root.querySelectorAll("[data-exploration]")];
  const scene = root.querySelector("[data-scene]");
  const response = root.querySelector("[data-exploration-response]");
  const animalsLink = root.querySelector("[data-infantil-i-animals-link]");

  function onChoose(event) {
    const selected = event.currentTarget.dataset.exploration;
    const choice = explorations.find((item) => item.id === selected);
    if (!choice) return;

    for (const button of buttons) {
      const isSelected = button === event.currentTarget;
      button.setAttribute("aria-pressed", String(isSelected));
    }
    scene?.setAttribute("data-scene", selected);
    if (response) response.textContent = choice.prompt;
    if (animalsLink) animalsLink.hidden = selected !== "animals";
    const result = progress.visitTopic(
      event.currentTarget.dataset.topicId ??
        { water: "water", plants: "vegetation", animals: "fauna" }[selected],
    );
    event.currentTarget.classList?.add("is-discovered");
    event.currentTarget.setAttribute(
      "aria-label",
      `Explorar ${choice.label}, descoberta registrada`,
    );
    const mark = event.currentTarget.querySelector?.(
      ".infantil-one__discovered-mark",
    );
    if (mark) mark.textContent = "✓";
    if (result.newAchievements.length && response)
      response.textContent += " Um novo selo apareceu na sua jornada!";
  }

  buttons.forEach((button) => button.addEventListener("click", onChoose));

  const unsubscribeProgress = mountJourneyProgress(root, progress);
  return () => {
    buttons.forEach((button) => button.removeEventListener("click", onChoose));
    unsubscribeProgress();
  };
}
