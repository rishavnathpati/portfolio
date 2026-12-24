// Rows run left to right. A question mark starts with all five possibilities.
export const layout = [
  '..........',
  '.??????...',
  '????$?????',
  '??????????',
  'PF??????MG',
  '<=>....<=>',
].join('');
export const width = 10;
export const tiles = ['sky', 'coin', 'left', 'middle', 'right'] as const;
export type Tile = (typeof tiles)[number];
export type Board = readonly (readonly Tile[])[];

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
    (i + width >= board.length || board[i + width].some(t => above(tile, t))) &&
    (i % width === 0
      ? rightOf.sky.includes(tile)
      : board[i - 1].some(t => rightOf[t].includes(tile))) &&
    (i % width === width - 1
      ? air.includes(tile) || tile === 'right'
      : board[i + 1].some(t => rightOf[tile].includes(t)))
  );
}

// Recheck only neighbours of a cell that lost options, until the wave stops.
function propagate(next: (readonly Tile[])[], pending: Set<number>): Board {
  for (const i of pending) {
    pending.delete(i);
    const remaining = next[i].filter(tile => fits(next, i, tile));
    if (remaining.length === next[i].length) continue;
    next[i] = remaining;
    if (!remaining.length) break;
    for (const neighbour of neighbours(i)) pending.add(neighbour);
  }
  return next;
}

function neighbours(i: number) {
  const cells = [];
  if (i >= width) cells.push(i - width);
  if (i + width < layout.length) cells.push(i + width);
  if (i % width) cells.push(i - 1);
  if (i % width !== width - 1) cells.push(i + 1);
  return cells;
}

// Player, flowers, mushrooms, goal and water are scenery in fixed sky cells.
const fixed: Record<string, Tile> = { '$': 'coin', '<': 'left', '=': 'middle', '>': 'right' };
const seed = Array.from(layout, c => c === '?' ? tiles : [fixed[c] ?? 'sky']);
export const initialMap = propagate(seed, new Set(seed.keys()));

export function place(board: Board, index: number, tile: Tile) {
  if (!board[index].includes(tile)) return board;
  const next = board.slice();
  next[index] = [tile];
  return propagate(next, new Set(neighbours(index)));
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
