export function Card({ className = "", content, labelledBy = "" }) {
  const labelAttribute = labelledBy ? `aria-labelledby="${labelledBy}"` : "";
  return `<article class="card ${className}" ${labelAttribute}>${content}</article>`;
}
