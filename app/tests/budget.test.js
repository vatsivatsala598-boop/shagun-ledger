import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarise, overspent } from '../src/logic/budget.js';

// Decor is over plan; catering is under plan.
const items = [
  { category: 'Decor', planned: 50000, actual: 60000 },
  { category: 'Catering', planned: 150000, actual: 90000 },
];

// Checks that this holds: summarises planned, actual and percent used.
test('summarises planned, actual and percent used', () => {
  assert.deepEqual(summarise(items), { planned: 200000, actual: 150000, used: 75 });
});

// Checks that this holds: flags only the overspent categories.
test('flags only the overspent categories', () => {
  assert.deepEqual(overspent(items).map((item) => item.category), ['Decor']);
});

// Checks that this holds: an empty budget is zero percent used.
test('an empty budget is zero percent used', () => {
  assert.equal(summarise([]).used, 0);
});
