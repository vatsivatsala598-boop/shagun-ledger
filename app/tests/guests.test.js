import { test } from 'node:test';
import assert from 'node:assert/strict';
import { confirmedHeadcount, filterGuests, rsvpSummary } from '../src/logic/guests.js';

// Three guests with different sides and replies.
const guests = [
  { name: 'Asha', city: 'Mysuru', side: 'bride', rsvp: 'yes', headcount: 3 },
  { name: 'Bhaskar', city: 'Hubballi', side: 'groom', rsvp: 'no', headcount: 2 },
  { name: 'Chitra', city: 'Mysuru', side: 'groom', rsvp: 'maybe', headcount: 1 },
];

// Checks that this holds: counts only confirmed guests in the headcount.
test('counts only confirmed guests in the headcount', () => {
  assert.equal(confirmedHeadcount(guests), 3);
});

// Checks that this holds: searches by city and filters by side.
test('searches by city and filters by side', () => {
  const result = filterGuests(guests, { query: 'mysuru', side: 'groom' });
  assert.deepEqual(result.map((guest) => guest.name), ['Chitra']);
});

// Checks that this holds: summarises RSVP answers.
test('summarises RSVP answers', () => {
  assert.deepEqual(rsvpSummary(guests), { yes: 1, no: 1, maybe: 1 });
});
