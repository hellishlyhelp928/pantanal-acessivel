import { getAchievement } from "../../data/achievements.js";
import { progressService } from "../../services/progress/progress-service.js";
import { icon } from "./icon.js";

export function AchievementCelebration() {
  return `<aside class="achievement-celebration" data-achievement-celebration role="status" aria-live="polite" aria-atomic="true" hidden></aside>`;
}

export function mountAchievementCelebration(root, service = progressService) {
  const toast = root.querySelector("[data-achievement-celebration]");
  if (!toast) return () => {};
  let timeoutId;

  const unsubscribe = service.subscribe(({ newAchievements }) => {
    if (!newAchievements.length) return;
    const awards = newAchievements.map(getAchievement).filter(Boolean);
    const primary = awards[0];
    if (!primary) return;
    const titles = awards.map(({ title }) => title).join(" · ");
    globalThis.clearTimeout(timeoutId);
    toast.innerHTML = `<span class="achievement-celebration__seals" aria-hidden="true">${awards.map((award) => `<span class="achievement-celebration__seal">${icon(award.icon)}</span>`).join("")}</span>
      <div class="achievement-celebration__copy"><p class="eyebrow">${awards.length > 1 ? "Novos selos" : "Nova descoberta"}</p><strong>${titles}</strong><span>${awards.length === 1 ? primary.description : "Dois passos da jornada foram celebrados."}</span></div>
      <button class="achievement-celebration__dismiss" type="button" data-dismiss-celebration aria-label="Fechar aviso">${icon("close")}</button>`;
    toast.hidden = false;
    timeoutId = globalThis.setTimeout(() => {
      toast.hidden = true;
    }, 8000);
  });

  function dismiss(event) {
    if (!event.target.closest("[data-dismiss-celebration]")) return;
    globalThis.clearTimeout(timeoutId);
    toast.hidden = true;
  }

  root.addEventListener("click", dismiss);
  return () => {
    unsubscribe();
    globalThis.clearTimeout(timeoutId);
    root.removeEventListener("click", dismiss);
  };
}
