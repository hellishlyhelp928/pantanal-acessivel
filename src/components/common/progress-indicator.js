export function ProgressIndicator({ label, value, max, sample = false }) {
  const safeMax = Math.max(1, Number(max) || 1);
  const safeValue = Math.min(safeMax, Math.max(0, Number(value) || 0));
  const percent = (safeValue / safeMax) * 100;
  const prefix = sample ? '<span class="progress__sample">AMOSTRA</span>' : "";

  return `<div class="progress" role="group" aria-label="${label}">
    <div class="progress__heading"><span>${label}</span>${prefix}</div>
    <div class="progress__track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${safeMax}" aria-valuenow="${safeValue}">
      <span class="progress__value" style="--progress-value: ${percent}%"></span>
    </div>
  </div>`;
}
