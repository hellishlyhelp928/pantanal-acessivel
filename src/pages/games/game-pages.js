import { icon } from "../../components/common/icon.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { Header } from "../../components/layout/header.js";
import { Footer } from "../../components/layout/footer.js";
import riverPhoto from "../../assets/photography/rio.webp";
import { getAchievement } from "../../data/achievements.js";
import { progressService } from "../../services/progress/progress-service.js";
import {
  changeWaterLevel,
  createWaterCycleState,
  WATER_LEVEL_MAX,
} from "../../games/water-cycle.js";
import {
  createRiverJourneyState,
  getRiverObstaclePositions,
  getRiverStage,
  getRiverTarget,
  RIVER_MAP_HEIGHT,
  RIVER_MAP_WIDTH,
  setRiverPace,
  stepRiverJourney,
  toggleRiverPause,
} from "../../games/river-current.js";

const returnPages = {
  "infantil-i": { href: "#/infantil-i", label: "Pequenos Curiosos" },
  "infantil-ii": { href: "#/infantil-ii", label: "Exploradores do Pantanal" },
};

function returnPage(from, fallback) {
  return returnPages[from] ?? returnPages[fallback];
}

function directionIcon(direction) {
  const paths = {
    up: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
    down: '<path d="M12 5v14m6-6-6 6-6-6"/>',
    left: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    right: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  };
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    paths[direction] +
    "</svg>";
}

function CapiFigure() {
  return '<svg class="game-capi" viewBox="0 0 120 78" aria-hidden="true" focusable="false">' +
    '<path class="game-capi__boat" d="M10 54q50 16 100 0l-10 14H21Z"/>' +
    '<ellipse class="game-capi__body" cx="57" cy="43" rx="34" ry="19"/>' +
    '<ellipse class="game-capi__head" cx="84" cy="37" rx="19" ry="16"/>' +
    '<circle class="game-capi__ear" cx="76" cy="21" r="5"/>' +
    '<ellipse class="game-capi__snout" cx="99" cy="41" rx="11" ry="7"/>' +
    '<circle class="game-capi__eye" cx="89" cy="33" r="2.4"/>' +
    '<path class="game-capi__smile" d="M95 47q5 3 9-1"/>' +
    '<path class="game-capi__scarf" d="M67 38q10 5 20 0l-3 9q-9 4-17-1Z"/>' +
    "</svg>";
}

function GameShell({ from, fallback, title, eyebrow, intro, content }) {
  const page = returnPage(from, fallback);
  return SkipLink() +
    Header({ current: "jogos" }) +
    '<main id="conteudo" class="game-page game-page--fieldplay">' +
    Container(
      '<a class="game-page__back" href="' + page.href + '">' +
        icon("arrow") +
        " Voltar para " +
        page.label +
        '</a><header class="game-page__heading"><p class="eyebrow">' +
        eyebrow +
        '</p><h1 tabindex="-1">' +
        title +
        "</h1><p>" +
        intro +
        '</p></header><section class="play-stage" aria-label="' +
        title +
        '"><div data-game-content>' +
        content +
        '</div></section><p class="play-accessibility">Sem cronômetro. Use toque ou teclado.</p>',
      "game-page__container",
    ) +
    "</main>" + Footer();
}

function waterLabel(state) {
  if (state.complete) return "Ciclo completo";
  if (state.level === 0) return "Água baixa";
  if (state.level === WATER_LEVEL_MAX) return "Cheia";
  return state.lastDirection < 0 ? "Vazante" : "Água subindo";
}

