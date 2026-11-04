import { Navigation } from "../navigation/navigation.js";
import { icon } from "../common/icon.js";
import { Container } from "./container.js";

export function Header({ current = "", variant = "" } = {}) {
  const homeVariant = variant === "home";
  const brand = `<span class="brand__mark">${icon("marsh")}</span><span class="brand__name">Pantanal <span>Acessível</span></span>`;

  return `<header class="site-header${homeVariant ? " site-header--home" : ""}">
    ${Container(
      `<a class="brand" href="#/inicio">${brand}</a>${Navigation({ current, variant })}`,
      "site-header__inner",
    )}
  </header>`;
}
