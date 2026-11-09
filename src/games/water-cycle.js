export const WATER_LEVEL_MAX = 3;

export function createWaterCycleState() {
  return {
    level: 0,
    lastDirection: 0,
    reachedHigh: false,
    returnedAfterHigh: false,
    complete: false,
    message: "Suba a água e depois veja a vazante.",
  };
}

export function changeWaterLevel(state, direction) {
  if (![-1, 1].includes(direction) || state.complete) return state;

  const level = Math.max(
    0,
    Math.min(WATER_LEVEL_MAX, state.level + direction),
  );
  if (level === state.level) return state;

  const reachedHigh = state.reachedHigh || level === WATER_LEVEL_MAX;
  const returnedAfterHigh =
    state.returnedAfterHigh || (state.reachedHigh && level === 0);
  const complete = reachedHigh && returnedAfterHigh;
  const message = complete
    ? "Você acompanhou a cheia e a vazante."
    : level === WATER_LEVEL_MAX
      ? "Cheia: a água se espalhou pela planície."
      : direction < 0
        ? "A água está baixando. A vazante começou."
        : "A água está subindo pela planície.";

  return {
    ...state,
    level,
    lastDirection: direction,
    reachedHigh,
    returnedAfterHigh,
    complete,
    message,
  };
}
