import waterSticker from "../assets/symbols/agua.webp";
import discoverySticker from "../assets/symbols/descobrir.webp";
import faunaSticker from "../assets/symbols/fauna.webp";
import bookSticker from "../assets/symbols/jornada.webp";
import binocularSticker from "../assets/symbols/observar.webp";
import protectionSticker from "../assets/symbols/proteger.webp";
import trailSticker from "../assets/symbols/trilha.webp";
import vegetationSticker from "../assets/symbols/vegetacao.webp";

const stickers = {
  compass: trailSticker,
  water: waterSticker,
  leaf: vegetationSticker,
  paw: faunaSticker,
  bridge: trailSticker,
  book: bookSticker,
  bird: binocularSticker,
  capybara: faunaSticker,
  caiman: protectionSticker,
  match: discoverySticker,
};

const drawings = {
  mark: '<circle cx="24" cy="24" r="23" fill="#21614b"/><circle cx="34" cy="13" r="6" fill="#f4c34f"/><path d="M9 34q7-6 15-5 6-1 13 5v5H9z" fill="#57a99b"/><path d="M20 38q-4-6-1-16 2-6 8-8l5 3-5 3q1 5-2 9v9z" fill="#fff4dd" stroke="#163b32" stroke-width="1.8" stroke-linejoin="round"/><path d="m26 16 15-3-12 8" fill="#d45b38" stroke="#163b32" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 37v7m7-8 1 8" fill="none" stroke="#d45b38" stroke-width="2" stroke-linecap="round"/><circle cx="28" cy="15" r="1.3" fill="#163b32"/>',
  compass: '<circle cx="24" cy="24" r="21" fill="#f2c761" stroke="#18352b" stroke-width="2.5"/><circle cx="24" cy="24" r="15.5" fill="#fff2d2" stroke="#18352b" stroke-width="1.5"/><path d="m30 14-3.5 11.5L18 34l3.5-11.5z" fill="#cf603d" stroke="#18352b" stroke-width="1.5" stroke-linejoin="round"/><path d="m18 34 8.5-8.5L24 23z" fill="#347f78"/><circle cx="24" cy="24" r="2.5" fill="#18352b"/><path d="M24 4v4m0 32v4M4 24h4m32 0h4" stroke="#18352b" stroke-width="2" stroke-linecap="round"/>',
  water: '<path d="M5 16q7-6 14 0t14 0q5-4 10-1v19q-7 6-14 0t-14 0q-5 4-10 1Z" fill="#4b9990" stroke="#18352b" stroke-width="2.3" stroke-linejoin="round"/><path d="M7 21q6-4 12 0t12 0q5-3 9-1M7 30q6-4 12 0t12 0q5-3 9-1" fill="none" stroke="#fff2d2" stroke-width="2.2" stroke-linecap="round"/><path d="M28 12q5-6 11-4-2 6-9 7m-1-3 7-3" fill="#edb94f" stroke="#18352b" stroke-width="1.5" stroke-linejoin="round"/>',
  leaf: '<path d="M7 36Q8 11 37 8q3 27-20 31-6 1-10-3Z" fill="#6f9153" stroke="#18352b" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 40Q19 27 34 14M17 31l-1-9m8 2 7-1" fill="none" stroke="#fff2d2" stroke-width="2.2" stroke-linecap="round"/><path d="M7 36Q5 29 9 23q5 4 4 10" fill="#c7d683" stroke="#18352b" stroke-width="1.5"/>',
  paw: '<ellipse cx="13" cy="14" rx="5" ry="6.5" transform="rotate(-25 13 14)" fill="#d9793f" stroke="#18352b" stroke-width="1.8"/><ellipse cx="24" cy="10" rx="4.8" ry="6.4" fill="#edbd50" stroke="#18352b" stroke-width="1.8"/><ellipse cx="35" cy="14" rx="5" ry="6.5" transform="rotate(25 35 14)" fill="#d9793f" stroke="#18352b" stroke-width="1.8"/><path d="M9 31q2-9 12-11 3-1 6 0 10 2 12 11 1 7-5 8-4 0-10-3-6 3-10 3-6-1-5-8Z" fill="#edbd50" stroke="#18352b" stroke-width="2"/><path d="M17 28q3-4 6 0t-3 4q-4 0-3-4Zm11 0q3-4 6 0t-3 4q-4 0-3-4Z" fill="none" stroke="#a44c31" stroke-width="1.5"/>',
  bridge: '<path d="M5 31h38v7H5z" fill="#c67142" stroke="#18352b" stroke-width="2"/><path d="M9 29q1-14 15-14t15 14" fill="none" stroke="#8a4a30" stroke-width="4"/><path d="M12 22v9m8-15v15m8-15v15m8-9v9M6 40q6-3 12 0t12 0q6-3 12 0" fill="none" stroke="#18352b" stroke-width="2.2" stroke-linecap="round"/><path d="M4 42q5-3 10 0t10 0 10 0 10 0" fill="none" stroke="#4b9990" stroke-width="2" stroke-linecap="round"/>',
  book: '<path d="M7 10q10-4 17 3 7-7 17-3v27q-10-3-17 4-7-7-17-4Z" fill="#fff2d2" stroke="#18352b" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 13v28" stroke="#c85f3c" stroke-width="2.2"/><path d="M11 17q6-2 10 1m-10 5q6-2 10 1m6-6q5-3 10-1m-10 6q5-3 10-1" fill="none" stroke="#4b9990" stroke-width="2" stroke-linecap="round"/><path d="m31 31 3-4 2 4 4 1-4 2-1 4-2-4-4-1z" fill="#edbd50"/>',
  access: '<circle cx="27" cy="9" r="4" fill="#cf603d" stroke="#18352b" stroke-width="1.6"/><path d="m24 16-3 11q-1 4 3 5h8m-8-8 10 1 2 8m-11-5-7 10m11-9 7 9" fill="none" stroke="#18352b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="34" r="11" fill="none" stroke="#4b9990" stroke-width="2.5"/>',
  arrow: '<circle cx="24" cy="24" r="21" fill="#cf603d"/><path d="M10 24h25m-10-10 10 10-10 10" fill="none" stroke="#fff2d2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
  sun: '<circle cx="24" cy="19" r="9" fill="#edbd50" stroke="#18352b" stroke-width="2"/><path d="M24 3v4m0 24v5M8 19H4m40 0h-4M12 7l3 3m18 18 3 3m0-24-3 3M15 28l-3 3" stroke="#cf603d" stroke-width="2.5" stroke-linecap="round"/><path d="M5 30q6-5 12 0t12 0q7-5 14 0v12H5Z" fill="#4b9990" stroke="#18352b" stroke-width="2"/><path d="M8 35q5-3 10 0t10 0 10 0M8 40q5-3 10 0t10 0 10 0" fill="none" stroke="#fff2d2" stroke-width="2" stroke-linecap="round"/>',
  check: '<circle cx="24" cy="24" r="21" fill="#6f9153" stroke="#18352b" stroke-width="2"/><path d="m12 24 8 8 17-18" fill="none" stroke="#fff2d2" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>',
  capybara: '<path d="M5 31q-1-8 8-12 5-3 14-2l4-6q4-2 6 3l5 3 2 9q0 9-10 10H13Q6 36 5 31Z" fill="#b86b42" stroke="#18352b" stroke-width="2" stroke-linejoin="round"/><path d="M7 26q-4-8 0-10 5-1 7 5m21-6q3-5 7-2" fill="#d8915e" stroke="#18352b" stroke-width="2" stroke-linecap="round"/><path d="M12 35v6m7-6v6m11-6v6m7-7v7" stroke="#18352b" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="22" r="1.7" fill="#18352b"/><ellipse cx="40" cy="27" rx="2.4" ry="1.6" fill="#f3d3a5"/><path d="M12 26q6-3 10 1" fill="none" stroke="#d8915e" stroke-width="2" stroke-linecap="round"/>',
  caiman: '<path d="M3 30q8-1 14-7l6-6 4 2 4-4 3 3 4-2 3 4 5 1 1 5-10 4-7 1-3 8h-5l2-8-9 1-3 7h-5l2-7q-5 4-9 2Z" fill="#66834a" stroke="#18352b" stroke-width="2" stroke-linejoin="round"/><path d="m22 18 2-5 3 5m5-1 2-5 3 5" fill="#edbd50" stroke="#18352b" stroke-width="1.5"/><circle cx="36" cy="23" r="1.5" fill="#18352b"/><path d="m42 27-2 2m-4-1-2 2" stroke="#fff2d2" stroke-width="1.5" stroke-linecap="round"/>',
  bird: '<path d="M8 26q5-8 14-7l5 2V13q1-7 7-7l9 4-9 3-1 13q-2 10-13 9l-3 9h-4l2-10-6-2-5 2q0-5 4-8Z" fill="#252f2b" stroke="#18352b" stroke-width="1.5" stroke-linejoin="round"/><path d="m29 19 15 1-14 4m-7-4q-4-5-8-2l5 5m2 11-3 12m8-12 1 12" fill="none" stroke="#cf603d" stroke-width="2.5" stroke-linecap="round"/><path d="M30 16q1-7 7-7l4 2-7 2" fill="#fff2d2"/><circle cx="34" cy="11" r="1" fill="#edbd50"/>',
  spark: '<path d="m24 3 5.2 13.8L43 12l-4.8 14.5L46 32l-15 .1L24 45l-5.2-13.1L5 37l4.8-13.2L3 16l14.4.8Z" fill="#edbd50" stroke="#18352b" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="24" r="4" fill="#cf603d"/>',
  marsh: '<path d="M7 40q6-4 12 0t12 0q5-3 10 0" fill="none" stroke="#4b9990" stroke-width="3" stroke-linecap="round"/><path d="M14 39V18m0 10-7-7m7 12 7-8m12 14V11m0 13 7-8m-7 17-7-8" fill="none" stroke="#6f9153" stroke-width="3" stroke-linecap="round"/><path d="M6 19q8-4 8 1-5 4-8-1Zm17 5q-7-5-9-1 3 6 9 1Zm17-9q-8-3-8 2 5 4 8-2Zm-10 20q5-8 9-5-2 6-9 5Z" fill="#cbd684" stroke="#18352b" stroke-width="1.3"/>',
  match: '<rect x="6" y="10" width="24" height="31" rx="4" transform="rotate(-9 6 10)" fill="#edbd50" stroke="#18352b" stroke-width="2"/><rect x="20" y="7" width="22" height="31" rx="4" transform="rotate(8 20 7)" fill="#fff2d2" stroke="#18352b" stroke-width="2"/><path d="M13 24q5-6 10 0-5 7-10 0Zm14-2 4 4 7-9" fill="none" stroke="#4b7770" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="23" r="1" fill="#cf603d"/>',
  search: '<circle cx="21" cy="21" r="12" fill="#fff2d2" stroke="#18352b" stroke-width="3"/><path d="m30 30 10 10" stroke="#18352b" stroke-width="4" stroke-linecap="round"/><path d="m21 13 2.2 5.2 5.3 2-5.3 2.1-2.2 5.2-2.1-5.2-5.2-2.1 5.2-2Z" fill="#cf603d"/>',
};

export function art(name, className = "") {
  if (stickers[name]) {
    return `<img src="${stickers[name]}" alt="" aria-hidden="true" class="art art--sticker ${className}" loading="lazy">`;
  }
  return `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" class="art ${className}">${drawings[name] ?? drawings.spark}</svg>`;
}
