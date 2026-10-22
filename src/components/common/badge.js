const tones = new Set(["green", "blue", "sun", "clay"]);

export function Badge(label, tone = "green") {
  const safeTone = tones.has(tone) ? tone : "green";
  return `<span class="badge badge--${safeTone}">${label}</span>`;
}
