import { h } from './dom.js';

// Add future features here. `color`: yellow | orange | blue.
export const MODULES = [
  { id: 'sudoku', title: 'Sudoku', text: 'Une grille pour ton plateau en argile', color: 'yellow', href: '#/sudoku', art: 'grid' },
];

const svg = (markup) => {
  const span = document.createElement('span');
  span.className = 'art';
  span.innerHTML = markup;
  return span;
};

const ART = {
  grid: () => svg(`<svg viewBox="0 0 120 120" aria-hidden="true">
    <path class="blob" d="M60 108C22 86 6 62 14 40c7-20 33-24 46-6 13-18 39-14 46 6 8 22-8 46-46 68z"/>
    <g class="mini">${[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) =>
      `<rect x="${34 + c * 18}" y="${30 + r * 18}" width="16" height="16" rx="4"/>`)).join('')}</g>
    <text x="42" y="38" class="d">7</text><text x="78" y="56" class="d">3</text><text x="60" y="74" class="d">9</text>
  </svg>`),
  soon: () => svg(`<svg viewBox="0 0 120 120" aria-hidden="true">
    <path class="star" d="M60 10c4 30 20 46 50 50-30 4-46 20-50 50-4-30-20-46-50-50 30-4 46-20 50-50z"/>
  </svg>`),
};

export function renderHome(root) {
  root.replaceChildren(
    h('header', { class: 'hero' },
      h('h1', { class: 'display' }, 'JO'),
      h('p', { class: 'lead' }, 'Un petit coin rien que pour toi. Des grilles pour ton sudoku en argile, et bientôt d’autres surprises.')),
    h('nav', { class: 'tiles' },
      MODULES.map((m) =>
        h('a', { class: `tile tile-${m.color}`, href: m.href },
          ART[m.art](),
          h('span', { class: 'tile-title' }, m.title),
          h('span', { class: 'tile-text' }, m.text),
          h('span', { class: 'pill' }, 'Ouvrir →'))),
      h('div', { class: 'tile tile-blue tile-soon', 'aria-disabled': 'true' },
        ART.soon(),
        h('span', { class: 'tile-title' }, 'Bientôt'),
        h('span', { class: 'tile-text' }, 'D’autres surprises arrivent…'))),
    h('footer', { class: 'foot' }, 'fait avec ♥'),
  );
}
