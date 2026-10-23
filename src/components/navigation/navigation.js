const links = [
  { key: "inicio", label: "Início", href: "#/inicio" },
  { key: "explorar", label: "Explorar", href: "#/explorar" },
  { key: "educadores", label: "Educadores", href: "#/educadores" },
  { key: "sobre", label: "Sobre", href: "#/sobre" },
];

const homeLinks = [
  { key: "inicio", label: "Início", href: "#/inicio" },
  { key: "explorar", label: "Explorar", href: "#/explorar" },
  { key: "jornada", label: "Jornada", href: "#/jornada" },
  { key: "fauna", label: "Fauna", href: "#/fauna" },
  {
    key: "jogos",
    label: "Jogos",
    href: "#/jogos/pares?origem=infantil-i",
  },
  { key: "educadores", label: "Educadores", href: "#/educadores" },
];

export function Navigation({ current = "", variant = "" } = {}) {
  const items = (variant === "home" ? homeLinks : links)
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

  return `<nav class="navigation${variant === "home" ? " navigation--home" : ""}" aria-label="Navegação principal">
    <ul>${items}</ul>
  </nav>`;
}
