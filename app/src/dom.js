import { ValidationError, StorageError } from './errors.js';

// Creates an element; strings become text nodes, so nothing is parsed as markup.
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
    else node.setAttribute(name, value);
  }
  node.append(...children);
  return node;
}

// Removes every child of a node.
export function clear(node) {
  node.replaceChildren();
}

// Shows a short message that removes itself after a few seconds.
export function toast(message, isError = false) {
  const note = el('div', { class: isError ? 'toast error' : 'toast', role: 'status' }, message);
  document.body.append(note);
  setTimeout(() => note.remove(), 3500);
}

// Runs an action and shows known errors to the user; unknown errors are rethrown.
export function guard(action) {
  try {
    action();
  } catch (error) {
    if (error instanceof ValidationError || error instanceof StorageError) {
      toast(error.message, true);
      return;
    }
    throw error;
  }
}
