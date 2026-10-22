export function Section({
  id,
  eyebrow,
  title,
  description = "",
  content,
  className = "",
}) {
  const descriptionMarkup = description
    ? `<p class="section__description">${description}</p>`
    : "";
  return `<section class="section ${className}" id="${id}" tabindex="-1" aria-labelledby="${id}-title">
    <div class="container">
      <header class="section__heading">
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
        <h2 id="${id}-title">${title}</h2>
        ${descriptionMarkup}
      </header>
      ${content}
    </div>
  </section>`;
}
