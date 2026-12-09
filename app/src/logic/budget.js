import { sumBy, percent } from './math.js';

// Planned and actual totals plus the share of the plan already spent.
export function summarise(items) {
  const planned = sumBy(items, 'planned');
  const actual = sumBy(items, 'actual');
  return { planned, actual, used: percent(actual, planned) };
}

// Lines where spending has gone beyond the plan.
export function overspent(items) {
  return items.filter((item) => item.actual > item.planned);
}
