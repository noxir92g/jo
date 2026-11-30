// Grid: number[81], row by row, 0 = empty.

const ROW = (i) => Math.floor(i / 9);
const COL = (i) => i % 9;
const BOX = (i) => Math.floor(ROW(i) / 3) * 3 + Math.floor(COL(i) / 3);

// PEERS[i] = indices sharing a row, column or box with i (excluding i).
const PEERS = Array.from({ length: 81 }, (_, i) => {
  const peers = [];
  for (let j = 0; j < 81; j++) {
    if (j !== i && (ROW(j) === ROW(i) || COL(j) === COL(i) || BOX(j) === BOX(i))) peers.push(j);
  }
  return peers;
});

export function isValidPlacement(grid, index, value) {
  return PEERS[index].every((j) => grid[j] !== value);
}

function hasConflict(grid) {
  return grid.some((v, i) => v !== 0 && !isValidPlacement(grid, i, v));
}

function candidates(grid, index) {
  const used = new Set();
  for (const j of PEERS[index]) used.add(grid[j]);
  const out = [];
  for (let v = 1; v <= 9; v++) if (!used.has(v)) out.push(v);
  return out;
}

// Empty cell with fewest candidates (MRV), or -1 if the grid is full.
function pickCell(grid) {
  let best = -1;
  let bestCands = null;
  for (let i = 0; i < 81; i++) {
    if (grid[i] !== 0) continue;
    const c = candidates(grid, i);
    if (bestCands === null || c.length < bestCands.length) {
      best = i;
      bestCands = c;
      if (c.length <= 1) break;
    }
  }
  return { index: best, cands: bestCands };
}

// Fills `grid` in place. `order(cands)` may reorder candidates (used for random fills).
// Calls onSolution(grid) for each solution; stops when it returns true.
export function search(grid, onSolution, order = (c) => c) {
  const { index, cands } = pickCell(grid);
  if (index === -1) return onSolution(grid);
  for (const v of order(cands)) {
    grid[index] = v;
    if (search(grid, onSolution, order)) {
      grid[index] = 0;
      return true;
    }
  }
  grid[index] = 0;
  return false;
}

export function countSolutions(grid, limit = 2) {
  if (hasConflict(grid)) return 0;
  let count = 0;
  search([...grid], () => ++count >= limit);
  return count;
}

export function solve(grid) {
  if (hasConflict(grid)) return null;
  let result = null;
  search([...grid], (g) => {
    result = [...g];
    return true;
  });
  return result;
}
