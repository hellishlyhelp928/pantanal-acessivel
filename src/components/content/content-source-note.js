import { contentSources } from "../../data/content-sources.js";

export function ContentSourceNote({
  sourceIds,
  note = "Os detalhes biológicos ainda precisam de curadoria especializada.",
}) {
  const references = sourceIds.map((id) => contentSources[id]).filter(Boolean);
  if (!references.length) return "";

  const sourceList = references
    .map(
      (source) =>
        `<li><strong>${source.title}</strong><span>${source.sections.join(" · ")}</span></li>`,
    )
    .join("");

  return `<details class="content-source-note">
    <summary>Ver origem deste conteúdo</summary>
    <ul>${sourceList}</ul>
    <p>${note}</p>
  </details>`;
}
