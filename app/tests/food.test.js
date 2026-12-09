import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headcountByFood, quantityFor, estimateCost } from '../src/logic/food.js';

// Guests with mixed RSVPs and food choices.
const guests = [
  { rsvp: 'yes', food: 'veg', headcount: 4 },
  { rsvp: 'yes', food: 'non-veg', headcount: 2 },
  { rsvp: 'maybe', food: 'veg', headcount: 9 },
  { rsvp: 'yes', food: 'jain', headcount: 1 },
];

// Checks that this holds: splits confirmed headcount by food type.
test('splits confirmed headcount by food type', () => {
  assert.deepEqual(headcountByFood(guests), { veg: 4, 'non-veg': 2, jain: 1 });
});

// Checks that this holds: adds a 10 percent buffer to rice for 100 people.
test('adds a 10 percent buffer to rice for 100 people', () => {
  assert.equal(quantityFor('rice', 100), 16500);
});

// Checks that this holds: rounds sweets up to whole pieces.
test('rounds sweets up to whole pieces', () => {
  assert.equal(quantityFor('sweet', 7), 16);
});

// Checks that this holds: estimates catering cost per plate.
test('estimates catering cost per plate', () => {
  assert.equal(estimateCost(120, 450), 54000);
});
