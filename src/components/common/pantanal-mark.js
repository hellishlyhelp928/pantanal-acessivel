// Original decorative field sketches. Text labels carry the meaning.
const water = `<path d="M8 66c21-25 50 13 68-12s30-14 42-20M8 80c26-25 49 9 72-10s26-12 38-16"/><path d="m17 55-2-29m2 17 10-10m-12 4L7 28m97-1 2-15m-1 7 10-6"/>`;
const plants = `<path d="M61 83V29m0 28C28 59 23 36 27 25c23 0 36 13 34 32Zm1-13c-2-24 18-34 36-30 0 20-13 32-36 30ZM17 86c25-11 61 9 94-6"/><path d="m37 36 24 21m1-13 23-20"/>`;
const fauna = `<path d="M18 66c0-17 12-30 29-30h26c17 0 24 12 28 19l11 4v15H88l-6 8H41l-6-8H18Zm22-29-2-9 12 4M8 91c31-9 63 8 108-3"/><circle cx="99" cy="60" r="2" fill="currentColor" stroke="none"/>`;
const care = `<path d="M14 70 36 58l27 9 25-20c8-5 15 3 9 10L74 81c-7 7-15 9-27 7L14 83M61 58V25m0 20C38 43 35 28 38 18c18 1 25 12 23 27Zm1-11c0-18 11-24 26-21-1 13-9 22-26 21Z"/>`;
export function PantanalMark(kind) {
  const drawing =
    { water, vegetation: plants, fauna, preservation: care }[kind] ?? water;
  return `<svg class="pantanal-mark" viewBox="0 0 128 104" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 96c31-5 72 5 118-2" opacity=".35"/>${drawing}</svg>`;
}