function renderWaterCycle(state) {
  const waterHeight = 25 + state.level * 14;
  const characterOffset = 8 + state.level * 9;
  return '<div class="water-cycle" data-water-cycle>' +
    '<figure class="water-cycle__scene" data-water-scene data-water-level="' +
    state.level +
    '" style="--water-height:' +
    waterHeight +
    "%;--character-offset:" +
    characterOffset +
    '%"><img class="water-cycle__photo" src="' +
    riverPhoto +
    '" alt="" aria-hidden="true"/><span class="water-cycle__sun" aria-hidden="true"></span>' +
    '<span class="water-cycle__bank water-cycle__bank--left" aria-hidden="true"></span>' +
    '<span class="water-cycle__bank water-cycle__bank--right" aria-hidden="true"></span>' +
    '<span class="water-cycle__water" data-water-water aria-hidden="true"></span>' +
    '<span class="water-cycle__character" data-water-character aria-hidden="true">' +
    CapiFigure() +
    '</span><span class="water-cycle__reed water-cycle__reed--one" aria-hidden="true"></span>' +
    '<span class="water-cycle__reed water-cycle__reed--two" aria-hidden="true"></span></figure>' +
    '<div class="water-cycle__readout"><span>Agora</span><strong data-water-label>' +
    waterLabel(state) +
    '</strong></div>' +
    '<p class="water-cycle__instruction">Toque nas setas. Veja a água subir e voltar.</p>' +
    '<div class="water-cycle__controls" role="group" aria-label="Mudar o nível da água">' +
    '<button class="water-cycle__button" type="button" data-water-shift="1" aria-label="Subir a água">' +
    directionIcon("up") +
    "<span>Subir</span></button>" +
    '<button class="water-cycle__button" type="button" data-water-shift="-1" aria-label="Baixar a água">' +
    directionIcon("down") +
    "<span>Baixar</span></button></div>" +
    '<p class="water-cycle__status" data-water-status role="status" aria-live="polite" aria-atomic="true">' +
    state.message +
    '</p><div class="water-cycle__complete" data-water-complete hidden><span aria-hidden="true">' +
    icon("water") +
    '</span><div><strong>Você acompanhou o ciclo!</strong><p>A água sobe e depois recua.</p></div>' +
    '<button class="button button--secondary" type="button" data-water-reset>Brincar outra vez</button></div>' +
    '<details class="game-source"><summary>Para quem ensina</summary><p>O jogo representa, de forma simplificada, o pulso de inundação do Pantanal.</p>' +
    '<a href="https://www.infoteca.cnptia.embrapa.br/bitstream/doc/807537/1/DOC94.pdf" target="_blank" rel="noreferrer">Embrapa Pantanal · Pulso de inundação (2008)</a></details>' +
    "</div>";
}

function rewardMessage(result) {
  return result.newAchievements
    .map((id) => getAchievement(id)?.title)
    .filter(Boolean)
    .join(", ");
}

export function InfantilIWaterCyclePage({ from = "infantil-i" } = {}) {
  const state = createWaterCycleState();
  return GameShell({
    from,
    fallback: "infantil-i",
    eyebrow: "Pequenos Curiosos · 2–5 anos",
    title: "Água que vai e vem",
    intro: "Ajude Capi a acompanhar a cheia e a vazante.",
    content: renderWaterCycle(state),
  });
}

export function mountInfantilIWaterCyclePage(root, progress = progressService) {
  let state = createWaterCycleState();
  let completionRecorded = false;
  const game = root.querySelector("[data-water-cycle]");
  const scene = game.querySelector("[data-water-scene]");
  const label = game.querySelector("[data-water-label]");
  const status = game.querySelector("[data-water-status]");
  const complete = game.querySelector("[data-water-complete]");

  function paint() {
    const waterHeight = 25 + state.level * 14;
    const characterOffset = 8 + state.level * 9;
    scene.dataset.waterLevel = String(state.level);
    scene.style.setProperty("--water-height", waterHeight + "%");
    scene.style.setProperty("--character-offset", characterOffset + "%");
    label.textContent = waterLabel(state);
    status.textContent = state.message;
    complete.hidden = !state.complete;
    for (const button of game.querySelectorAll("[data-water-shift]")) {
      const direction = Number(button.dataset.waterShift);
      button.disabled = state.complete ||
        (direction > 0 && state.level === WATER_LEVEL_MAX) ||
        (direction < 0 && state.level === 0);
    }
  }

  function onClick(event) {
    const control = event.target.closest("[data-water-shift]");
    if (control) {
      state = changeWaterLevel(state, Number(control.dataset.waterShift));
      if (state.complete && !completionRecorded) {
        completionRecorded = true;
        const reward = rewardMessage(progress.completeGame("visual-pairs"));
        if (reward) state = { ...state, message: state.message + " Novo selo: " + reward + "." };
      }
      paint();
      return;
    }

    if (event.target.closest("[data-water-reset]")) {
      state = createWaterCycleState();
      completionRecorded = false;
      paint();
      game.querySelector('[data-water-shift="1"]').focus();
    }
  }

  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}

