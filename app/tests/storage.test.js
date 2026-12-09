import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadState, saveState } from '../src/storage.js';
import { StorageError } from '../src/errors.js';

// In-memory stand-in for localStorage.
function fakeStore(initial = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem: (_name, text) => { value = text; },
  };
}

// Checks that this holds: returns null when nothing is saved.
test('returns null when nothing is saved', () => {
  assert.equal(loadState(fakeStore()), null);
});

// Checks that this holds: round-trips saved state.
test('round-trips saved state', () => {
  const store = fakeStore();
  saveState({ guests: [1, 2] }, store);
  assert.deepEqual(loadState(store), { guests: [1, 2] });
});

// Checks that this holds: corrupt data raises a StorageError.
test('corrupt data raises a StorageError', () => {
  assert.throws(() => loadState(fakeStore('{broken')), StorageError);
});

// Checks that this holds: a failing store raises a StorageError on save.
test('a failing store raises a StorageError on save', () => {
  const full = { getItem: () => null, setItem: () => { throw new Error('quota'); } };
  assert.throws(() => saveState({}, full), StorageError);
});
