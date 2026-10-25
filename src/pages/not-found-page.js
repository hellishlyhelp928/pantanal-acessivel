import { Footer } from "../components/layout/footer.js";
import { Header } from "../components/layout/header.js";
import { SkipLink } from "../components/common/skip-link.js";
import { Container } from "../components/layout/container.js";
import { icon } from "../components/common/icon.js";

export function NotFoundPage() {
  return `${SkipLink()}${Header()}<main id="conteudo" class="not-found-page">
    ${Container(
      `<p class="eyebrow">Caminho não encontrado</p>
      <h1 tabindex="-1">Vamos voltar para a trilha?</h1>
      <p>Esse caminho não está disponível. Você pode escolher uma experiência ou voltar ao início.</p>
      <div class="not-found-page__actions"><a class="button button--primary" href="#/inicio">Voltar ao início ${icon("arrow")}</a><a href="#/explorar">Escolher uma experiência</a></div>`,
      "not-found-page__inner",
    )}
  </main>${Footer()}`;
}
