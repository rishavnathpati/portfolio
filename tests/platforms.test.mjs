// Run with node --experimental-strip-types --test tests/platforms.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { initialMap, layout, nextCell, place, width } from '../src/lib/platforms.ts';

const underCoin = layout.indexOf('$') + width;

test('the example in the post makes a whole ledge and removes distant options', () => {
  const next = place(initialMap, underCoin, 'middle');
  assert.deepEqual(next.slice(underCoin - 2, underCoin + 3), [
    ['sky'], ['left'], ['middle'], ['right'], ['sky'],
  ]);
  const changed = next.filter((cell, i) => cell.length < initialMap[i].length);
  assert.equal(changed.filter(cell => cell.length === 1).length, 7);
  assert.equal(changed.filter(cell => cell.length > 1).length, 8);
  assert.deepEqual(initialMap[underCoin], ['left', 'middle', 'right']);
  assert.equal(place(initialMap, underCoin, 'sky'), initialMap);
});

test('every opening move can be completed with matching edges and supported coins', () => {
  for (const [index, options] of initialMap.entries()) {
    if (options.length === 1) continue;
    for (const tile of options) {
      let map = place(initialMap, index, tile);
      for (let turn = 0; turn < layout.length; turn++) {
        const i = nextCell(map);
        if (i === -1) break;
        assert.equal(map[i].length, Math.min(...map.map(c => c.length).filter(n => n > 1)));
        map = place(map, i, map[i][turn % map[i].length]);
      }
      assert.ok(map.every(c => c.length === 1));
      const level = map.flat();
      for (const [i, piece] of level.entries()) {
        const left = i % width ? level[i - 1] : 'sky';
        const right = (i + 1) % width ? level[i + 1] : 'sky';
        if (piece === 'coin') assert.ok(['left', 'middle', 'right'].includes(level[i + width]));
        if (piece === 'left') assert.ok(['middle', 'right'].includes(right));
        if (piece === 'right') assert.ok(['middle', 'left'].includes(left));
        if (piece === 'middle') assert.deepEqual([left, right], ['left', 'right']);
      }
    }
  }
});
