import water from "../../assets/symbols/agua.webp";
import plants from "../../assets/symbols/vegetacao.webp";
import journey from "../../assets/symbols/jornada.webp";
import fauna from "../../assets/symbols/fauna.webp";
import care from "../../assets/symbols/cuidar.webp";
import observe from "../../assets/symbols/observar.webp";
import discover from "../../assets/symbols/descobrir.webp";
import puzzle from "../../assets/symbols/quebra-cabeca.webp";
import protect from "../../assets/symbols/proteger.webp";
import pairs from "../../assets/symbols/pares.webp";
import trail from "../../assets/symbols/trilha.webp";

const art = {
  water,
  plants,
  journey,
  fauna,
  care,
  observe,
  discover,
  puzzle,
  protect,
  pairs,
  trail,
};
const semanticNames = {
  agua: "water",
  vegetacao: "plants",
  preservar: "protect",
  observar: "observe",
  descobrir: "discover",
  brincar: "puzzle",
  cuidar: "care",
  pares: "pairs",
  trilha: "trail",
};

export function SymbolArt(name, className = "") {
  const id = semanticNames[name] ?? name;
  const src = art[id];
  if (!src) throw new RangeError(`Unknown Pantanal symbol: ${name}`);
  return `<img class="symbol-art ${className}" src="${src}" alt="" aria-hidden="true" loading="lazy" />`;
}