function renderRiverArrows(stage) {
  const offsets = [-44, 28, -18, 46, -35];
  return [125, 285, 445, 605, 755]
    .map((x, index) => {
      const y = getRiverCenter(x) + offsets[index];
      const endY = y + stage.flowSide * 15;
      return '<g class="river-current__arrow"><path d="M' +
        x +
        " " +
        y +
        "l38 " +
        stage.flowSide * 15 +
        '"/><path d="M' +
        (x + 29) +
        " " +
        (endY - stage.flowSide * 8) +
        "l9 " +
        stage.flowSide * 8 +
        " -11 1" +
        '"/></g>';
    })
    .join("");
}

function renderRiverObstacles(stageIndex) {
  return getRiverObstaclePositions(stageIndex)
    .map((obstacle) => '<g class="river-current__obstacle" transform="translate(' +
      obstacle.x +
      " " +
      obstacle.y +
      ')"><path d="M-22 2q15-22 41-6q-18 5-19 18q-9-13-22-12Z"/><path d="M-9-8q8 5 16 13"/></g>')
    .join("");
}

function renderRiverMap(state) {
  const stage = getRiverStage(state.stageIndex);
  const target = getRiverTarget(state.stageIndex);
  const rotation = (state.boat.rotation * 57.2958).toFixed(1);
  return '<rect width="' +
    RIVER_MAP_WIDTH +
    '" height="' +
    RIVER_MAP_HEIGHT +
    '" class="river-current__field"/><path d="M0 210 C80 210 150 245 240 245 S400 210 480 210 S640 175 720 175 S880 210 960 210" class="river-current__water" stroke-width="' +
    stage.halfWidth * 2 +
    '"/><path d="M0 210 C80 210 150 245 240 245 S400 210 480 210 S640 175 720 175 S880 210 960 210" class="river-current__channel" stroke-width="78"/>' +
    '<path d="M0 210 C80 210 150 245 240 245 S400 210 480 210 S640 175 720 175 S880 210 960 210" class="river-current__flowline"/>' +
    renderRiverArrows(stage) +
    renderRiverObstacles(state.stageIndex) +
    '<g class="river-current__arrival" transform="translate(' +
    target.x +
    " " +
    target.y +
    ')"><circle r="36"/><circle r="23"/><path d="m-8 0 6 7 13-16"/></g><text class="river-current__arrival-label" x="' +
    (target.x - 32) +
    '" y="' +
    (target.y + 55) +
    '">CHEGADA</text><g class="river-current__boat" data-river-boat transform="translate(' +
    state.boat.x +
    " " +
    state.boat.y +
    ") rotate(" +
    rotation +
    ')">' +
    '<path class="river-current__canoe" d="M-32 4q32 17 64 0l-8 15q-24 9-48 0Z"/>' +
    '<ellipse class="game-capi__body" cx="-2" cy="-5" rx="17" ry="10"/>' +
    '<ellipse class="game-capi__head" cx="13" cy="-11" rx="10" ry="9"/>' +
    '<circle class="game-capi__ear" cx="8" cy="-20" r="3"/>' +
    '<ellipse class="game-capi__snout" cx="22" cy="-9" rx="7" ry="4"/>' +
    '<circle class="game-capi__eye" cx="15" cy="-14" r="1.5"/>' +
    '<path class="game-capi__scarf" d="M-1-12q7 4 14 0l-2 5q-7 3-12-1Z"/></g>';
}

