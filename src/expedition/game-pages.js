import { art } from "./art.js";
import birdScene from "../assets/home/pantanal-landscape-wide.webp";
import leafCover from "../assets/symbols/vegetacao.webp";
import { photographs } from "../data/photographs.js";
import { action, heading, layout } from "./layout.js";
import {
  crossingMove,
  crossings,
  crossingStart,
  stages,
} from "./game-rules.js";
import { progressService } from "../services/progress/progress-service.js";

const hideouts = [
  {
    name: "Tuiuiú",
    image: birdScene,
    crop: "bird",
  },
  {
    name: "Capivara",
    image: photographs.capybara.src,
    crop: "capybara",
  },
  {
    name: "Jacaré",
    image: photographs.fauna.src,
    crop: "caiman",
  },
];

const landNames = {
  start: "Partida",
  goal: "Chegada",
  land: "Terra firme",
  bridge: "Ponte",
  water: "Água",
};
const levelNames = ["Baixo", "Médio", "Alto"];

export function gamePage({ game, from }) {
  const back = from || "jogos";
  return layout({
    active: "jogos",
    content: `<div class="wrap page-top game-page">
    <a class="back-link" href="#/${back}">‹ ${from ? "Voltar à trilha" : "Todos os jogos"}</a>
    <div class="game-head theme-${game.color}"><div>${heading(`Jogo ${game.number} · ${game.age}`, game.title, game.description)}</div>${art(game.icon)}</div>
    <section class="play-area" aria-label="${game.title}">
      <div data-game-board></div>
      <p class="game-status" role="status" aria-atomic="true" data-game-status></p>
    </section>
  </div>`,
  });
}

function searchGame(context) {
  const found = new Set();
  return {
    render() {
      return `<div class="game-instructions"><strong>Quem está atrás das folhas?</strong><span>${found.size} de 3 descobertos · Toque nas moitas para espiar.</span></div>
        <div class="discovery-board">
          ${hideouts
            .map(({ name, image, crop }, index) => {
              const visible = found.has(index);
              return `<button type="button" class="hideout hideout--${index + 1}${visible ? " is-found" : ""}" data-play="find" data-value="${index}" aria-label="${visible ? `${name} descoberto` : `Virar a folha ${index + 1} para descobrir um animal`}"${visible ? " disabled" : ""}>
                <span class="hideout__picture"><img class="hideout__animal hideout__animal--${crop}" src="${image}" alt="" aria-hidden="true" loading="lazy"><span class="hideout__leaf" aria-hidden="true"><img src="${leafCover}" alt=""><span>Espia!</span></span></span>
                <span class="hideout__label">${visible ? name : `Folha ${index + 1}`}</span>
                ${visible ? art("check", "hideout__check") : ""}</button>`;
            })
            .join("")}
        </div>`;
    },
    play(command, value) {
      if (command !== "find" || found.has(value)) return;
      found.add(value);
      context.say(
        `Você encontrou: ${hideouts[value].name}! ${found.size} de 3.`,
      );
      if (found.size === hideouts.length)
        context.finish("Você encontrou todos os bichos!");
      else {
        const next = hideouts.findIndex((_, index) => !found.has(index));
        context.draw(`[data-play="find"][data-value="${next}"]`);
      }
    },
  };
}

