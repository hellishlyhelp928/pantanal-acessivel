import { icon } from "../common/icon.js";

const mainLinks = [
  { key: "inicio", label: "Início", href: "#/inicio" },
  { key: "explorar", label: "Experiências", href: "#/explorar" },
  { key: "jornada", label: "Jornada", href: "#/jornada" },
  { key: "fauna", label: "Fauna", href: "#/fauna" },
  { key: "jogos", label: "Jogos", href: "#/jogos" },
  { key: "educadores", label: "Educadores", href: "#/educadores" },
];

const moreLinks = [
  {
    key: "acessibilidade",
    label: "Acessibilidade",
    href: "#/acessibilidade",
  },
  { key: "sobre", label: "Sobre", href: "#/sobre" },
];

const allLinks = [...mainLinks, ...moreLinks];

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
  const primary = mainLinks.map((link) => renderLink(link, current)).join("");
  const secondary = moreLinks.map((link) => renderLink(link, current)).join("");
  const mobileItems = allLinks.map((link) => renderLink(link, current)).join("");
  const moreIsCurrent = moreLinks.some((link) => link.key === current);
  const moreLabel = moreIsCurrent
    ? "Mais — a página atual está neste menu"
    : "Mais";

  return '<nav class="navigation navigation--refined' +
    (home ? " navigation--home" : "") +
    '" aria-label="Navegação principal"><ul class="navigation__desktop">' +
    primary +
    '<li class="navigation__more"><details' +
    (moreIsCurrent ? ' data-current="true"' : "") +
    '><summary aria-label="' +
    moreLabel +
    '">Mais ' +
    icon("arrow") +
    "</summary><ul>" +
    secondary +
    '</ul></details></li></ul><details class="navigation__mobile"><summary>' +
    icon("menu") +
    "<span>Menu</span></summary><ul>" +
    mobileItems +
    "</ul></details></nav>";
}
