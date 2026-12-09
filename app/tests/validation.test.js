import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateName, validateAmount, validatePhone, validateDate, validateEnum,
  validateCount, validateGuest, validateEntry,
} from '../src/validation.js';
import { ValidationError } from '../src/errors.js';

// Shared valid raw guest used by several tests below.
const rawGuest = {
  name: 'Asha Rao', side: 'bride', relation: 'friend', phone: '9876543210',
  city: 'Mysuru', headcount: '3', rsvp: 'yes', food: 'veg',
};

// Checks that this holds: rejects an empty name.
test('rejects an empty name', () => {
  assert.throws(() => validateName('  '), ValidationError);
});

// Checks that this holds: trims a valid name.
test('trims a valid name', () => {
  assert.equal(validateName('  Asha  '), 'Asha');
});

// Checks that this holds: rejects a negative amount.
test('rejects a negative amount', () => {
  assert.throws(() => validateAmount(-5), /positive/);
});

// Checks that this holds: allows zero only when requested.
test('allows zero only when requested', () => {
  assert.equal(validateAmount(0, true), 0);
  assert.throws(() => validateAmount(0), ValidationError);
});

// Checks that this holds: rejects a short phone number.
test('rejects a short phone number', () => {
  assert.throws(() => validatePhone('12345'), ValidationError);
});

// Checks that this holds: rejects an impossible date.
test('rejects an impossible date', () => {
  assert.throws(() => validateDate('2026-02-30'), ValidationError);
});

// Checks that this holds: accepts a real date.
test('accepts a real date', () => {
  assert.equal(validateDate('2026-12-09'), '2026-12-09');
});

// Checks that this holds: rejects an invalid enum value.
test('rejects an invalid enum value', () => {
  assert.throws(() => validateEnum('rsvp', 'perhaps'), /Invalid rsvp/);
});

// Checks that this holds: rejects a headcount of zero.
test('rejects a headcount of zero', () => {
  assert.throws(() => validateCount(0), ValidationError);
});

// Checks that this holds: builds a clean guest with an id and numeric headcount.
test('builds a clean guest with an id and numeric headcount', () => {
  const guest = validateGuest(rawGuest);
  assert.equal(guest.headcount, 3);
  assert.equal(typeof guest.id, 'string');
});

// Checks that this holds: builds a ledger entry and rejects a bad amount.
test('builds a ledger entry and rejects a bad amount', () => {
  const raw = { personName: 'Ravi', direction: 'received', amount: '501', eventType: 'wedding', date: '2026-01-05' };
  assert.equal(validateEntry(raw).amount, 501);
  assert.throws(() => validateEntry({ ...raw, amount: 'abc' }), ValidationError);
});
