const iconPaths = {
  marsh:
    '<path d="M4 19c3-2 5-2 8 0s5 2 8 0M4 15c3-2 5-2 8 0s5 2 8 0M8 11V5m0 3 3-2m-3 4L5 8"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  match:
    '<rect x="3.5" y="4.5" width="7" height="7" rx="2"/><rect x="13.5" y="12.5" width="7" height="7" rx="2"/><path d="M15 6h2m-9 12h2"/>',
  leaf: '<path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 8-8 8-16ZM5 20c3-5 6-7 11-10"/>',
  sound:
    '<path d="M4 10v4h4l5 4V6l-5 4H4Zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  soundOff: '<path d="M4 10v4h4l5 4V6l-5 4H4Zm12 1 5 5m0-5-5 5"/>',
  water:
    '<path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z"/><path d="M9 16a3 3 0 0 0 3 3"/>',
  paw: '<path d="M8 11c-1.7 0-3 2-3 4.2 0 1.5.8 2.5 2 2.5 1 0 2-.8 3.4-.8s2.4.8 3.4.8c1.2 0 2-1 2-2.5 0-2.2-1.3-4.2-3-4.2-.8 0-1.5.5-2.4.5S8.8 11 8 11Z"/><ellipse cx="5.5" cy="7" rx="1.5" ry="2"/><ellipse cx="10" cy="5.5" rx="1.5" ry="2"/><ellipse cx="14.5" cy="5.5" rx="1.5" ry="2"/><ellipse cx="18.5" cy="7" rx="1.5" ry="2"/>',
  spark:
    '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};

export function icon(name, className = "") {
  const path = iconPaths[name];
  if (!path) throw new RangeError(`Unknown icon: ${name}`);
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}
