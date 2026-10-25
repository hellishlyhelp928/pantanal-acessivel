import { Footer } from "../../components/layout/footer.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { icon } from "../../components/common/icon.js";

export function EducadoresPage() {
  return `${SkipLink()}${Header({ current: "educadores" })}<main id="conteudo" class="educators-page">
    ${Container(
      `<header class="educators-page__hero">
        <div class="educators-page__hero-copy">
          <p class="eyebrow">Caderno de apoio para quem ensina</p>
          <h1 tabindex="-1">Leve o Pantanal para a conversa.</h1>
          <p>Comece com observações do território e convide a turma a perguntar, comparar e imaginar formas de cuidado.</p>
        </div>
        <div class="educators-page__hero-mark" aria-hidden="true">${icon("marsh")}</div>
      </header>
      <section class="educators-page__field-note" aria-labelledby="educators-field-title">
        <div class="educators-page__section-heading">
          <p class="eyebrow">Ponto de partida</p>
          <h2 id="educators-field-title">Uma paisagem observada em Poconé</h2>
        </div>
        <p>O relatório de visita à Transpantaneira registra baías rasas e sazonais, trechos abertos e vegetação mais fechada, além de animais observados junto a pontos de água. O próprio relato compara a paisagem vista durante a estiagem com períodos de cheia.</p>
        <p class="educators-page__source">Síntese baseada no relatório escolar de Geografia sobre Poconé e a Transpantaneira.</p>
      </section>
      <section class="educators-page__activity" aria-labelledby="educators-activity-title">
        <div class="educators-page__activity-heading">
          <p class="eyebrow">Roteiro de conversa</p>
          <h2 id="educators-activity-title">Olhar, perguntar, relacionar</h2>
          <p>Use as perguntas como convite à observação. Não há resposta única neste roteiro.</p>
        </div>
        <ol class="educators-page__prompts">
          <li><span>01</span><p>Que diferenças você nota entre uma área aberta e um trecho com vegetação mais fechada?</p></li>
          <li><span>02</span><p>Que animais foram registrados perto de pontos de água no relato da visita?</p></li>
          <li><span>03</span><p>Como a paisagem pode mudar entre a estiagem e a cheia?</p></li>
          <li><span>04</span><p>Que perguntas ainda precisamos pesquisar para conhecer melhor esse lugar?</p></li>
        </ol>
        <button class="button button--primary educators-page__print" type="button" data-print-guide>Imprimir este roteiro ${icon("arrow")}</button>
      </section>
      <nav class="educators-page__next" aria-label="Explorar materiais do site">
        <a href="#/infantil-ii">Abrir a jornada das crianças ${icon("arrow")}</a>
        <a href="#/fauna">Consultar registros de fauna ${icon("arrow")}</a>
        <a href="#/jogos">Ver jogos educativos ${icon("arrow")}</a>
      </nav>`,
      "educators-page__container",
    )}
  </main>${Footer()}`;
}

export function mountEducadoresPage(root) {
  const printButton = root.querySelector("[data-print-guide]");
  const onPrint = () => window.print();
  printButton?.addEventListener("click", onPrint);
  return () => printButton?.removeEventListener("click", onPrint);
}
