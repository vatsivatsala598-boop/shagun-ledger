import { el, clear, guard } from '../dom.js';
import { buildForm, commit } from '../components/form.js';
import { renderTable } from '../components/list.js';
import { validateBudgetItem } from '../validation.js';
import { summarise, overspent } from '../logic/budget.js';
import { percent } from '../logic/math.js';

// Fields of the budget line form.
const FIELDS = [
  { name: 'category', label: 'Category' },
  { name: 'planned', label: 'Planned (₹)', type: 'number' },
  { name: 'actual', label: 'Spent so far (₹)', type: 'number' },
];

// A bar whose width shows how much of the plan is spent.
function bar(item) {
  // Cap the bar at 100% so overspending does not break the layout.
  const width = Math.min(100, percent(item.actual, item.planned));
  const fill = el('div', { class: item.actual > item.planned ? 'fill over' : 'fill' });
  fill.style.width = `${width}%`;
  return el('div', { class: 'bar' }, fill);
}

// Budget page: planned vs actual, with a warning for overspent lines.
export function renderBudget(ctx) {
  const { state, root } = ctx;
  const total = summarise(state.budget);
  // Names of categories that have gone beyond their plan.
  const late = overspent(state.budget).map((item) => item.category);
  const form = buildForm(FIELDS, (values) => guard(() => {
    state.budget.push(validateBudgetItem(values));
    commit(ctx, 'Budget line added');
  }), 'Add line');
  const columns = [
    ['Category', (i) => i.category], ['Planned ₹', (i) => i.planned], ['Spent ₹', (i) => i.actual],
  ];
  clear(root);
  root.append(el('h2', {}, 'Budget'), el('p', {}, `Spent ₹${total.actual} of ₹${total.planned} (${total.used}%)`));
  if (late.length > 0) root.append(el('p', { class: 'warn' }, `Over budget: ${late.join(', ')}`));
  // The table gives exact numbers and the bars give a quick visual check.
  root.append(form, renderTable(columns, state.budget), ...state.budget.map(bar));
}
