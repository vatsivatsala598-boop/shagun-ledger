import { el, clear } from '../dom.js';
import { stat } from '../components/list.js';
import { confirmedHeadcount, rsvpSummary } from '../logic/guests.js';
import { ledgerTotals } from '../logic/ledger.js';
import { summarise } from '../logic/budget.js';

// Home screen: the numbers a family checks first.
export function renderDashboard({ state, root }) {
  // Pull every figure from the logic layer so the page only displays.
  const rsvp = rsvpSummary(state.guests);
  const money = ledgerTotals(state.entries);
  const budget = summarise(state.budget);
  // Replace the previous page content before drawing the new one.
  clear(root);
  root.append(
    el('h2', {}, 'Wedding overview'),
    el('div', { class: 'stats' },
      stat('guests confirmed', confirmedHeadcount(state.guests)),
      stat('replied yes', rsvp.yes),
      stat('still maybe', rsvp.maybe),
      stat('shagun received (₹)', money.received),
      stat('shagun given (₹)', money.given),
      stat('budget used (%)', budget.used)),
  );
}
