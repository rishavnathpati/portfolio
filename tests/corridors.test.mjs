// Run with node --experimental-strip-types --test tests/corridors.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { collapse, initialBoard, nextSquare, width } from '../src/lib/corridors.ts';

test('a bend at the entrance forces the entire rest of the row to be walls', () => {
  const next = collapse(initialBoard, 0, 'WS');
  assert.deepEqual(next.slice(1, width), [[''], [''], [''], ['']]);
  assert.deepEqual(next[width], ['NS', 'NE']);
  assert.deepEqual(initialBoard[0], ['WE', 'WS']);
});

test('the suggested moves produce all 15 ways to take four steps right and two down', () => {
  const solutions = new Set();
  function visit(board) {
    assert.ok(board.every(options => options.length));
    const i = nextSquare(board);
    if (i >= 0) {
      for (const tile of board[i]) visit(collapse(board, i, tile));
      return;
    }
    const path = board.flat();
    for (const [i, tile] of path.entries()) {
      const left = i % width ? path[i - 1].includes('E') : i === 0;
      const above = i >= width && path[i - width].includes('S');
      assert.equal(tile.includes('W'), left);
      assert.equal(tile.includes('N'), above);
      if (i % width === width - 1) assert.equal(tile.includes('E'), i === path.length - 1);
      if (i + width >= path.length) assert.ok(!tile.includes('S'));
    }
    solutions.add(path.join(','));
  }
  visit(initialBoard);
  assert.equal(solutions.size, 15);
});

test('choosing walls out of order can leave a square with no valid tile', () => {
  let board = initialBoard;
  for (const [index, tile] of [[0, 'WE'], [1, 'WE'], [4, ''], [12, ''], [8, '']]) {
    assert.ok(board[index].includes(tile));
    board = collapse(board, index, tile);
  }
  assert.ok(board.some(options => !options.length));
});
