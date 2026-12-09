import { el } from '../dom.js';

// Renders rows as a table; columns are [heading, rowToText] pairs.
export function renderTable(columns, rows) {
  const head = el('tr', {}, ...columns.map(([title]) => el('th', {}, title)));
  const body = rows.map((row) => el('tr', {}, ...columns.map(([, read]) => el('td', {}, String(read(row))))));
  if (rows.length === 0) {
    body.push(el('tr', {}, el('td', { colspan: columns.length }, 'Nothing here yet. Add the first entry above.')));
  }
  return el('div', { class: 'scroll' }, el('table', {}, el('thead', {}, head), el('tbody', {}, ...body)));
}

// A small labelled number tile used on the dashboard.
export function stat(label, value) {
  return el('div', { class: 'stat' }, el('strong', {}, String(value)), el('span', {}, label));
}
