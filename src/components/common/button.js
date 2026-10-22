const variants = new Set(["primary", "secondary", "quiet"]);

export function Button({
  label,
  variant = "primary",
  icon = "",
  disabled = false,
  className = "",
  dataDialogOpen = "",
}) {
  const safeVariant = variants.has(variant) ? variant : "primary";
  const disabledAttribute = disabled ? "disabled" : "";
  const dialogAttribute = dataDialogOpen
    ? `data-dialog-open="${dataDialogOpen}"`
    : "";
  return `<button class="button button--${safeVariant} ${className}" type="button" ${disabledAttribute} ${dialogAttribute}>${label}${icon}</button>`;
}

export function IconButton({
  label,
  icon,
  pressed = null,
  disabled = false,
  className = "",
}) {
  const pressedAttribute = pressed === null ? "" : `aria-pressed="${pressed}"`;
  const disabledAttribute = disabled ? "disabled" : "";
  return `<button class="icon-button ${className}" type="button" aria-label="${label}" ${pressedAttribute} ${disabledAttribute}>${icon}</button>`;
}
