import { countSolutions, search } from './solver.js';

// Number of given digits targeted per level.
export const DIFFICULTIES = { facile: 40, moyen: 32, difficile: 26 };

// Small deterministic PRNG (for tests / reproducible grids).
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomSolution(rng) {
  let solution = null;
  search(Array(81).fill(0), (g) => {
    solution = [...g];
    return true;
  }, (cands) => shuffle(cands, rng));
  return solution;
}

export function generate(difficulty, rng = Math.random) {
  const target = DIFFICULTIES[difficulty];
  if (target === undefined) throw new Error(`Niveau inconnu : ${difficulty}`);

  const solution = randomSolution(rng);
  const puzzle = [...solution];
  let givens = 81;
  for (const i of shuffle([...Array(81).keys()], rng)) {
    if (givens <= target) break;
    const v = puzzle[i];
    puzzle[i] = 0;
    if (countSolutions(puzzle) === 1) givens--;
    else puzzle[i] = v;
  }
  return { puzzle, solution, difficulty };
}
