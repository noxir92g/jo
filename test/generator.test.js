import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generate, mulberry32, DIFFICULTIES } from '../src/sudoku/generator.js';
import { countSolutions } from '../src/sudoku/solver.js';

const RANGES = { facile: [38, 42], moyen: [30, 34], difficile: [0, 30] };

function isCompleteValid(g) {
  const ok = (cells) => cells.map((i) => g[i]).sort().join('') === '123456789';
  for (let k = 0; k < 9; k++) {
    const row = [], col = [], box = [];
    for (let m = 0; m < 9; m++) {
      row.push(k * 9 + m);
      col.push(m * 9 + k);
      box.push((Math.floor(k / 3) * 3 + Math.floor(m / 3)) * 9 + (k % 3) * 3 + (m % 3));
    }
    if (!ok(row) || !ok(col) || !ok(box)) return false;
  }
  return true;
}

test('DIFFICULTIES targets', () => {
  assert.deepEqual(DIFFICULTIES, { facile: 40, moyen: 32, difficile: 26 });
});

for (const level of Object.keys(RANGES)) {
  test(`generate('${level}') yields a unique, consistent puzzle`, () => {
    for (let seed = 1; seed <= 5; seed++) {
      const { puzzle, solution, difficulty } = generate(level, mulberry32(seed));
      assert.equal(difficulty, level);
      assert.ok(isCompleteValid(solution), 'solution is a valid full grid');
      puzzle.forEach((v, i) => { if (v) assert.equal(v, solution[i]); });
      assert.equal(countSolutions(puzzle), 1);
      const givens = puzzle.filter(Boolean).length;
      const [lo, hi] = RANGES[level];
      assert.ok(givens >= lo && givens <= hi, `${level}: ${givens} givens`);
    }
  });
}

test('same seed gives the same grid', () => {
  assert.deepEqual(generate('moyen', mulberry32(42)), generate('moyen', mulberry32(42)));
});

test('5 difficile grids generate in under 2 seconds', () => {
  const t = performance.now();
  for (let i = 0; i < 5; i++) generate('difficile');
  assert.ok(performance.now() - t < 2000);
});

test('unknown difficulty throws', () => {
  assert.throws(() => generate('expert'), Error);
});
