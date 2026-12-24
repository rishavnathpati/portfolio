export const width = 10;
const height = 6;
export const tiles = ['sky', 'coin', 'left', 'middle', 'right'] as const;
export type Tile = (typeof tiles)[number];
export type Board = readonly (readonly Tile[])[];

// The first placement starts propagation. Until then every cell holds the full tile set.
export const initialMap: Board = Array(width * height).fill(tiles);

const air: Tile[] = ['sky', 'coin'];
const ledge: Tile[] = ['left', 'middle', 'right'];

// A ledge is two or three tiles wide. Separate neighbouring ledges with air.
const rightOf: Record<Tile, Tile[]> = {
  sky: [...air, 'left'],
  coin: [...air, 'left'],
  left: ['middle', 'right'],
  middle: ['right'],
  right: air,
};

function above(top: Tile, bottom: Tile) {
  if (top === 'coin') return ledge.includes(bottom);
  return top === 'sky' || bottom === 'sky';
}

function fits(board: Board, i: number, tile: Tile) {
  return (
    (i < width || board[i - width].some(t => above(t, tile))) &&
    (i + width >= board.length ? tile !== 'coin' : board[i + width].some(t => above(tile, t))) &&
    (i % width === 0
      ? rightOf.sky.includes(tile)
      : board[i - 1].some(t => rightOf[t].includes(tile))) &&
    (i % width === width - 1
      ? air.includes(tile) || tile === 'right'
      : board[i + 1].some(t => rightOf[tile].includes(t)))
  );
}

// A first click can be anywhere, including a corner. Only offer moves that fit the edges.
export function choices(board: Board, i: number) {
  return board[i].filter(tile => fits(board, i, tile));
}

export function place(board: Board, index: number, tile: Tile) {
  if (!choices(board, index).includes(tile)) return board;
  const next = board.slice();
  next[index] = [tile];

  // The first pass also rules out unsupported coins and ledges that run off the map.
  const pending = new Set(next.keys());
  for (const i of pending) {
    pending.delete(i);
    const remaining = choices(next, i);
    if (remaining.length === next[i].length) continue;
    next[i] = remaining;
    if (!remaining.length) break;
    if (i >= width) pending.add(i - width);
    if (i + width < next.length) pending.add(i + width);
    if (i % width) pending.add(i - 1);
    if (i % width !== width - 1) pending.add(i + 1);
  }
  return next;
}

// Equal weights mean the smallest undecided set has the lowest entropy.
export function pick<T>(options: readonly T[]): T {
  return options[Math.floor(Math.random() * options.length)];
}

export function nextCell(board: Board) {
  const sizes = board.map(options => options.length);
  const fewest = Math.min(...sizes.filter(size => size > 1));
  if (!Number.isFinite(fewest) || sizes.includes(0)) return -1;
  return pick(sizes.flatMap((size, i) => size === fewest ? [i] : []));
}