function renderRiverJourney(state) {
  const stage = getRiverStage(state.stageIndex);
  return '<div class="river-current" data-river-current><header class="river-current__stage">' +
    '<p class="eyebrow" data-river-step>Trecho 1 de 2</p><h2 data-river-phase>' +
    stage.label +
    '</h2><p data-river-description>' +
    stage.description +
    '</p></header><div class="river-current__field-wrap"><svg class="river-current__map" viewBox="0 0 ' +
    RIVER_MAP_WIDTH +
    " " +
    RIVER_MAP_HEIGHT +
    '" data-river-map role="img" aria-label="Capi navega por uma correnteza até o círculo de chegada">' +
    renderRiverMap(state) +
    '</svg><span class="river-current__guide">Capi e a canoa</span></div>' +
    '<p class="river-current__instruction">Setas, WASD ou botões: guie Capi até o círculo.</p>' +
    '<div class="river-current__lower"><div class="river-current__dpad" role="group" aria-label="Controles da canoa">' +
    ["up", "left", "down", "right"]
      .map((direction) => '<button class="river-current__direction" type="button" data-river-direction="' +
        direction +
        '" aria-label="' +
        ({ up: "Subir", down: "Descer", left: "Virar à esquerda", right: "Virar à direita" }[direction]) +
        '">' +
        directionIcon(direction) +
        "</button>")
      .join("") +
    '</div><div class="river-current__settings"><span>Ritmo</span><div role="group" aria-label="Velocidade da corrente">' +
    '<button class="river-current__pace" type="button" data-river-pace="gentle" aria-pressed="true">Calmo</button>' +
    '<button class="river-current__pace" type="button" data-river-pace="steady" aria-pressed="false">Normal</button></div>' +
    '<button class="river-current__pause" type="button" data-river-pause aria-pressed="false">Fazer pausa</button></div></div>' +
    '<p class="river-current__status" data-river-status role="status" aria-live="polite" aria-atomic="true">' +
    state.message +
    '</p><section class="river-current__complete" data-river-complete hidden><p class="eyebrow">Expedição concluída</p>' +
    '<h2>Você acompanhou a água!</h2><p>A cheia e a vazante desenham caminhos diferentes.</p>' +
    '<button class="button button--primary" type="button" data-river-reset>Refazer a expedição</button></section>' +
    '<details class="game-source"><summary>Para quem ensina</summary><p>O pulso de inundação cria trocas entre o rio e a planície alagável. O jogo simplifica esse processo em dois trechos.</p>' +
    '<a href="https://www.infoteca.cnptia.embrapa.br/bitstream/doc/807537/1/DOC94.pdf" target="_blank" rel="noreferrer">Embrapa Pantanal · Pulso de inundação (2008)</a></details></div>';
}

export function InfantilIICurrentPage({ from = "infantil-ii" } = {}) {
  const state = createRiverJourneyState();
  return GameShell({
    from,
    fallback: "infantil-ii",
    eyebrow: "Exploradores do Pantanal · 6–10 anos",
    title: "Canoa na correnteza",
    intro: "Guie Capi por dois caminhos da água. A corrente empurra a canoa.",
    content: renderRiverJourney(state),
  });
}

