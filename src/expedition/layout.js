import { art } from "./art.js";
import { photographs } from "../data/photographs.js";

const childNav = [
  ["explorar", "Explorar", "compass"],
  ["jogos", "Jogos", "paw"],
  ["jornada", "Meu diário", "book"],
];
const teacherNav = [
  ["educadores", "Caderno docente", "book"],
  ["educadores/entrar", "Conta docente", "compass"],
];

export function action(href, label, type = "primary", icon = "arrow") {
  return `<a class="action action--${type}" href="#/${href}">${label}${art(icon)}</a>`;
}

function navLink([href, label, icon], active) {
  return `<a href="#/${href}"${href === active ? ' aria-current="page"' : ""}>${art(icon)} <span>${label}</span></a>`;
}

export function layout({ active, content, mode = "field", mainClass = "" }) {
  const teacher = mode === "teacher";
  return `<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header class="site-head">
      <div class="site-head__inner">
        <a class="brand" href="#/inicio" aria-label="Pantanal Acessível, início">${art("compass")}<span>Pantanal <strong>Acessível</strong></span></a>
        <nav class="main-nav" aria-label="${teacher ? "Navegação docente" : "Navegação da expedição"}">${(teacher ? teacherNav : childNav).map((item) => navLink(item, active)).join("")}</nav>
        <div class="head-tools">
          <a class="access-link" href="#/acessibilidade" aria-label="Acessibilidade"${active === "acessibilidade" ? ' aria-current="page"' : ""}>${art("access")}</a>
          ${teacher ? action("inicio", "Área infantil", "outline") : action("educadores", "Sou educador", "outline")}
        </div>
      </div>
    </header>
    <main id="conteudo" tabindex="-1" class="${mainClass}">${content}</main>
    <footer class="site-foot">
      <div class="wrap foot-grid">
        <div><strong>Pantanal Acessível</strong><p>Projeto educativo sobre o Pantanal de Poconé, em Mato Grosso.</p></div>
        <nav aria-label="Rodapé"><a href="#/fauna">Fauna</a><a href="#/educadores">Educadores</a><a href="#/acessibilidade">Acessibilidade</a><a href="#/sobre">Sobre e fontes</a></nav>
      </div>
    </footer>`;
}

export function heading(kicker, title, summary = "") {
  return `<p class="kicker">${kicker}</p><h1 tabindex="-1">${title}</h1>${summary ? `<p class="lead">${summary}</p>` : ""}`;
}

export function photograph(key, className = "", eager = false) {
  const photo = photographs[key];
  return `<img class="${className}" src="${photo.src}" alt="${photo.alt}" loading="${eager ? "eager" : "lazy"}" decoding="async">`;
}
