import { icon } from "./icon.js";

export function Dialog({ id, title, content }) {
  return `<dialog class="dialog" id="${id}" aria-labelledby="${id}-title">
    <div class="dialog__inner">
      <form method="dialog"><button class="icon-button dialog__close" aria-label="Fechar">${icon("close")}</button></form>
      <p class="eyebrow">Prévia de componente</p>
      <h2 id="${id}-title">${title}</h2>
      <div class="dialog__content">${content}</div>
    </div>
  </dialog>`;
}

export function mountDialog(root, id) {
  const dialog = root.querySelector(`#${id}`);
  const trigger = root.querySelector(`[data-dialog-open="${id}"]`);
  if (!dialog || !trigger) return;
  trigger.addEventListener("click", () => dialog.showModal());
}
