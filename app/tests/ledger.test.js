import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ledgerTotals, personBalances } from '../src/logic/ledger.js';

// Small fixture: Ravi gave us more, Sita is even, Kiran we gave more.
const entries = [
  { personName: 'Ravi', direction: 'received', amount: 2101 },
  { personName: 'ravi', direction: 'given', amount: 1001 },
  { personName: 'Sita', direction: 'received', amount: 501 },
  { personName: 'Sita', direction: 'given', amount: 501 },
  { personName: 'Kiran', direction: 'given', amount: 1001 },
];

// Checks that this holds: totals received and given.
test('totals received and given', () => {
  assert.deepEqual(ledgerTotals(entries), { received: 2602, given: 2503 });
});

// Checks that this holds: groups names case-insensitively and finds who is ahead.
test('groups names case-insensitively and finds who is ahead', () => {
  const ravi = personBalances(entries).find((row) => row.name === 'Ravi');
  assert.equal(ravi.net, 1100);
  assert.equal(ravi.status, 'they gave more');
});

// Checks that this holds: reports even and we-gave-more balances.
test('reports even and we-gave-more balances', () => {
  const rows = personBalances(entries);
  assert.equal(rows.find((row) => row.name === 'Sita').status, 'even');
  assert.equal(rows.find((row) => row.name === 'Kiran').status, 'we gave more');
});
