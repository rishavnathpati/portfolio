// Run with node --experimental-strip-types --test tests/platforms.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { choices, initialMap, nextCell, place, tiles, width } from '../src/lib/platforms.ts';

test('all 60 cells start in superposition, with no preselected tiles', () => {
  assert.equal(initialMap.length, 60);
  assert.equal(tiles.length, 5);
  for (const options of initialMap) assert.deepEqual(options, tiles);
});

test('a coin leaves all three ledge pieces available until the reader picks one', () => {
  const coin = 2 * width + 4;
  const below = coin + width;
  const first = place(initialMap, coin, 'coin');
  assert.deepEqual(first[below], ['left', 'middle', 'right']);
  assert.equal(place(first, below, 'sky'), first);
  const second = place(first, below, 'middle');
  assert.deepEqual(second.slice(below - 1, below + 2), [['left'], ['middle'], ['right']]);
  assert.deepEqual(first[below], ['left', 'middle', 'right']);
  assert.deepEqual(initialMap[coin], tiles);
});

test('the first pick respects the sides and bottom without seeding a level', () => {
  assert.deepEqual(choices(initialMap, 0), ['sky', 'coin', 'left']);
  assert.deepEqual(choices(initialMap, 59), ['sky', 'right']);
  assert.equal(place(initialMap, 0, 'middle'), initialMap);
  assert.equal(place(initialMap, 59, 'coin'), initialMap);
});

test('every opening move can be completed with matching edges and supported coins', () => {
  for (const index of initialMap.keys()) {
    const options = choices(initialMap, index);
    assert.ok(options.length > 1);
    for (const tile of options) {
      let map = place(initialMap, index, tile);
      for (let turn = 0; turn < initialMap.length; turn++) {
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
