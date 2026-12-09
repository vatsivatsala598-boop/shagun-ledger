import { loadState, saveState } from './storage.js';
import { demoState } from './data/demo.js';
import { el, clear, toast } from './dom.js';
import { PAGES } from './pages/index.js';

// Starts from saved data, or demo data on the first visit.
function startState() {
  try {
    return loadState() ?? demoState();
  } catch (error) {
    toast(error.message, true);
    return demoState();
  }
}

// Load once at start so every page shares the same state object.
const state = startState();
const root = document.getElementById('page');
const nav = document.getElementById('nav');

// Saves the state and reports storage problems instead of hiding them.
function save() {
  try {
    saveState(state);
  } catch (error) {
    toast(error.message, true);
  }
}

// Draws the page named in the URL hash, falling back to the dashboard.
// Page renderers receive one context object so they stay easy to test.
function render() {
  const route = location.hash.slice(2) in PAGES ? location.hash.slice(2) : 'dashboard';
  PAGES[route][1]({ state, save, root, refresh: render });
  // Rebuild the navigation so the current page is marked for screen readers.
  clear(nav);
  for (const [name, [label]] of Object.entries(PAGES)) {
    const link = el('a', { href: `#/${name}` }, label);
    if (name === route) link.setAttribute('aria-current', 'page');
    nav.append(link);
  }
}

// Re-render whenever the hash changes, then draw the first page.
window.addEventListener('hashchange', render);
render();