function crossingGame(context) {
  let level = 0;
  let board = crossings[level];
  let trail = [crossingStart(board)];
  let arrived = false;

  return {
    render() {
      const current = trail.at(-1);
      return `<div class="crossing-layout">
        <div class="game-instructions"><strong>Mapa ${level + 1} de ${crossings.length}</strong><p>Pise em um quadrado vizinho. Use terra firme ou a ponte. Passe longe da água.</p><p><small>Use Tab para escolher um quadrado e Enter para pisar nele. Também é possível mover com as setas quando o tabuleiro estiver em foco.</small></p>
        <button class="action action--outline" data-play="undo" type="button"${trail.length === 1 || arrived ? " disabled" : ""}>Voltar um passo</button>
        ${arrived ? '<button class="action action--primary" data-play="next" type="button">Próximo mapa</button>' : ""}</div>
        <div class="crossing-board" aria-label="Tabuleiro, quatro linhas e quatro colunas">${board
          .flat()
          .map((terrain, index) => {
            const isCurrent = index === current;
            const visited = trail.includes(index);
            const display = isCurrent ? "Você" : landNames[terrain];
            return `<button type="button" class="terrain terrain--${terrain}${visited ? " terrain--visited" : ""}" data-play="step" data-value="${index}" ${isCurrent ? 'aria-current="location"' : ""} aria-label="Linha ${Math.floor(index / 4) + 1}, coluna ${(index % 4) + 1}: ${landNames[terrain]}${isCurrent ? ", você está aqui" : ""}">${art(isCurrent ? "compass" : terrain === "water" ? "water" : terrain === "bridge" ? "bridge" : terrain === "goal" ? "sun" : visited ? "check" : "leaf")}<span>${display}</span></button>`;
          })
          .join("")}</div></div>`;
    },
    play(command, value) {
      if (command === "undo" && trail.length > 1 && !arrived) {
        trail.pop();
        context.say("Você voltou um passo.");
        context.draw(`[data-value="${trail.at(-1)}"]`);
        return;
      }
      if (command === "next" && arrived) {
        board = crossings[++level];
        trail = [crossingStart(board)];
        arrived = false;
        context.say("Segundo mapa. Você está na partida.");
        context.draw(`[data-value="${trail[0]}"]`);
        return;
      }
      if (command !== "step" || arrived || value === trail.at(-1)) return;
      const result = crossingMove(board, trail.at(-1), value);
      if (!result.ok) {
        context.say(
          result.reason === "água"
            ? "Aqui tem água. Procure terra firme ou uma ponte."
            : "Escolha um quadrado ao lado da sua posição.",
        );
        return;
      }
      trail.push(value);
      arrived = result.arrived;
      if (arrived && level === crossings.length - 1)
        context.finish("Você atravessou as duas baías!");
      else {
        context.say(
          arrived
            ? "Você chegou! O próximo mapa já está disponível."
            : `Você avançou. Linha ${Math.floor(value / 4) + 1}, coluna ${(value % 4) + 1}.`,
        );
        context.draw(
          arrived ? '[data-play="next"]' : `[data-value="${value}"]`,
        );
      }
    },
    move(direction) {
      const position = trail.at(-1);
      const [row, col] = [Math.floor(position / 4), position % 4];
      const [dr, dc] = direction;
      if (row + dr < 0 || row + dr > 3 || col + dc < 0 || col + dc > 3) {
        context.say("Você chegou à borda do mapa.");
        return;
      }
      this.play("step", (row + dr) * 4 + col + dc);
    },
  };
}

