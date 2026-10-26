import { photographs } from "../../data/photographs.js";
const illustrations = {
  "jacare-abstrato": `<path class="animal-visual__body" d="M47 143c13-33 55-50 112-45l34 4 72-29 79 8-56 38c-5 29-30 47-68 48l-103-1c-35-1-59-9-70-23Z"/>
    <path class="animal-visual__tail" d="m48 145-34 16 42 3"/>
    <path class="animal-visual__leg" d="m103 155-19 27 28 3 20-23m88-1 18 25 26-4-12-23"/>
    <path class="animal-visual__back" d="m115 103 8-15 10 14 10-16 11 17 11-15 11 16"/>
    <circle class="animal-visual__eye" cx="300" cy="110" r="4"/>`,
  "ave-abstrata": `<path class="animal-visual__body" d="M86 133c17-31 57-48 92-40 30 7 46 25 60 48-25 16-65 28-100 22-24-4-42-14-52-30Z"/>
    <path class="animal-visual__wing" d="M117 131c23-30 54-35 92-12-22 29-51 39-92 12Z"/>
    <path class="animal-visual__beak" d="m233 120 43 10-43 9Z"/>
    <path class="animal-visual__leg" d="m139 163-2 25m36-23 2 23m-22 0h-14m39 0h-14"/>
    <circle class="animal-visual__eye" cx="225" cy="119" r="3.5"/>`,
};

export function AnimalVisual({ animal, className = "" }) {
  if (animal.visual.kind === "licensed-photograph") {
    const photo = photographs[animal.visual.photoKey ?? "fauna"];
    return `<div class="animal-visual animal-visual--photo ${animal.visual.photoKey === "capybara" ? "animal-visual--capybara" : ""} ${className}"><img src="${photo.src}" alt="${escapeHTML(photo.alt)}" width="1200" height="800" loading="lazy" /><span class="animal-visual__caption">Foto de referência · ${photo.author}</span></div>`;
  }
  const illustration = illustrations[animal.visual.assetId];
  if (!illustration) {
    throw new RangeError(
      `Unknown project illustration: ${animal.visual.assetId}`,
    );
  }

  return `<div class="animal-visual ${className}">
    <svg viewBox="0 0 360 220" role="img" aria-label="${escapeHTML(animal.visual.alt)}" focusable="false">
      <path class="animal-visual__waterline" d="M20 183c40-9 70 8 111 0s73-8 108 0 66-7 101 0"/>
      ${illustration}
    </svg>
    <span class="animal-visual__caption">Ilustração educativa</span>
  </div>`;
}
import { escapeHTML } from "../../utils/html.js";
