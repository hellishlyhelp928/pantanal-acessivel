import { Badge } from "./badge.js";
import { Card } from "./card.js";
import { icon } from "./icon.js";

export function ExperiencePanel({
  id,
  age,
  title,
  description,
  variant,
  cues,
  href,
  actionLabel = "Conhecer esta experiência",
}) {
  const cueMarkup = cues
    .map(
      ({ name, label }) =>
        `<li><span class="experience-panel__cue-icon">${icon(name)}</span><span>${label}</span></li>`,
    )
    .join("");

  const actionMarkup = href
    ? `<span class="experience-panel__action" id="${id}-action">${actionLabel} <span aria-hidden="true">→</span></span>`
    : "";
  const content = `<div class="experience-panel__top"><span id="${id}-age">${Badge(age, variant === "trail" ? "sun" : "green")}</span><span class="experience-panel__number" aria-hidden="true">${variant === "trail" ? "02" : "01"}</span></div>
      <h3 id="${id}-title">${title}</h3>
      <p>${description}</p>
      <ul class="experience-panel__cues">${cueMarkup}</ul>
      <span class="experience-panel__placeholder">Em preparação</span>
      ${actionMarkup}`;

  return Card({
    className: `experience-panel experience-panel--${variant}`,
    labelledBy: `${id}-title`,
    content: href
      ? `<a class="experience-panel__link" href="${href}" aria-labelledby="${id}-title ${id}-age ${id}-action">${content}</a>`
      : content,
  });
}