export function mountInfantilIICurrentPage(root, progress = progressService) {
  let state = createRiverJourneyState();
  let frameId = 0;
  let lastFrameTime = 0;
  let drawnStage = -1;
  let lastStatus = "";
  let completionRecorded = false;
  const keyboardInputs = new Set();
  const pointerInputs = new Map();
  const tapInputs = new Map();
  const game = root.querySelector("[data-river-current]");
  const map = game.querySelector("[data-river-map]");
  const status = game.querySelector("[data-river-status]");
  const keyDirections = {
    ArrowUp: "up",
    w: "up",
    W: "up",
    ArrowDown: "down",
    s: "down",
    S: "down",
    ArrowLeft: "left",
    a: "left",
    A: "left",
    ArrowRight: "right",
    d: "right",
    D: "right",
  };

  function readInput(now) {
    const input = { up: false, down: false, left: false, right: false };
    for (const direction of keyboardInputs) input[direction] = true;
    for (const direction of pointerInputs.values()) input[direction] = true;
    for (const [direction, expires] of tapInputs) {
      if (now <= expires) input[direction] = true;
      else tapInputs.delete(direction);
    }
    return input;
  }

  function paint() {
    if (drawnStage !== state.stageIndex) {
      const stage = getRiverStage(state.stageIndex);
      if (stage) {
        game.querySelector("[data-river-step]").textContent =
          "Trecho " + (state.stageIndex + 1) + " de 2";
        game.querySelector("[data-river-phase]").textContent = stage.label;
        game.querySelector("[data-river-description]").textContent =
          stage.description;
        map.innerHTML = renderRiverMap(state);
        drawnStage = state.stageIndex;
      }
    }

    const boat = map.querySelector("[data-river-boat]");
    if (boat) {
      boat.setAttribute(
        "transform",
        "translate(" +
          state.boat.x.toFixed(1) +
          " " +
          state.boat.y.toFixed(1) +
          ") rotate(" +
          (state.boat.rotation * 57.2958).toFixed(1) +
          ")",
      );
    }
    if (lastStatus !== state.message) {
      status.textContent = state.message;
      lastStatus = state.message;
    }
    game.querySelector("[data-river-complete]").hidden = !state.complete;
    game.querySelector(".river-current__lower").hidden = state.complete;
    const pause = game.querySelector("[data-river-pause]");
    pause.hidden = state.complete;
    pause.textContent = state.paused ? "Retomar" : "Fazer pausa";
    pause.setAttribute("aria-pressed", String(state.paused));
    for (const button of game.querySelectorAll("[data-river-direction]")) {
      button.disabled = state.complete || state.paused;
    }
    for (const button of game.querySelectorAll("[data-river-pace]")) {
      button.disabled = state.complete;
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.riverPace === state.pace),
      );
    }
  }

  function ensureFrame() {
    if (!frameId && !state.paused && !state.complete) {
      frameId = window.requestAnimationFrame(animate);
    }
  }

  function recordCompletion() {
    if (completionRecorded || !state.complete) return;
    completionRecorded = true;
    const reward = rewardMessage(progress.completeGame("observation-challenge"));
    if (reward) state = { ...state, message: state.message + " Novo selo: " + reward + "." };
  }

  function animate(now) {
    frameId = 0;
    const dt = lastFrameTime
      ? Math.min((now - lastFrameTime) / 1000, 0.05)
      : 1 / 60;
    lastFrameTime = now;
    const result = stepRiverJourney(state, readInput(now), dt);
    state = result.state;
    if (result.event === "stage-complete" || result.event === "complete") {
      drawnStage = -1;
    }
    recordCompletion();
    paint();
    if (!state.paused && !state.complete) {
      frameId = window.requestAnimationFrame(animate);
    }
  }

  function onPointerDown(event) {
    const button = event.target.closest("[data-river-direction]");
    if (!button) return;
    event.preventDefault();
    pointerInputs.set(event.pointerId, button.dataset.riverDirection);
    try {
      button.setPointerCapture(event.pointerId);
    } catch {
      // Some assistive input devices do not expose pointer capture.
    }
    ensureFrame();
  }

  function onPointerEnd(event) {
    pointerInputs.delete(event.pointerId);
  }

  function onKeyDown(event) {
    const direction = keyDirections[event.key];
    if (!direction) return;
    event.preventDefault();
    keyboardInputs.add(direction);
    ensureFrame();
  }

  function onKeyUp(event) {
    const direction = keyDirections[event.key];
    if (direction) keyboardInputs.delete(direction);
  }

  function clearInputs() {
    keyboardInputs.clear();
    pointerInputs.clear();
    tapInputs.clear();
  }

  function onClick(event) {
    const direction = event.target.closest("[data-river-direction]");
    if (direction) {
      tapInputs.set(direction.dataset.riverDirection, performance.now() + 210);
      ensureFrame();
      return;
    }

    const pace = event.target.closest("[data-river-pace]");
    if (pace) {
      state = setRiverPace(state, pace.dataset.riverPace);
      state = {
        ...state,
        message:
          state.pace === "gentle"
            ? "Ritmo calmo. A corrente empurra devagar."
            : "Ritmo normal. A corrente empurra um pouco mais.",
      };
      paint();
      return;
    }

    if (event.target.closest("[data-river-pause]")) {
      clearInputs();
      state = toggleRiverPause(state);
      paint();
      if (!state.paused) {
        lastFrameTime = 0;
        ensureFrame();
      } else if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      return;
    }

    if (event.target.closest("[data-river-reset]")) {
      clearInputs();
      state = createRiverJourneyState();
      drawnStage = -1;
      lastStatus = "";
      completionRecorded = false;
      paint();
      game.querySelector("[data-river-direction='up']").focus();
      ensureFrame();
    }
  }

  root.addEventListener("click", onClick);
  root.addEventListener("pointerdown", onPointerDown);
  root.addEventListener("pointerup", onPointerEnd);
  root.addEventListener("pointercancel", onPointerEnd);
  root.addEventListener("lostpointercapture", onPointerEnd);
  root.addEventListener("keydown", onKeyDown);
  root.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", clearInputs);

  return () => {
    clearInputs();
    if (frameId) window.cancelAnimationFrame(frameId);
    root.removeEventListener("click", onClick);
    root.removeEventListener("pointerdown", onPointerDown);
    root.removeEventListener("pointerup", onPointerEnd);
    root.removeEventListener("pointercancel", onPointerEnd);
    root.removeEventListener("lostpointercapture", onPointerEnd);
    root.removeEventListener("keydown", onKeyDown);
    root.removeEventListener("keyup", onKeyUp);
    window.removeEventListener("blur", clearInputs);
  };
}

export const InfantilIMatchPage = InfantilIWaterCyclePage;
export const mountInfantilIMatchPage = mountInfantilIWaterCyclePage;
export const InfantilIIObservationPage = InfantilIICurrentPage;
export const mountInfantilIIObservationPage = mountInfantilIICurrentPage;
