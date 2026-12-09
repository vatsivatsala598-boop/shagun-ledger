import { el, clear, guard } from '../dom.js';
import { buildForm, commit } from '../components/form.js';
import { renderTable } from '../components/list.js';
import { validateEntry, ENUMS } from '../validation.js';
import { personBalances, ledgerTotals } from '../logic/ledger.js';

// Fields of the gift entry form.
const FIELDS = [
  { name: 'personName', label: 'Person or family' },
  { name: 'direction', label: 'Direction', options: ENUMS.direction },
  { name: 'amount', label: 'Amount in rupees', type: 'number' },
  { name: 'eventType', label: 'Function', options: ENUMS.eventType },
  { name: 'date', label: 'Date', type: 'date' },
];

// Shagun ledger: add entries and see who is ahead with each person.
export function renderLedger(ctx) {
  const { state, save, root, refresh } = ctx;
  // Totals are computed from the saved entries on every draw.
  const totals = ledgerTotals(state.entries);
  const form = buildForm(FIELDS, (values) => guard(() => {
    state.entries.push(validateEntry(values));
    commit(ctx, 'Entry saved');
  }), 'Save entry');
  // Balance column tells the family who is ahead with each person.
  const columns = [
    ['Person', (p) => p.name], ['Received ₹', (p) => p.received],
    ['Given ₹', (p) => p.given], ['Balance', (p) => p.status],
  ];
  // Redraw the page with totals, form and balances.
  clear(root);
  root.append(
    el('h2', {}, 'Shagun and gifts'),
    el('p', {}, `Received ₹${totals.received} · Given ₹${totals.given}`),
    form, renderTable(columns, personBalances(state.entries)),
  );
}
