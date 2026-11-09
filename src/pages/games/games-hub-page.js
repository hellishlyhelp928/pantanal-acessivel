import riverPhoto from "../../assets/photography/rio.webp";
import vegetationPhoto from "../../assets/photography/vegetacao.webp";
import { Footer } from "../../components/layout/footer.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { icon } from "../../components/common/icon.js";

function GameChoice({ id, age, title, description, image, href, action }) {
  return '<article class="game-choice game-choice--' +
    id +
    '"><a class="game-choice__image" href="' +
    href +
    '" aria-label="' +
    title +
    ", " +
    age +
    '. ' +
    action +
    '"><img src="' +
    image +
    '" alt="" loading="lazy"/><span class="game-choice__mark" aria-hidden="true">' +
    icon(id === "cycle" ? "water" : "marsh") +
    '</span><span class="game-choice__open">Jogar ' +
    icon("arrow") +
    '</span></a><div class="game-choice__copy"><p class="eyebrow">' +
    age +
    '</p><h2>' +
    title +
    "</h2><p>" +
    description +
    '</p><a href="' +
    href +
    '">' +
    action +
    " " +
    icon("arrow") +
    "</a></div></article>";
}

export function GamesHubPage() {
  const choices = [
    GameChoice({
      id: "cycle",
      age: "Pequenos Curiosos · 2–5 anos",
      title: "Água que vai e vem",
      description: "Toque nas setas e veja a paisagem mudar.",
      image: vegetationPhoto,
      href: "#/jogos/pares?origem=infantil-i",
      action: "Brincar com a água",
    }),
    GameChoice({
      id: "river",
      age: "Exploradores · 6–10 anos",
      title: "Canoa na correnteza",
      description: "Guie Capi por caminhos de cheia e vazante.",
      image: riverPhoto,
      href: "#/jogos/observacao?origem=infantil-ii",
      action: "Conduzir a canoa",
    }),
  ].join("");

  return SkipLink() +
    Header({ current: "jogos" }) +
    '<main id="conteudo" class="games-hub games-hub--fieldplay">' +
    Container(
      '<header class="games-hub__heading"><p class="eyebrow">Jogos do Pantanal</p>' +
        '<h1 tabindex="-1">Brincar com as águas</h1>' +
        "<p>Uma brincadeira para cada idade.</p></header>" +
        '<section class="games-hub__choices" aria-label="Escolha um jogo">' +
        choices +
        "</section>" +
        '<p class="games-hub__note">Sem cronômetro. Sem conta.</p>',
      "games-hub__container",
    ) +
    "</main>" +
    Footer();
}
