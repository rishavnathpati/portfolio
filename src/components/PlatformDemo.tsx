'use client';

import { useCallback, useEffect, useState } from 'react';
import { choices, initialMap, nextCell, pick, place, tiles, width, type Board, type Tile } from '@/lib/platforms';
import './platform-demo.css';

const rules = {
  any: 'Start anywhere. Click a cell for a random tile, or pick a tile above first.',
  sky: 'Sky leaves a gap. A ledge has to end before it reaches this cell.',
  coin: 'A coin needs a ledge underneath it, so it can’t go in the bottom row.',
  left: 'A left edge needs a middle piece or a right edge next to it.',
  middle: 'A middle piece needs room for a ledge on both sides.',
  right: 'A right edge needs a middle piece or a left edge on its left.',
};

const start = { board: initialMap, index: -1 };

// Add the character and flag only after the player has built two suitable landing spots.
function markers(board: Board): Record<number, [number, string]> {
  const spots = board.flatMap(([tile], i) => {
    const below = board[i + width]?.[0];
    return tile === 'sky' && below && below !== 'sky' && below !== 'coin' ? [i] : [];
  });
  spots.sort((a, b) => a % width - b % width);
  const first = spots[0];
  const last = spots[spots.length - 1];
  if (spots.length < 2 || first % width === last % width) return {};
  return { [first]: [5, 'Firefighter'], [last]: [6, 'Goal flag'] };
}

function feedback(board: Board, previous: Board) {
  const changed = board.filter((options, i) => options.length < previous[i].length);
  const filled = changed.filter(options => options.length === 1).length;
  const fewer = changed.length - filled;
  const result = `That pick filled ${filled} ${filled === 1 ? 'cell' : 'cells'}`;
  return fewer ? `${result} and narrowed the choices in ${fewer} ${fewer === 1 ? 'other' : 'others'}.` : result + '.';
}

function Sprite({ id }: { id: number }) {
  return <span className="tile-art" aria-hidden="true" style={{ backgroundPositionX: `${id * 100 / 9}%` }} />;
}

function Dice() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="8" cy="8" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="16" cy="16" r="1.6" />
    </svg>
  );
}

export function PlatformDemo() {
  const [history, setHistory] = useState([start]);
  const [brush, setBrush] = useState<Tile | 'any'>('any');
  const [running, setRunning] = useState(false);
  const { board, index } = history[history.length - 1];
  const previous = history[history.length - 2]?.board;
  const open = board.filter(options => options.length > 1);
  const stuck = board.some(options => !options.length);
  const done = !open.length || stuck;
  const scenery = done && !stuck ? markers(board) : {};

  const advance = useCallback((i = nextCell(board), tile?: Tile) => {
    if (i < 0) return;
    const next = place(board, i, tile ?? pick(choices(board, i)));
    if (next === board) return;
    setHistory([...history, { board: next, index: i }]);
    setBrush('any');
  }, [board, history]);

  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(advance, 650);
    return () => clearTimeout(timer);
  }, [advance, done, running]);

  function rewind(count: number) {
    setRunning(false);
    setBrush('any');
    setHistory(history.slice(0, count));
  }

  function message() {
    if (stuck) return 'No tile fits the cell marked ×. Undo the last pick to try another.';
    if (done) return `It took ${history.length - 1} picks. The rules filled the other ${board.length - history.length + 1} cells.`;
    if (running) return 'Each step picks a cell with the fewest choices, then picks one of its tiles.';
    return previous && brush === 'any' ? feedback(board, previous) : rules[brush];
  }

  return (
    <figure className="tilemap" id="platformer" aria-label="Build a platformer with Wave Function Collapse">
      <div className="tile-palette" role="group" aria-label="Tile to place">
        {(['any', ...tiles] as const).map((tile, i) => (
          <button
            key={tile}
            type="button"
            aria-pressed={brush === tile}
            disabled={done || running || (tile !== 'any' && !open.some(cell => cell.includes(tile)))}
            onClick={() => setBrush(tile)}
          >
            {tile === 'any' ? <Dice /> : <Sprite id={i - 1} />}
            {tile}
          </button>
        ))}
      </div>
      <div className="tile-board" role="group" aria-label="Platformer level, ten columns by six rows">
        {board.map((options, i) => {
          const fixed = options.length === 1;
          const art = scenery[i]?.[0] ?? tiles.indexOf(options[0]);
          const label = scenery[i]?.[1] ?? (options.join(', ') || 'No tile fits');
          const changed = previous && options.length < previous[i].length;
          const distance = Math.abs(i % width - index % width) + Math.abs(Math.floor(i / width) - Math.floor(index / width));
          return (
            <button
              type="button"
              key={i}
              aria-label={`Row ${Math.floor(i / width) + 1}, column ${i % width + 1}. ${label}`}
              className={fixed ? 'placed' : 'possible'}
              data-count={options.length}
              disabled={fixed || running || stuck || (brush !== 'any' && !choices(board, i).includes(brush))}
              onClick={() => advance(i, brush === 'any' ? undefined : brush)}
            >
              {fixed && art > 0 && <Sprite id={art} />}
              {!fixed && options.map(t => <Sprite key={t} id={tiles.indexOf(t)} />)}
              {!options.length && '×'}
              {changed && <span key={history.length} className="tile-wave" style={{ animationDelay: `${distance * 55}ms` }} />}
            </button>
          );
        })}
      </div>
      <div className="tile-controls">
        <button
          type="button"
          className="btn"
          disabled={done}
          onClick={() => { setBrush('any'); setRunning(!running); }}
        >
          <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
            <path d={running && !done ? 'M2 1h4v14H2zM10 1h4v14h-4z' : 'M3 1l11 7-11 7z'} />
          </svg>
          {running && !done ? 'Pause' : 'Auto'}
        </button>
        <button type="button" disabled={running || done} onClick={() => advance()}>Step</button>
        <span className="mono muted">{open.length} left</span>
        <button type="button" disabled={!previous} onClick={() => rewind(-1)}>Undo</button>
        <button type="button" disabled={!previous && brush === 'any' && !running} onClick={() => rewind(1)}>Reset</button>
      </div>
      <p role="status">
        <span className="sr-only">{open.length} cells left. </span>
        {message()}
      </p>
    </figure>
  );
}
