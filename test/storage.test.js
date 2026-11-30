import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createGrid, listGrids, getGrid, revealCell, markSolutionShown, deleteGrid,
} from '../src/sudoku/storage.js';

const KEY = 'jo.sudoku.grids';

function fakeStore(initial = {}) {
  const m = new Map(Object.entries(initial));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
}

const puzzle = Array(81).fill(0); puzzle[0] = 5;
const solution = Array.from({ length: 81 }, (_, i) => (i % 9) + 1); solution[0] = 5;

test('createGrid persists and getGrid reads it back', () => {
  const s = fakeStore();
  const g = createGrid(s, { puzzle, solution, difficulty: 'moyen' });
  assert.equal(typeof g.id, 'string');
  assert.deepEqual(g.revealed, []);
  assert.equal(g.solutionShown, false);
  assert.deepEqual(getGrid(s, g.id), g);
});

test('listGrids returns newest first', () => {
  const s = fakeStore();
  const a = createGrid(s, { puzzle, solution, difficulty: 'facile' });
  const b = createGrid(s, { puzzle, solution, difficulty: 'moyen' });
  // force ordering independent of clock resolution
  const all = JSON.parse(s.getItem(KEY));
  all.find((x) => x.id === a.id).createdAt = 1;
  all.find((x) => x.id === b.id).createdAt = 2;
  s.setItem(KEY, JSON.stringify(all));
  assert.deepEqual(listGrids(s).map((g) => g.id), [b.id, a.id]);
});

test('revealCell is idempotent and ignores given cells', () => {
  const s = fakeStore();
  const { id } = createGrid(s, { puzzle, solution, difficulty: 'facile' });
  revealCell(s, id, 3);
  assert.deepEqual(revealCell(s, id, 3).revealed, [3]);
  assert.deepEqual(revealCell(s, id, 0).revealed, [3]);
});

test('revealed cells survive re-reading the store', () => {
  const s = fakeStore();
  const { id } = createGrid(s, { puzzle, solution, difficulty: 'facile' });
  revealCell(s, id, 10);
  assert.deepEqual(getGrid(s, id).revealed, [10]);
});

test('markSolutionShown persists', () => {
  const s = fakeStore();
  const { id } = createGrid(s, { puzzle, solution, difficulty: 'facile' });
  markSolutionShown(s, id);
  assert.equal(getGrid(s, id).solutionShown, true);
});

test('corrupted storage yields an empty list', () => {
  const s = fakeStore({ [KEY]: '{pas du json' });
  assert.deepEqual(listGrids(s), []);
});

test('deleteGrid removes the grid', () => {
  const s = fakeStore();
  const { id } = createGrid(s, { puzzle, solution, difficulty: 'facile' });
  deleteGrid(s, id);
  assert.equal(getGrid(s, id), null);
});

test('malformed entries are dropped and missing fields defaulted', () => {
  const ok = { id: 'a', createdAt: 1, difficulty: 'facile', puzzle, solution };
  const s = fakeStore({ [KEY]: JSON.stringify([null, 42, { id: 'b', puzzle: [1] }, ok]) });
  const list = listGrids(s);
  assert.equal(list.length, 1);
  assert.deepEqual(list[0].revealed, []);
  assert.equal(list[0].solutionShown, false);
  assert.deepEqual(getGrid(s, 'a').revealed, []);
  assert.deepEqual(revealCell(s, 'a', 5).revealed, [5]);
});
