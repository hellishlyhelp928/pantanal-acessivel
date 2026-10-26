import { TopicPhotograph } from "../content/topic-photograph.js";
import { progressService } from "../../services/progress/progress-service.js";

export function DiscoveryTrail({ themes, id = "trilha-descoberta" }) {
  const visited = new Set(progressService.getProgress().visitedTopics);
  const stops = themes
    .map(
      (
        { id: themeId, title, hint, href, actionLabel },
        index,
      ) => `<li class="discovery-trail__stop">
        <button class="discovery-trail__button" type="button" data-trail-theme="${themeId}" aria-pressed="false" aria-controls="${id}-detail">
          <span class="discovery-trail__number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <span class="discovery-trail__icon" aria-hidden="true">${TopicPhotograph(themeId)}</span>
          <span class="discovery-trail__copy"><strong>${title}</strong><span>${hint}</span></span>
          <span class="discovery-trail__visited" data-visited-marker${visited.has(themeId) ? "" : " hidden"}>Visto</span>
        </button>
        ${href ? `<a class="discovery-trail__action" data-trail-link="${themeId}" href="${href}" hidden>${actionLabel ?? "Explorar este tema"}</a>` : ""}
      </li>`,
    )
    .join("");

  return `<section class="discovery-trail" aria-labelledby="${id}-title">
    <header class="discovery-trail__heading">
      <p class="eyebrow">Trilha de descoberta</p>
      <h2 id="${id}-title">Escolha uma parada</h2>
      <p>Explore os temas, leia uma pergunta e siga sua curiosidade.</p>
    </header>
    <div class="discovery-trail__map">
      <svg class="discovery-trail__route-art" viewBox="0 0 1000 500" aria-hidden="true" focusable="false">
        <path d="M250 110C410 15 590 15 750 110S590 250 250 390s340 175 500 60" />
      </svg>
      <ol class="discovery-trail__stops">${stops}</ol>
    </div>
    <p class="discovery-trail__map-note">Uma jornada educativa conceitual, não um mapa geográfico.</p>
    <div class="discovery-trail__detail" id="${id}-detail" data-trail-detail aria-live="polite" aria-atomic="true">
      <p class="discovery-trail__detail-label">Sua pergunta de exploração</p>
      <h3 data-trail-title>Por onde você quer começar?</h3>
      <p data-trail-prompt>Escolha uma parada para descobrir uma pergunta.</p>
    </div>
    <p class="discovery-trail__session" data-trail-session role="status">Você ainda não abriu nenhuma parada nesta visita.</p>
  </section>`;
}

export function mountDiscoveryTrail(root, themes, progress = progressService) {
  const buttons = [...root.querySelectorAll("[data-trail-theme]")];
  const detailTitle = root.querySelector("[data-trail-title]");
  const detailPrompt = root.querySelector("[data-trail-prompt]");
  const sessionStatus = root.querySelector("[data-trail-session]");
  const visited = new Set();
  const alreadyVisited = new Set(progress.getProgress().visitedTopics);

  function onChoose(event) {
    const themeId = event.currentTarget.dataset.trailTheme;
    const theme = themes.find((item) => item.id === themeId);
    if (!theme) return;

    visited.add(themeId);
    for (const button of buttons) {
      const selected = button === event.currentTarget;
      button.setAttribute("aria-pressed", String(selected));
      const marker = button.querySelector("[data-visited-marker]");
      if (marker)
        marker.hidden = !(
          visited.has(button.dataset.trailTheme) ||
          alreadyVisited.has(button.dataset.trailTheme)
        );
      const action = root.querySelector(
        `[data-trail-link="${button.dataset.trailTheme}"]`,
      );
      if (action) action.hidden = !selected;
    }

    const result = progress.visitTopic(themeId);

    if (detailTitle) detailTitle.textContent = theme.title;
    if (detailPrompt) detailPrompt.textContent = theme.prompt;
    if (sessionStatus) {
      const count = visited.size;
      sessionStatus.textContent = result.newAchievements.length
        ? `${count === 1 ? "Primeira parada" : `${count} paradas`} nesta visita. Novo selo conquistado!`
        : count === 1
          ? "Você abriu 1 parada nesta visita."
          : `Você abriu ${count} paradas nesta visita.`;
    }
  }

  buttons.forEach((button) => button.addEventListener("click", onChoose));

  return () =>
    buttons.forEach((button) => button.removeEventListener("click", onChoose));
}
