// Open edges of the five tiles. The empty string is a wall.
export const tiles = ['WE', 'WS', 'NS', 'NE', ''] as const;
export type Tile = (typeof tiles)[number];
type Board = readonly (readonly Tile[])[];
export const width = 5;
const height = 3;
const size = width * height;

// The entrance and exit are the only openings through the outside wall.
function fits(board: Board, i: number, tile: Tile) {
  const matches = (j: number, edge: string, opposite: string) =>
    board[j].some(other => other.includes(opposite) === tile.includes(edge));

  return (
    (i < width ? !tile.includes('N') : matches(i - width, 'N', 'S')) &&
    (i >= size - width ? !tile.includes('S') : matches(i + width, 'S', 'N')) &&
    (i % width === 0 ? tile.includes('W') === (i === 0) : matches(i - 1, 'W', 'E')) &&
    (i % width === width - 1 ? tile.includes('E') === (i === size - 1) : matches(i + 1, 'E', 'W'))
  );
}

// A change can rule out tiles several squares away. Keep going until nothing changes.
function propagate(board: Board): Board {
  const next = board.map((options, i) => options.filter(tile => fits(board, i, tile)));
  if (next.some(options => !options.length)) return next;
  return next.some((options, i) => options.length < board[i].length) ? propagate(next) : next;
}

export const initialBoard = propagate(Array(size).fill(tiles));

export function collapse(board: Board, index: number, tile: Tile) {
  return propagate(board.map((options, i) => i === index ? [tile] : options));
}

// All tiles have equal weight, so the fewest options means the lowest entropy.
export function nextSquare(board: Board) {
  let best = -1;
  board.forEach((options, i) => {
    if (options.length > 1 && (best === -1 || options.length < board[best].length)) best = i;
  });
  return best;
}
