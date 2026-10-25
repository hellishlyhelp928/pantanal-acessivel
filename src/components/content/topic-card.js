import { icon } from "../common/icon.js";
import { escapeHTML } from "../../utils/html.js";

export function TopicCard({ topic }) {
  return `<li class="topic-card-list__item">
    <article class="topic-card topic-card--${topic.id}">
      <div class="topic-card__mark" aria-hidden="true">${icon(topic.icon)}</div>
      <div class="topic-card__copy"><h3>${escapeHTML(topic.title)}</h3><p>${escapeHTML(topic.summary)}</p></div>
    </article>
  </li>`;
}
