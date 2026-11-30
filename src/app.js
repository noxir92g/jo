import { renderHome } from './views/home.js';
import { renderSudokuMenu, renderSudokuGrid } from './views/sudoku.js';

const root = document.getElementById('app');

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [section, id] = hash.split('/');
  if (section === 'sudoku' && id) renderSudokuGrid(root, decodeURIComponent(id));
  else if (section === 'sudoku') renderSudokuMenu(root);
  else renderHome(root);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
