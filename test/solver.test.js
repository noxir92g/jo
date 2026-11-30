import { test } from 'node:test';
import assert from 'node:assert/strict';
import { solve, countSolutions, isValidPlacement } from '../src/sudoku/solver.js';

const PUZZLE = '530070000600195000098000060800060003400803001700020006060000280000419005000080079'.split('').map(Number);
const SOLUTION = '534678912672195348198342567859761423426853791713924856961537284287419635345286179'.split('').map(Number);

test('solve returns the unique solution without mutating the input', () => {
  const copy = [...PUZZLE];
  assert.deepEqual(solve(PUZZLE), SOLUTION);
  assert.deepEqual(PUZZLE, copy);
});

test('countSolutions finds exactly one solution for a proper puzzle', () => {
  assert.equal(countSolutions(PUZZLE), 1);
});

test('countSolutions stops at the limit for an empty grid', () => {
  assert.equal(countSolutions(Array(81).fill(0)), 2);
});

test('a grid with a conflict has no solution', () => {
  const bad = Array(81).fill(0);
  bad[0] = 5;
  bad[1] = 5;
  assert.equal(solve(bad), null);
  assert.equal(countSolutions(bad), 0);
});

test('isValidPlacement checks row, column and box', () => {
  assert.equal(isValidPlacement(PUZZLE, 2, 5), false);
  assert.equal(isValidPlacement(PUZZLE, 2, 4), true);
  assert.equal(isValidPlacement(PUZZLE, 2, 6), false); // column 2 has 8, box has 6? box 0 contains 6
});
