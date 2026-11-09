import landscapeWide from "../../assets/photography/panorama.webp";
import landscapeMobile from "../../assets/photography/panorama-mobile.webp";
import riverPhoto from "../../assets/photography/rio.webp";
import vegetationPhoto from "../../assets/photography/vegetacao.webp";
import curiousSign from "../../assets/home/pequenos-curiosos-sign.webp";
import explorerFieldbook from "../../assets/home/exploradores-fieldbook.webp";
import { icon } from "../../components/common/icon.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Footer } from "../../components/layout/footer.js";

function AgePath({ id, name, age, action, href, image, photo }) {
  return '<a class="home-age-path home-age-path--' +
    id +
    '" href="' +
    href +
    '" aria-label="' +
    name +
    ", " +
    age +
    ". " +
    action +
    '"><span class="home-age-path__picture"><img class="home-age-path__photo" src="' +
    photo +
    '" alt="" aria-hidden="true" loading="lazy"/><img class="home-age-path__art" src="' +
    image +
    '" alt="" aria-hidden="true" loading="lazy"/></span><span class="home-age-path__copy"><span class="home-age-path__age">' +
    age +
    '</span><h3>' +
    name +
    '</h3><span class="home-age-path__action">' +
    action +
    " " +
    icon("arrow") +
    "</span></span></a>";
}

export function Home({ current = "inicio" } = {}) {
  const choices = [
    AgePath({
      id: "curiosos",
      name: "Pequenos Curiosos",
      age: "2–5 anos",
      action: "Entrar na experiência",
      href: "#/infantil-i",
      image: curiousSign,
      photo: vegetationPhoto,
    }),
    AgePath({
      id: "exploradores",
      name: "Exploradores do Pantanal",
      age: "6–10 anos",
      action: "Entrar na experiência",
      href: "#/infantil-ii",
      image: explorerFieldbook,
      photo: riverPhoto,
    }),
  ].join("");

  return SkipLink() +
    '<div class="home-page home-page--fieldnote">' +
    Header({ current, variant: "home" }) +
    '<main id="conteudo" class="home-direct">' +
    '<section class="home-opening" id="inicio" aria-labelledby="home-title">' +
    '<picture class="home-opening__photo" aria-hidden="true"><source media="(max-width: 44rem)" srcset="' +
    landscapeMobile +
    '"/><img src="' +
    landscapeWide +
    '" alt="" width="1536" height="1024" fetchpriority="high"/></picture>' +
    Container(
      '<div class="home-opening__copy"><p class="eyebrow">Pantanal Acessível</p>' +
        '<h1 id="home-title" tabindex="-1">A água muda. A vida segue.</h1>' +
        "<p>Descubra a cheia, a vazante e quem vive no Pantanal.</p>" +
        '<a class="home-opening__action" href="#experiencias">Escolher por idade ' +
        icon("arrow") +
        "</a></div>",
      "home-opening__inner",
    ) +
    '<span class="home-opening__caption">Uma paisagem feita de água, terra e tempo.</span></section>' +
    '<section class="home-age-section" id="experiencias" tabindex="-1" aria-labelledby="home-age-title">' +
    Container(
      '<header class="home-age-section__heading"><p class="eyebrow">Comece por aqui</p>' +
        '<h2 id="home-age-title">Escolha por idade</h2></header><div class="home-age-section__paths">' +
        choices +
        "</div>",
      "home-age-section__inner",
    ) +
    "</section>" +
    '<section class="home-water-note" id="aprendizado" aria-labelledby="home-water-title">' +
    Container(
      '<div class="home-water-note__image"><img src="' +
        riverPhoto +
        '" alt="" loading="lazy" width="1280" height="850"/></div>' +
        '<div class="home-water-note__copy"><p class="eyebrow">Cheia · vazante</p>' +
        '<h2 id="home-water-title">A paisagem muda com a água.</h2>' +
        "<p>Na cheia, a água se espalha pela planície. Na vazante, recua.</p>" +
        '<ol class="home-water-note__cycle" aria-label="Dois momentos do pulso das águas"><li>Cheia</li><li>Vazante</li></ol>' +
        '<a href="#/jogos">Brincar com as águas ' +
        icon("arrow") +
        "</a></div>",
      "home-water-note__inner",
    ) +
    "</section></main>" +
    Footer({ variant: "home" }) +
    "</div>";
}
