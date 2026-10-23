import { Navigation } from "../navigation/navigation.js";
import { icon } from "../common/icon.js";
import { Container } from "./container.js";

export function Header({ current = "", variant = "" } = {}) {
  const homeVariant = variant === "home";
  const brand = homeVariant
    ? `<span class="brand__name brand__name--home"><span class="brand__line brand__line--top">PANTANAL</span><span class="brand__line brand__line--bottom">ACESSÍVEL ${icon("leaf")}</span></span>`
    : `<span class="brand__mark">${icon("marsh")}</span><span class="brand__name">Pantanal <span>Acessível</span></span>`;

  return `<header class="site-header${homeVariant ? " site-header--home" : ""}">
    ${Container(
      `<a class="brand${homeVariant ? " brand--home" : ""}" href="#/inicio" aria-label="Pantanal Acessível — início">${brand}</a>${Navigation({ current, variant })}`,
      "site-header__inner",
    )}
  </header>`;
}
