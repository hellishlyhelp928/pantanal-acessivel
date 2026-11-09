export const RIVER_MAP_WIDTH = 960;
export const RIVER_MAP_HEIGHT = 420;

const stages = [
  {
    id: "cheia",
    label: "Cheia",
    description: "A água se espalha pela planície.",
    halfWidth: 154,
    flowSide: -1,
    targetOffset: -58,
    obstacles: [
      { x: 310, offset: 30, radius: 28 },
      { x: 505, offset: -54, radius: 25 },
      { x: 690, offset: 28, radius: 27 },
    ],
  },
  {
    id: "vazante",
    label: "Vazante",
    description: "A água ocupa um caminho mais estreito.",
    halfWidth: 104,
    flowSide: 1,
    targetOffset: 54,
    obstacles: [
      { x: 290, offset: -22, radius: 26 },
      { x: 495, offset: 46, radius: 26 },
      { x: 690, offset: -30, radius: 25 },
    ],
  },
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function getRiverStage(index) {
  return stages[index] ?? null;
}

export function getRiverCenter(x) {
  return 210 + Math.sin((x / RIVER_MAP_WIDTH) * Math.PI * 2) * 35;
}

export function getRiverTarget(index) {
  const stage = getRiverStage(index);
  return {
    x: 884,
    y: getRiverCenter(884) + (stage?.targetOffset ?? 0),
  };
}

export function getRiverObstaclePositions(index) {
  const stage = getRiverStage(index);
  if (!stage) return [];
  return stage.obstacles.map((obstacle) => ({
    ...obstacle,
    y: getRiverCenter(obstacle.x) + obstacle.offset,
  }));
}

export function createRiverJourneyState() {
  const x = 72;
  return {
    stageIndex: 0,
    boat: { x, y: getRiverCenter(x), vx: 56, vy: 0, rotation: 0 },
    pace: "gentle",
    paused: false,
    complete: false,
    message: "Conduza Capi até o círculo de chegada.",
  };
}

export function setRiverPace(state, pace) {
  if (!["gentle", "steady"].includes(pace)) return state;
  return { ...state, pace };
}

export function toggleRiverPause(state) {
  if (state.complete) return state;
  return {
    ...state,
    paused: !state.paused,
    message: state.paused ? "A corrente voltou. Siga até o círculo." : "Jogo pausado.",
  };
}

function nextStage(state) {
  const stageIndex = state.stageIndex + 1;
  const x = 72;
  return {
    ...state,
    stageIndex,
    boat: { x, y: getRiverCenter(x), vx: 56, vy: 0, rotation: 0 },
    message: "Trecho concluído. Agora siga a água na vazante.",
  };
}

export function stepRiverJourney(state, input = {}, deltaSeconds = 1 / 60) {
  if (state.paused || state.complete) return { state, event: "" };

  const stage = getRiverStage(state.stageIndex);
  if (!stage) return { state: { ...state, complete: true }, event: "complete" };

  const dt = clamp(Number(deltaSeconds) || 0, 0, 0.05);
  const horizontal = Number(Boolean(input.right)) - Number(Boolean(input.left));
  const vertical = Number(Boolean(input.down)) - Number(Boolean(input.up));
  const pace = state.pace === "steady"
    ? { acceleration: 340, maxSpeed: 245, current: 86 }
    : { acceleration: 260, maxSpeed: 195, current: 66 };
  const boat = state.boat;
  const target = getRiverTarget(state.stageIndex);
  const flowY =
    stage.flowSide *
    (8 + Math.sin((boat.x / RIVER_MAP_WIDTH) * Math.PI) * 16);
  const assistedTurn =
    boat.x > 650 ? clamp((target.y - boat.y) * 0.055, -20, 20) : 0;
  let vx =
    (boat.vx + horizontal * pace.acceleration * dt + pace.current * dt) *
    Math.exp(-1.15 * dt);
  let vy =
    (boat.vy + vertical * pace.acceleration * dt + (flowY + assistedTurn) * dt) *
    Math.exp(-1.4 * dt);
  vx = clamp(vx, -70, pace.maxSpeed);
  vy = clamp(vy, -pace.maxSpeed, pace.maxSpeed);

  let x = clamp(boat.x + vx * dt, 18, RIVER_MAP_WIDTH - 26);
  let y = clamp(boat.y + vy * dt, 24, RIVER_MAP_HEIGHT - 24);
  let event = "";

  const center = getRiverCenter(x);
  const bankLimit = stage.halfWidth - 18;
  const fromCenter = y - center;
  if (Math.abs(fromCenter) > bankLimit) {
    y = center + Math.sign(fromCenter) * bankLimit;
    vy = -vy * 0.35;
    vx *= 0.76;
    event = "bank";
  }

  for (const obstacle of getRiverObstaclePositions(state.stageIndex)) {
    const distanceX = x - obstacle.x;
    const distanceY = y - obstacle.y;
    const distance = Math.hypot(distanceX, distanceY);
    const safeDistance = obstacle.radius + 18;
    if (distance >= safeDistance) continue;

    const normalX = distance === 0 ? 1 : distanceX / distance;
    const normalY = distance === 0 ? 0 : distanceY / distance;
    x = obstacle.x + normalX * safeDistance;
    y = obstacle.y + normalY * safeDistance;
    vx = Math.max(26, Math.abs(vx) * 0.42);
    vy = normalY * Math.abs(vy) * 0.42;
    event = "obstacle";
  }

  if (x >= target.x - 16 && Math.abs(y - target.y) <= 84) {
    if (state.stageIndex === stages.length - 1) {
      const nextState = {
        ...state,
        boat: { x: target.x, y: target.y, vx: 0, vy: 0, rotation: 0 },
        complete: true,
        message: "Você conduziu Capi pela cheia e pela vazante!",
      };
      return { state: nextState, event: "complete" };
    }
    return { state: nextStage(state), event: "stage-complete" };
  }

  if (x >= target.x + 8) {
    x = target.x + 8;
    vx = Math.min(vx, 12);
    event = event || "near-goal";
  }

  const rotation = clamp(Math.atan2(vy, Math.max(1, vx)) * 0.7, -0.42, 0.42);
  return {
    state: {
      ...state,
      boat: { x, y, vx, vy, rotation },
      message:
        event === "bank" || event === "obstacle"
          ? "A canoa desacelerou. Ajuste o rumo e continue."
          : event === "near-goal"
            ? "A corrente fez uma curva. Aproxime Capi do círculo."
            : state.message,
    },
    event,
  };
}
