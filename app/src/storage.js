import { StorageError } from './errors.js';

// One namespaced slot in localStorage holds the whole app state.
const STORAGE_NAME = 'shagun-ledger:v1';

// Reads saved state; returns null when nothing has been saved yet.
export function loadState(store = globalThis.localStorage) {
  try {
    const raw = store.getItem(STORAGE_NAME);
    return raw ? JSON.parse(raw) : null;
  } catch (cause) {
    throw new StorageError('Could not read saved data', { cause });
  }
}

// Writes the state; quota or privacy-mode failures become a StorageError.
export function saveState(state, store = globalThis.localStorage) {
  try {
    store.setItem(STORAGE_NAME, JSON.stringify(state));
  } catch (cause) {
    throw new StorageError('Could not save data on this device', { cause });
  }
}
