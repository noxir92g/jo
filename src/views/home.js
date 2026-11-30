import { h } from './dom.js';

// Add future features here.
export const MODULES = [
  { id: 'sudoku', title: 'Sudoku', emoji: '🧩', href: '#/sudoku' },
];

export function renderHome(root) {
  root.replaceChildren(
    h('h1', {}, 'JO'),
    h('p', { class: 'sub' }, 'Rien que pour toi ♡'),
    h('nav', { class: 'tiles' },
      MODULES.map((m) =>
        h('a', { class: 'tile', href: m.href },
          h('span', { class: 'emoji' }, m.emoji),
          h('span', { class: 'title' }, m.title)))),
  );
}
