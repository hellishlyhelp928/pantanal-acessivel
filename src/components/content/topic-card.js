import { icon } from "../common/icon.js";

export function TopicCard({ topic }) {
  return `<li class="topic-card-list__item">
    <article class="topic-card topic-card--${topic.id}">
      <div class="topic-card__mark" aria-hidden="true">${icon(topic.icon)}</div>
      <div class="topic-card__copy"><h3>${topic.title}</h3><p>${topic.summary}</p></div>
    </article>
  </li>`;
}
