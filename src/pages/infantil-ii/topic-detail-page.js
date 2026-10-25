import { ContentSourceNote } from "../../components/content/content-source-note.js";
import { Footer } from "../../components/layout/footer.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { pantanalTopics } from "../../data/pantanal-topics.js";
import { icon } from "../../components/common/icon.js";
import { progressService } from "../../services/progress/progress-service.js";
import { escapeHTML } from "../../utils/html.js";

export function TopicDetailPage({ topic } = {}) {
  if (!topic) return "";
  const index = pantanalTopics.findIndex((item) => item.id === topic.id);
  const previous = pantanalTopics[index - 1];
  const next = pantanalTopics[index + 1];
  const topicUrl = (item) => `#/infantil-ii/tema/${item.id}`;

  return `${SkipLink()}${Header({ current: "explorar" })}<main id="conteudo" class="topic-detail-page topic-detail-page--${topic.id}">
    ${Container(
      `<nav class="topic-detail-page__breadcrumbs" aria-label="Você está aqui"><a href="#/infantil-ii">Infantil II</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHTML(topic.label)}</span></nav>
      <article class="topic-detail-page__entry">
        <header class="topic-detail-page__heading">
          <span class="topic-detail-page__symbol" aria-hidden="true">${icon(topic.icon)}</span>
          <p class="eyebrow">Parada ${String(index + 1).padStart(2, "0")} · Caderno de expedição</p>
          <h1 tabindex="-1">${escapeHTML(topic.title)}</h1>
          <p>${escapeHTML(topic.hint)}</p>
        </header>
        <div class="topic-detail-page__body">
          <section aria-labelledby="topic-note-title">
            <p class="eyebrow">Nota de campo</p>
            <h2 id="topic-note-title">O que os registros contam</h2>
            <p>${escapeHTML(topic.summary)}</p>
            ${ContentSourceNote({ sourceIds: topic.sourceIds, note: "Esta nota resume informações atribuídas aos materiais do projeto." })}
          </section>
          <aside class="topic-detail-page__question" aria-labelledby="topic-question-title">
            <p class="eyebrow">Pare e observe</p>
            <h2 id="topic-question-title">Uma pergunta para levar com você</h2>
            <p>${escapeHTML(topic.prompt)}</p>
          </aside>
        </div>
      </article>
      <nav class="topic-detail-page__next" aria-label="Navegar pelas paradas">
        ${previous ? `<a href="${topicUrl(previous)}">${icon("arrow")} ${escapeHTML(previous.label)}</a>` : `<a href="#/infantil-ii">${icon("arrow")} Voltar à trilha</a>`}
        ${next ? `<a href="${topicUrl(next)}">Próxima parada: ${escapeHTML(next.label)} ${icon("arrow")}</a>` : `<a href="#/jogos/observacao?origem=infantil-ii">Ir aos Detetives do Pantanal ${icon("arrow")}</a>`}
      </nav>`,
      "topic-detail-page__container",
    )}
  </main>${Footer()}`;
}

export function mountTopicDetailPage(topic, progress = progressService) {
  if (topic) progress.visitTopic(topic.id);
  return () => {};
}
