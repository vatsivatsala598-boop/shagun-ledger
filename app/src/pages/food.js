import { el, clear, guard } from '../dom.js';
import { buildForm, commit } from '../components/form.js';
import { renderTable } from '../components/list.js';
import { validateAmount } from '../validation.js';
import { DISHES, headcountByFood, quantityFor, estimateCost } from '../logic/food.js';

// Food planning: headcount by preference, dish quantities and cost.
export function renderFood(ctx) {
  const { state, root } = ctx;
  // Only guests who replied yes are counted for catering.
  const counts = headcountByFood(state.guests);
  const total = counts.veg + counts['non-veg'] + counts.jain;
  const form = buildForm([{ name: 'plate', label: 'Cost per plate (₹)', type: 'number' }], (values) => guard(() => {
    state.platePrice = validateAmount(values.plate);
    commit(ctx, 'Plate cost updated');
  }), 'Update cost');
  // Quantities scale with the total confirmed headcount.
  const columns = [
    ['Dish', (d) => d.name],
    ['Quantity (with 10% buffer)', (d) => `${quantityFor(d.portion, total)} ${d.unit}`],
  ];
  // Show the headcount split first, because it drives every number below.
  clear(root);
  root.append(
    el('h2', {}, 'Food'),
    el('p', {}, `Veg ${counts.veg} · Non-veg ${counts['non-veg']} · Jain ${counts.jain} · Total ${total}`),
    el('p', {}, `Estimated catering cost: ₹${estimateCost(total, state.platePrice)}`),
    form, renderTable(columns, DISHES),
  );
}
