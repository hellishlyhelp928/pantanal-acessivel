import { Footer } from "../../components/layout/footer.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { icon } from "../../components/common/icon.js";
import { SymbolArt } from "../../components/common/symbol-art.js";

export function GamesHubPage() {
  return `${SkipLink()}${Header({ current: "jogos" })}<main id="conteudo" class="games-hub">
    ${Container(
      `<header class="games-hub__heading">
        <p class="eyebrow">Brincar para descobrir</p>
        <h1 tabindex="-1">Jogos do Pantanal</h1>
        <p>Escolha uma atividade para observar, associar e explorar no seu ritmo.</p>
      </header>
      <section class="games-hub__list" aria-label="Jogos disponíveis">
        <article class="games-hub__game games-hub__game--visual">
          <div class="games-hub__art" aria-hidden="true">${SymbolArt("pairs")}</div>
          <div class="games-hub__copy"><p class="eyebrow">Infantil I · 2–5 anos</p><h2>Encontre os pares</h2><p>Vire as cartas e encontre desenhos iguais de temas do Pantanal. Sem cronômetro e sem leitura necessária para jogar.</p><a class="button button--primary" href="#/jogos/pares?origem=infantil-i">Jogar agora ${icon("arrow")}</a></div>
        </article>
        <article class="games-hub__game games-hub__game--field">
          <div class="games-hub__art" aria-hidden="true">${SymbolArt("observe")}</div>
          <div class="games-hub__copy"><p class="eyebrow">Infantil II · 6–10 anos</p><h2>Detetives do Pantanal</h2><p>Leia notas curtas de observação e relacione cada uma a um tema apresentado nos materiais do projeto.</p><a class="button button--primary" href="#/jogos/observacao?origem=infantil-ii">Começar desafio ${icon("arrow")}</a></div>
        </article>
      </section>
      <p class="games-hub__note">As atividades não usam ranking nem coletam dados pessoais. O progresso fica neste dispositivo.</p>`,
      "games-hub__container",
    )}
  </main>${Footer()}`;
}
