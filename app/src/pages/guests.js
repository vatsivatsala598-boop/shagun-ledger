import { el, clear, guard } from '../dom.js';
import { buildForm, commit } from '../components/form.js';
import { renderTable } from '../components/list.js';
import { validateGuest, ENUMS } from '../validation.js';
import { confirmedHeadcount } from '../logic/guests.js';

// Fields of the add-guest form.
const FIELDS = [
  { name: 'name', label: 'Guest name' },
  { name: 'side', label: 'Side', options: ENUMS.side },
  { name: 'relation', label: 'Relation', options: ENUMS.relation },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'city', label: 'City' },
  { name: 'headcount', label: 'People coming', type: 'number' },
  { name: 'rsvp', label: 'RSVP', options: ENUMS.rsvp },
  { name: 'food', label: 'Food', options: ENUMS.food },
];

// Guest list with an add form and the confirmed headcount.
export function renderGuests(ctx) {
  const { state, save, root, refresh } = ctx;
  // Validation runs before anything is stored, and errors reach the user.
  const form = buildForm(FIELDS, (values) => guard(() => {
    state.guests.push(validateGuest(values));
    commit(ctx, 'Guest added');
  }), 'Add guest');
  // Columns shown in the guest table.
  const columns = [
    ['Name', (g) => g.name], ['Side', (g) => g.side], ['City', (g) => g.city],
    ['People', (g) => g.headcount], ['RSVP', (g) => g.rsvp], ['Food', (g) => g.food],
  ];
  // Redraw the page with the headcount, form and table.
  clear(root);
  root.append(
    el('h2', {}, 'Guests'),
    el('p', {}, `Confirmed headcount: ${confirmedHeadcount(state.guests)}`),
    form, renderTable(columns, state.guests),
  );
}
