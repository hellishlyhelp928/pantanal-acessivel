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
}) {
  const cueMarkup = cues
    .map(
      ({ name, label }) =>
        `<li><span class="experience-panel__cue-icon">${icon(name)}</span><span>${label}</span></li>`,
    )
    .join("");

  return Card({
    className: `experience-panel experience-panel--${variant}`,
    labelledBy: `${id}-title`,
    content: `<div class="experience-panel__top">${Badge(age, variant === "trail" ? "sun" : "green")}<span class="experience-panel__number">${variant === "trail" ? "02" : "01"}</span></div>
      <h3 id="${id}-title">${title}</h3>
      <p>${description}</p>
      <ul class="experience-panel__cues">${cueMarkup}</ul>
      <span class="experience-panel__placeholder">Mascotes em criação</span>`,
  });
}
