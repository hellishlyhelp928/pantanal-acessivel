import { icon } from "../common/icon.js";

const links = [
  { key: "inicio", label: "Início", href: "#/inicio" },
  { key: "explorar", label: "Explorar", href: "#/explorar" },
  { key: "jornada", label: "Jornada", href: "#/jornada" },
  { key: "fauna", label: "Fauna", href: "#/fauna" },
  { key: "jogos", label: "Jogos", href: "#/jogos" },
  {
    key: "acessibilidade",
    label: "Acessibilidade",
    href: "#/acessibilidade",
  },
  { key: "educadores", label: "Educadores", href: "#/educadores" },
  { key: "sobre", label: "Sobre", href: "#/sobre" },
];

export function Navigation({ current = "", variant = "" } = {}) {
  const items = links
    .map(({ key, label, href }) => {
      const currentState =
        current === key ? (key === "explorar" ? "location" : "page") : "";
      const currentAttribute = currentState
        ? ` aria-current="${currentState}"`
        : "";
      return `<li><a href="${href}"${currentAttribute}>${label}</a></li>`;
    })
    .join("");

  const home = variant === "home";
  return `<nav class="navigation${home ? " navigation--home" : ""}" aria-label="Navegação principal">
    <ul class="navigation__desktop">${items}</ul>
    <details class="navigation__mobile"><summary>${icon("menu")}<span>Menu</span></summary><ul>${items}</ul></details>
  </nav>`;
}
