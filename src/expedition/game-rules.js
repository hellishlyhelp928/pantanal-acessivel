export const crossings = [
  [
    ["land", "land", "water", "goal"],
    ["water", "land", "bridge", "land"],
    ["land", "land", "water", "land"],
    ["start", "water", "land", "land"],
  ],
  [
    ["land", "water", "land", "goal"],
    ["land", "bridge", "land", "water"],
    ["land", "water", "land", "land"],
    ["start", "land", "water", "land"],
  ],
];

export function crossingStart(board) {
  return board.flat().indexOf("start");
}

export function crossingMove(board, from, to) {
  const width = board[0].length;
  const row = Math.floor(to / width);
  const col = to % width;
  const terrain = board[row]?.[col];
  if (!terrain) return { ok: false, reason: "fora" };
  const distance =
    Math.abs(row - Math.floor(from / width)) + Math.abs(col - (from % width));
  if (distance !== 1) return { ok: false, reason: "vizinho" };
  if (terrain === "water") return { ok: false, reason: "água" };
  return { ok: true, arrived: terrain === "goal" };
}

export const stages = [
  {
    label: "Cheia",
    target: 2,
    clue: "A água se espalha sobre o campo baixo.",
    result: "Na cheia, a água pode cobrir áreas que estavam secas.",
  },
  {
    label: "Seca",
    target: 0,
    clue: "Grande parte do chão fica à vista.",
    result:
      "Na seca, o chão reaparece e a água pode permanecer nas partes mais baixas.",
  },
  {
    label: "Vazante",
    target: 1,
    clue: "A água já baixou, mas ainda cobre uma parte do campo.",
    result: "Na vazante, a água recua aos poucos.",
  },
];
