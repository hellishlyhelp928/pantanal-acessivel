const iconPaths = {
  marsh:
    '<path d="M4 19c3-2 5-2 8 0s5 2 8 0M4 15c3-2 5-2 8 0s5 2 8 0M8 11V5m0 3 3-2m-3 4L5 8"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  leaf: '<path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 8-8 8-16ZM5 20c3-5 6-7 11-10"/>',
  sound:
    '<path d="M4 10v4h4l5 4V6l-5 4H4Zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  soundOff: '<path d="M4 10v4h4l5 4V6l-5 4H4Zm12 1 5 5m0-5-5 5"/>',
  spark:
    '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

export function icon(name, className = "") {
  const path = iconPaths[name];
  if (!path) throw new RangeError(`Unknown icon: ${name}`);
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}
