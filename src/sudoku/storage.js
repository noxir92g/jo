// Saved grids, persisted in a localStorage-compatible store.
const KEY = 'jo.sudoku.grids';

function readAll(store) {
  try {
    const data = JSON.parse(store.getItem(KEY) ?? '[]');
    return Array.isArray(data) ? data.filter(isGrid).map(withDefaults) : [];
  } catch {
    return [];
  }
}

const isBoard = (b) => Array.isArray(b) && b.length === 81;
const isGrid = (g) => g !== null && typeof g === 'object' && typeof g.id === 'string'
  && isBoard(g.puzzle) && isBoard(g.solution);
const withDefaults = (g) => ({
  ...g,
  createdAt: Number(g.createdAt) || 0,
  revealed: Array.isArray(g.revealed) ? g.revealed : [],
  solutionShown: g.solutionShown === true,
});

function writeAll(store, grids) {
  store.setItem(KEY, JSON.stringify(grids));
}

function update(store, id, fn) {
  const all = readAll(store);
  const grid = all.find((g) => g.id === id);
  if (!grid) return null;
  fn(grid);
  writeAll(store, all);
  return grid;
}

export function createGrid(store, { puzzle, solution, difficulty }) {
  const grid = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    createdAt: Date.now(),
    difficulty,
    puzzle: [...puzzle],
    solution: [...solution],
    revealed: [],
    solutionShown: false,
  };
  writeAll(store, [...readAll(store), grid]);
  return grid;
}

export function listGrids(store) {
  return readAll(store).sort((a, b) => b.createdAt - a.createdAt);
}

export function getGrid(store, id) {
  return readAll(store).find((g) => g.id === id) ?? null;
}

export function revealCell(store, id, index) {
  return update(store, id, (g) => {
    if (g.puzzle[index] === 0 && !g.revealed.includes(index)) g.revealed.push(index);
  });
}

export function markSolutionShown(store, id) {
  return update(store, id, (g) => {
    g.solutionShown = true;
  });
}

export function deleteGrid(store, id) {
  writeAll(store, readAll(store).filter((g) => g.id !== id));
}
