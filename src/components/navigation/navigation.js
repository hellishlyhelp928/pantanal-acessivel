const links = [
  { key: "inicio", label: "Início", href: "#/inicio" },
  { key: "explorar", label: "Explorar", href: "#/explorar" },
  { key: "educadores", label: "Educadores", href: "#/educadores" },
  { key: "sobre", label: "Sobre", href: "#/sobre" },
];

export function Navigation({ current = "" } = {}) {
  const items = links
    .map(({ key, label, href }) => {
      const currentState =
        current === key
          ? ["explorar", "sobre"].includes(key)
            ? "location"
            : "page"
          : "";
      const currentAttribute = currentState
        ? ` aria-current="${currentState}"`
        : "";
      return `<li><a href="${href}"${currentAttribute}>${label}</a></li>`;
    })
    .join("");

  return `<nav class="navigation" aria-label="Navegação principal">
    <ul>${items}</ul>
  </nav>`;
}
