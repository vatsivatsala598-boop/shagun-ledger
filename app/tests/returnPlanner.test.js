import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  roundUpAuspicious, suggestAmount, buildAdvice, whatsappLink,
} from '../src/logic/returnPlanner.js';

// Helper to build a history entry with sensible defaults.
const gift = (amount, eventType = 'wedding', direction = 'received') => ({
  amount, eventType, direction, personName: 'Ravi',
});

// Checks that this holds: rounds 450 up to 501.
test('rounds 450 up to 501', () => {
  assert.equal(roundUpAuspicious(450), 501);
});

// Checks that this holds: keeps an already auspicious amount unchanged.
test('keeps an already auspicious amount unchanged', () => {
  assert.equal(roundUpAuspicious(2101), 2101);
});

// Checks that this holds: rounds 1200 up to 1501.
test('rounds 1200 up to 1501', () => {
  assert.equal(roundUpAuspicious(1200), 1501);
});

// Checks that this holds: rounds beyond the ladder in steps of 10000 plus 1.
test('rounds beyond the ladder in steps of 10000 plus 1', () => {
  assert.equal(roundUpAuspicious(60000), 60001);
});

// Checks that this holds: never suggests less than the past gift.
test('never suggests less than the past gift', () => {
  const amount = suggestAmount({ history: [gift(2101)], eventType: 'wedding', level: 'low' });
  assert.equal(amount, 2101);
});

// Checks that this holds: scales up when our event is weightier than theirs was.
test('scales up when our event is weightier than theirs was', () => {
  const history = [gift(1000, 'birthday')];
  assert.equal(suggestAmount({ history, eventType: 'wedding', level: 'low' }), 2101);
});

// Checks that this holds: uses the largest past gift as the base.
test('uses the largest past gift as the base', () => {
  const history = [gift(501), gift(1001)];
  assert.equal(suggestAmount({ history, eventType: 'wedding', level: 'low' }), 1001);
});

// Checks that this holds: ignores gifts we gave when looking for a base.
test('ignores gifts we gave when looking for a base', () => {
  const history = [gift(5000, 'wedding', 'given')];
  const amount = suggestAmount({ history, eventType: 'wedding', relation: 'friend', level: 'low' });
  assert.equal(amount, 501);
});

// Checks that this holds: defaults by relation and level when there is no history.
test('defaults by relation and level when there is no history', () => {
  const amount = suggestAmount({ history: [], eventType: 'wedding', relation: 'close', level: 'high' });
  assert.equal(amount, 5101);
});

// Checks that this holds: falls back to the friend row for an unknown relation.
test('falls back to the friend row for an unknown relation', () => {
  const amount = suggestAmount({ history: [], eventType: 'wedding', relation: 'x', level: 'medium' });
  assert.equal(amount, 1001);
});

// Checks that this holds: advice mentions the amount in every language.
test('advice mentions the amount in every language', () => {
  for (const language of ['en', 'kn', 'hi']) {
    assert.match(buildAdvice('Ravi', 2101, language).reason, /2101/);
  }
});

// Checks that this holds: unknown language falls back to English.
test('unknown language falls back to English', () => {
  assert.match(buildAdvice('Ravi', 501, 'zz').greeting, /Dear Ravi/);
});

// Checks that this holds: whatsapp link encodes the message.
test('whatsapp link encodes the message', () => {
  assert.equal(whatsappLink('a b'), 'https://wa.me/?text=a%20b');
});
