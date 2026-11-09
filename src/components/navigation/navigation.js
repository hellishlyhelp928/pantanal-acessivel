import { icon } from "../common/icon.js";

const mainLinks = [
  { key: "inicio", label: "Início", href: "#/inicio" },
  { key: "explorar", label: "Experiências", href: "#/explorar" },
  { key: "fauna", label: "Fauna", href: "#/fauna" },
  { key: "jogos", label: "Jogos", href: "#/jogos" },
  { key: "educadores", label: "Educadores", href: "#/educadores" },
  {
    key: "acessibilidade",
    label: "Acessibilidade",
    href: "#/acessibilidade",
  },
];

function renderLink({ key, label, href }, current) {
  const currentState =
    current === key ? (key === "explorar" ? "location" : "page") : "";
  const currentAttribute = currentState
    ? ' aria-current="' + currentState + '"'
    : "";
  return '<li><a href="' + href + '"' + currentAttribute + ">" + label + "</a></li>";
}

export function Navigation({ current = "", variant = "" } = {}) {
  const home = variant === "home";
  const links = mainLinks.map((link) => renderLink(link, current)).join("");

  return '<nav class="navigation navigation--refined' +
    (home ? " navigation--home" : "") +
    '" aria-label="Navegação principal"><ul class="navigation__desktop">' +
    links +
    '</ul><details class="navigation__mobile"><summary>' +
    icon("menu") +
    "<span>Menu</span></summary><ul>" +
    links +
    "</ul></details></nav>";
}
