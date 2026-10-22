import { Navigation } from "../navigation/navigation.js";
import { icon } from "../common/icon.js";
import { Container } from "./container.js";

export function Header({ current = "" } = {}) {
  return `<header class="site-header">
    ${Container(
      `<a class="brand" href="#/inicio" aria-label="Pantanal Acessível — início">
      <span class="brand__mark">${icon("marsh")}</span>
      <span class="brand__name">Pantanal <span>Acessível</span></span>
    </a>${Navigation({ current })}`,
      "site-header__inner",
    )}
  </header>`;
}
