'use client';

import { useState } from 'react';
import { collapse, initialBoard, nextSquare, tiles, width, type Tile } from '@/lib/corridors';

const pieces = {
  WE: ['Straight across', 'M0 24H48'],
  WS: ['Bend from left to bottom', 'M0 24H12Q24 24 24 36V48'],
  NS: ['Straight down', 'M24 0V48'],
  NE: ['Bend from top to right', 'M24 0V12Q24 24 36 24H48'],
  '': ['Wall', ''],
};

function Piece({ tile }: { tile: Tile }) {
  if (!tile) return <span className="wfc-wall" aria-hidden="true" />;
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true">
      <path d={pieces[tile][1]} strokeWidth="12" />
      <path d={pieces[tile][1]} strokeWidth="7" stroke="var(--raised)" />
    </svg>
  );
}

const start = { board: initialBoard, index: nextSquare(initialBoard) };

export function CorridorDemo() {
  const [history, setHistory] = useState([start]);
  const moves = history.length - 1;
  const { board, index } = history[moves];
  const previous = history[moves - 1]?.board;
  const stuck = board.some(options => options.length === 0);
  const selected = stuck ? [] : board[index] ?? [];
  const position = (i: number) => `Row ${Math.floor(i / width) + 1}, column ${i % width + 1}`;

  function select(i: number) {
    setHistory([...history.slice(0, -1), { board, index: i }]);
  }

  function place(tile: Tile) {
    const next = collapse(board, index, tile);
    setHistory([...history, { board: next, index: nextSquare(next) }]);
  }

  function feedback() {
    if (stuck) return 'An × means nothing fits there. Undo the last move and try a different tile.';
    if (index === -1) {
      return `You picked ${moves} ${moves === 1 ? 'tile' : 'tiles'}. The rules filled in the other ${board.length - moves}.`;
    }
    if (index !== nextSquare(board)) {
      return `There are ${selected.length} tiles that fit here. Pick one and see what changes.`;
    }
    if (!previous) return 'Each number tells you how many tiles still fit. Pick any numbered square to see its options.';
    const changed = board.filter((options, i) => options.length < previous[i].length).length - 1;
    return `That ruled out tiles in ${changed} other squares. The highlighted square has ${selected.length} options left.`;
  }

  return (
    <figure className="wfc" id="wave-function-collapse" aria-label="Wave Function Collapse demo">
      <div className="wfc-grid" role="group" aria-label="Corridor from the top left to the bottom right">
        {board.map((options, i) => {
          const count = options.length;
          const before = previous?.[i].length;
          const name = count === 1 ? pieces[options[0]][0] : `${count} possible tiles`;
          return (
            <button
              type="button"
              key={i}
              aria-label={`${position(i)}, ${name}`}
              aria-pressed={!stuck && index === i}
              disabled={count < 2 || stuck}
              onClick={() => select(i)}
            >
              {before && before > count && count > 1 && <s>{before}</s>}
              {count === 1 ? <Piece tile={options[0]} /> : count || '×'}
            </button>
          );
        })}
      </div>
      <div className="wfc-tools">
        <div className="wfc-title">
          <strong>{stuck ? 'Dead end' : index < 0 ? 'Corridor complete' : 'Pick a tile'}</strong>
          <span className="mono muted">{board.filter(t => t.length === 1).length} / {board.length} set</span>
        </div>
        <div className="wfc-tiles">
          {tiles.map(tile => (
            <button
              key={tile}
              type="button"
              title={pieces[tile][0]}
              aria-label={pieces[tile][0]}
              disabled={!selected.includes(tile)}
              onClick={() => place(tile)}
            >
              <Piece tile={tile} />
            </button>
          ))}
        </div>
        <div className="wfc-actions">
          <button
            type="button"
            className="btn"
            disabled={!selected.length}
            onClick={() => place(selected[Math.floor(Math.random() * selected.length)])}
          >
            Pick for me
          </button>
          <button type="button" disabled={!previous} onClick={() => setHistory(history.slice(0, -1))}>
            Undo
          </button>
          <button type="button" disabled={!previous && index === start.index} onClick={() => setHistory([start])}>
            Reset
          </button>
        </div>
        <p role="status">
          <span className="sr-only">{selected.length > 0 && `${position(index)} selected. ${selected.length} options. `}</span>
          {feedback()}
        </p>
      </div>
    </figure>
  );
}
