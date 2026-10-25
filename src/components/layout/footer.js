import { Container } from "./container.js";

const footerLinks = [
  ["Início", "#/inicio"],
  ["Experiências", "#/explorar"],
  ["Minha jornada", "#/jornada"],
  ["Fauna", "#/fauna"],
  ["Jogos", "#/jogos"],
  ["Educadores", "#/educadores"],
  ["Sobre", "#/sobre"],
  ["Acessibilidade", "#/acessibilidade"],
];

export function Footer({ variant = "" } = {}) {
  const home = variant === "home";
  const links = footerLinks
    .map(([label, href]) => `<a href="${href}">${label}</a>`)
    .join("");

  return `<footer class="${home ? "home-footer" : "site-footer"}">
    ${Container(
      `<a href="#/inicio" class="${home ? "home-footer__brand" : "site-footer__brand"}">Pantanal Acessível</a>
      <p>Uma proposta educativa para descobrir e cuidar do Pantanal.</p>
      <nav aria-label="Navegação do rodapé">${links}</nav>`,
      home ? "home-footer__inner" : "site-footer__inner",
    )}
  </footer>`;
}