function waterGame(context) {
  let round = 0;
  let level = 1;
  let confirmed = false;

  return {
    render() {
      const stage = stages[round];
      const waterY = [218, 171, 122][level];
      return `<div class="game-instructions"><strong>${round + 1} de ${stages.length} · ${stage.label}</strong><span>${stage.clue}</span></div>
        <div class="water-model" role="img" aria-label="Modelo da baía. Nível atual: ${levelNames[level]}.">
          <svg viewBox="0 0 720 290" aria-hidden="true"><path fill="#ead49b" d="M0 0h720v290H0z"/><circle cx="565" cy="77" r="45" fill="#dc7d4e"/>
          <path d="M0 106q124-20 220 55 71 49 147 44 94-4 153-56 82-53 200-46v187H0z" fill="#597750"/>
          <path d="M0 127q116-27 215 49 75 54 154 51 91-4 155-56 85-55 196-49v168H0z" fill="#ae7851"/>
          <clipPath id="basin"><path d="M0 127q116-27 215 49 75 54 154 51 91-4 155-56 85-55 196-49v168H0z"/></clipPath>
          <path d="M0 ${waterY}h720v72H0z" fill="#497e82" clip-path="url(#basin)"/>
          <path d="M28 ${waterY + 16}h102m90 14h103m114-17h124m21 13h58" stroke="#d2e5bc" stroke-width="4" stroke-linecap="round" clip-path="url(#basin)"/>
          <path d="M76 127q4-30-10-48m10 48q7-25 22-30m523 33q-1-36 15-49m-15 49q-7-18-19-24" stroke="#344c34" stroke-width="5" stroke-linecap="round" fill="none"/></svg>
        </div>
        <div class="level-controls" role="group" aria-label="Nível da água">${levelNames.map((label, index) => `<button type="button" class="action action--outline" data-play="level" data-value="${index}" aria-pressed="${index === level}"${confirmed ? " disabled" : ""}>${label}</button>`).join("")}</div>
        <div class="water-next">${confirmed ? '<button type="button" class="action action--primary" data-play="next">Próxima paisagem</button>' : '<button type="button" class="action action--primary" data-play="check">Conferir nível</button>'}</div>`;
    },
    play(command, value) {
      if (command === "level" && !confirmed) {
        level = value;
        context.say(`Nível da água: ${levelNames[level].toLowerCase()}.`);
        context.draw(`[data-play="level"][data-value="${value}"]`);
      } else if (command === "check" && !confirmed) {
        const stage = stages[round];
        if (level !== stage.target) {
          context.say(
            `Experimente um nível ${level < stage.target ? "mais alto" : "mais baixo"}.`,
          );
          return;
        }
        if (round === stages.length - 1) {
          context.finish("Você montou a cheia, a seca e a vazante!");
          return;
        }
        confirmed = true;
        context.say(stage.result);
        context.draw('[data-play="next"]');
      } else if (command === "next" && confirmed) {
        round++;
        confirmed = false;
        level = stages[round].target === 1 ? 2 : 1;
        context.say(`Próxima paisagem: ${stages[round].label}.`);
        context.draw('[data-play="level"][aria-pressed="true"]');
      }
    },
  };
}

const factories = {
  "animal-search": searchGame,
  "wetland-crossing": crossingGame,
  "water-cycle": waterGame,
};
const directions = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
};

export function mountGame(root, { game, from }) {
  const board = root.querySelector("[data-game-board]");
  const status = root.querySelector("[data-game-status]");
  const say = (message) => {
    status.textContent = message;
  };
  let instance;

  function draw(focus) {
    board.innerHTML = instance.render();
    if (focus) board.querySelector(focus)?.focus();
  }

  function finish(message) {
    progressService.completeGame(game.id);
    say("");
    board.innerHTML = `<div class="game-finish">${art("check")}<h2 tabindex="-1">${message}</h2><p>Atividade registrada no seu diário de campo.</p>
      <div class="button-row"><button class="action action--primary" type="button" data-play="restart">Jogar de novo</button>
      ${action(`jornada${from ? `?origem=${from}` : ""}`, "Abrir meu diário", "outline")}</div></div>`;
    board.querySelector("h2").focus();
  }

  function restart(focus) {
    instance = factories[game.id]({ say, draw, finish });
    say("");
    draw(focus ? "button" : "");
  }

  function onClick(event) {
    const button = event.target.closest("[data-play]");
    if (!button) return;
    if (button.dataset.play === "restart") restart(true);
    else instance.play(button.dataset.play, Number(button.dataset.value));
  }

  function onKey(event) {
    if (
      !instance.move ||
      !event.target.closest(".crossing-board") ||
      !Object.hasOwn(directions, event.key)
    )
      return;
    event.preventDefault();
    instance.move(directions[event.key]);
  }

  restart(false);
  board.addEventListener("click", onClick);
  board.addEventListener("keydown", onKey);
  return () => {
    board.removeEventListener("click", onClick);
    board.removeEventListener("keydown", onKey);
  };
}
