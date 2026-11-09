import { accessibilityPreferences } from "../../services/accessibility/accessibility-preferences.js";
import { heading, layout } from "../../expedition/layout.js";

export function AccessibilityPage({
  preferences = accessibilityPreferences,
} = {}) {
  const value = preferences.getPreferences();
  return layout({
    active: "acessibilidade",
    content: `<div class="wrap page-top flow reading-page">
      ${heading("Preferências de leitura", "Acessibilidade", "Os ajustes ficam salvos neste dispositivo.")}
      <form class="accessibility-settings" data-accessibility-settings>
        <fieldset class="accessibility-settings__row">
          <legend>Contraste</legend>
          <div><p>Realce textos, limites e elementos interativos.</p><label><input type="checkbox" name="contrast" value="high" ${value.contrast === "high" ? "checked" : ""} /> Alto contraste</label></div>
        </fieldset>
        <fieldset class="accessibility-settings__row">
          <legend>Tamanho do texto</legend>
          <div><p>Aumente o texto da interface sem ampliar a página inteira.</p><label><input type="checkbox" name="textScale" value="large" ${value.textScale === "large" ? "checked" : ""} /> Texto maior</label></div>
        </fieldset>
        <fieldset class="accessibility-settings__row">
          <legend>Movimento</legend>
          <div><p>Reduza transições e animações decorativas.</p><label><input type="checkbox" name="reduceMotion" ${value.reduceMotion ? "checked" : ""} /> Reduzir movimento</label></div>
        </fieldset>
        <button class="action action--outline" type="reset" data-accessibility-reset>Restaurar padrão</button>
        <p class="accessibility-settings__status" role="status" aria-live="polite" data-accessibility-status></p>
      </form></div>`,
  });
}

export function mountAccessibilityPage(
  root,
  preferences = accessibilityPreferences,
) {
  const form = root.querySelector("[data-accessibility-settings]");
  const status = root.querySelector("[data-accessibility-status]");
  if (!form) return () => {};

  function onChange(event) {
    const input = event.target;
    if (input?.tagName !== "INPUT") return;
    const value =
      input.name === "contrast"
        ? input.checked
          ? "high"
          : "normal"
        : input.name === "textScale"
          ? input.checked
            ? "large"
            : "normal"
          : input.checked;
    preferences.setPreference(input.name, value);
    if (status)
      status.textContent = "Preferência atualizada neste dispositivo.";
  }

  function onReset(event) {
    event.preventDefault();
    preferences.reset();
    for (const input of form.querySelectorAll("input")) input.checked = false;
    if (status) status.textContent = "Preferências restauradas.";
  }

  form.addEventListener("change", onChange);
  form.addEventListener("reset", onReset);
  return () => {
    form.removeEventListener("change", onChange);
    form.removeEventListener("reset", onReset);
  };
}
