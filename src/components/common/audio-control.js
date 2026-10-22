import { IconButton } from "./button.js";
import { icon } from "./icon.js";

export function AudioControl() {
  return `<div class="audio-control" data-audio-control>
    <div class="audio-control__copy">
      <strong>Som das atividades</strong>
      <span>Nenhum áudio toca nesta demonstração.</span>
    </div>
    <span data-audio-state class="audio-control__state"></span>
    ${IconButton({ label: "Preferência de som", icon: icon("soundOff"), pressed: true, className: "audio-control__button" })}
  </div>`;
}

export function mountAudioControl(root, service) {
  const control = root.querySelector("[data-audio-control]");
  const button = control?.querySelector("button");
  const state = control?.querySelector("[data-audio-state]");
  if (!button || !state) return;

  function render() {
    const muted = service.isMuted();
    button.setAttribute("aria-pressed", String(!muted));
    button.innerHTML = icon(muted ? "soundOff" : "sound");
    state.textContent = muted ? "Desligado" : "Ligado";
  }

  button.addEventListener("click", () => {
    service.setMuted(!service.isMuted());
    render();
  });
  render();
}
