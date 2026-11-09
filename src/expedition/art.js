const drawings = {
  compass:
    '<circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="2"/><path d="m32 15-4 13-13 5 5-14z" fill="currentColor"/><circle cx="24" cy="24" r="2" fill="var(--paper)"/>',
  water:
    '<path d="M4 19q5-6 10 0t10 0 10 0 10 0M4 27q5-6 10 0t10 0 10 0 10 0M4 35q5-6 10 0t10 0 10 0 10 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  leaf: '<path d="M9 39c1-21 11-29 30-30 2 19-7 31-26 28m-5 5L30 20m-13 12-1-9m8 2 10 1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  paw: '<path d="M12 35c0-4 7-13 12-13s12 9 12 13-3 6-7 4l-5-2-5 2c-4 2-7 0-7-4Z" fill="currentColor"/><ellipse cx="10" cy="20" rx="4" ry="6" transform="rotate(-25 10 20)" fill="currentColor"/><ellipse cx="19" cy="12" rx="4" ry="6" fill="currentColor"/><ellipse cx="29" cy="12" rx="4" ry="6" fill="currentColor"/><ellipse cx="38" cy="20" rx="4" ry="6" transform="rotate(25 38 20)" fill="currentColor"/>',
  bridge:
    '<path d="M5 34h38M7 28l8-13h18l8 13M5 26h38M13 27v11m11-11v11m11-11v11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  book: '<path d="M7 9h25a6 6 0 0 1 6 6v25H12a5 5 0 0 1-5-5zm0 25a5 5 0 0 1 5-5h26M16 17h13m-13 6h9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  access:
    '<circle cx="24" cy="8" r="4" fill="currentColor"/><path d="M7 16q17 6 34 0M24 20v10m0-2-9 13m9-13 9 13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  arrow:
    '<path d="M9 24h30m-12-12 12 12-12 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  sun: '<circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 5v5m0 28v5M5 24h5m28 0h5M10 10l4 4m20 20 4 4m0-28-4 4M14 34l-4 4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  check:
    '<path d="m9 24 10 10 20-21" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  capybara:
    '<path d="M7 33c-2-9 3-16 14-17l9 1 1-5q4-3 6 3l6 4 2 9q-1 6-9 6h-2l-2 6h-5v-6h-9l-2 6h-5l1-7Z" fill="currentColor"/><circle cx="37" cy="22" r="1.5" fill="var(--paper)"/>',
  caiman:
    '<path d="M3 33q9-1 15-8l4-5 3 2 3-5 3 4 3-3 2 4h7q4 2 1 5l-11 3-2 7h-6l2-6-8 1-2 5h-5l2-5q-7 5-11 1Z" fill="currentColor"/><circle cx="35" cy="24" r="1.4" fill="var(--paper)"/>',
  bird: '<path d="M5 28q5-8 15-7l6 2 1-10q1-8 8-7l10 5-10 2-2 13q-3 9-12 8l-2 9h-3l2-10-6-2-4 1z" fill="currentColor"/><circle cx="33" cy="10" r="1.2" fill="var(--paper)"/>',
};

export function art(name, className = "") {
  return `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" class="art ${className}">${drawings[name] ?? drawings.compass}</svg>`;
}
