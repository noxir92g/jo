import { h } from './dom.js';
import { generate } from '../sudoku/generator.js';
import {
  createGrid, listGrids, getGrid, revealCell, markSolutionShown, deleteGrid,
} from '../sudoku/storage.js';

const store = window.localStorage;
const LABELS = { facile: 'Facile', moyen: 'Moyen', difficile: 'Difficile' };

const formatDate = (ts) =>
  new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

export function renderSudokuMenu(root) {
  const newGrid = (level) => {
    const grid = createGrid(store, generate(level));
    location.hash = `#/sudoku/${grid.id}`;
  };

  const grids = listGrids(store);
  root.replaceChildren(
    h('a', { class: 'back', href: '#/' }, '‹ JO'),
    h('h1', {}, 'Sudoku'),
    h('p', { class: 'sub' }, 'Choisis un niveau pour créer une nouvelle grille.'),
    h('div', { class: 'levels' },
      Object.entries(LABELS).map(([level, label]) =>
        h('button', { class: 'primary', onclick: () => newGrid(level) }, label))),
    h('h2', {}, 'Mes grilles'),
    grids.length === 0
      ? h('p', { class: 'empty' }, 'Aucune grille pour l’instant.')
      : h('ul', { class: 'list' },
          grids.map((g) =>
            h('li', {},
              h('a', { href: `#/sudoku/${g.id}` },
                h('span', {}, LABELS[g.difficulty] ?? g.difficulty),
                h('span', { class: 'meta' }, formatDate(g.createdAt))),
              h('button', {
                'aria-label': 'Supprimer',
                onclick: () => {
                  if (confirm('Supprimer cette grille ?')) {
                    deleteGrid(store, g.id);
                    renderSudokuMenu(root);
                  }
                },
              }, '✕')))),
  );
}

export function renderSudokuGrid(root, id) {
  const grid = getGrid(store, id);
  if (!grid) {
    root.replaceChildren(
      h('a', { class: 'back', href: '#/sudoku' }, '‹ Sudoku'),
      h('p', { class: 'empty' }, 'Grille introuvable.'),
      h('a', { href: '#/sudoku' }, 'Retour aux grilles'));
    return;
  }

  const rerender = () => renderSudokuGrid(root, id);
  const cells = grid.puzzle.map((given, i) => {
    if (given) return h('div', { class: 'cell given' }, String(given));
    if (grid.solutionShown || grid.revealed.includes(i)) {
      return h('div', { class: 'cell revealed' }, String(grid.solution[i]));
    }
    return h('button', {
      class: 'cell empty-cell',
      'aria-label': `Indice ligne ${Math.floor(i / 9) + 1}, colonne ${(i % 9) + 1}`,
      onclick: () => { revealCell(store, id, i); rerender(); },
    });
  });

  root.replaceChildren(
    h('a', { class: 'back', href: '#/sudoku' }, '‹ Sudoku'),
    h('div', { class: 'header-row' },
      h('h1', {}, 'Sudoku'),
      h('span', { class: 'badge' }, LABELS[grid.difficulty] ?? grid.difficulty)),
    h('div', { class: 'board' }, cells),
    grid.solutionShown
      ? h('p', { class: 'hint' }, 'Voici la solution complète.')
      : h('p', { class: 'hint' }, 'Touche une case vide pour un indice.'),
    h('div', { class: 'actions' },
      !grid.solutionShown && h('button', {
        class: 'primary',
        onclick: () => {
          if (confirm('Afficher toute la solution ?')) { markSolutionShown(store, id); rerender(); }
        },
      }, 'Voir la solution')),
  );
}
