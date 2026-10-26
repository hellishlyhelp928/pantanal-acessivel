import { AnimalVisual } from "./animal-visual.js";
import { icon } from "../common/icon.js";
import { escapeHTML } from "../../utils/html.js";

export function AnimalCard({ animal, origin = "" }) {
  const originQuery = origin ? `?origem=${origin}` : "";
  return `<li class="animal-card-list__item">
    <article class="animal-card">
      <a class="animal-card__link" href="#/fauna/${escapeHTML(animal.id)}${originQuery}">
        ${AnimalVisual({ animal, className: "animal-card__art" })}
        <span class="animal-card__copy">
          <span class="animal-card__category">${animal.visual.photoKey === "capybara" ? "Referência fotográfica" : "Registro de campo"}</span>
          <strong>${escapeHTML(animal.commonName)}</strong>
          <span>${escapeHTML(animal.shortDescription)}</span>
          <span class="animal-card__action">Ler registro ${icon("arrow")}</span>
        </span>
      </a>
    </article>
  </li>`;
}
