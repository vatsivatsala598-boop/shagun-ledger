import { el, toast } from '../dom.js';

// Creates a select for fixed options, or an input for free values.
function makeInput(field) {
  if (field.options) {
    const select = el('select', { name: field.name });
    for (const option of field.options) select.append(el('option', { value: option }, option));
    return select;
  }
  // Every free input is required so empty values never reach validation.
  const attrs = { name: field.name, type: field.type ?? 'text', required: 'required' };
  return el('input', field.step ? { ...attrs, step: field.step } : attrs);
}

// Builds a labelled form from field descriptions and hands raw values to onSubmit.
export function buildForm(fields, onSubmit, label = 'Save') {
  const inputs = fields.map((field) => ({ field, input: makeInput(field) }));
  const rows = inputs.map(({ field, input }) => el('label', {}, field.label, input));
  const form = el('form', { class: 'card' }, ...rows, el('button', { type: 'submit' }, label));
  // Stop the browser reload and collect values by field name.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(inputs.map(({ field, input }) => [field.name, input.value]));
    onSubmit(values);
  });
  return form;
}

// Persists the change, tells the user, and redraws; shared by every page form.
export function commit({ save, refresh }, message) {
  save();
  toast(message);
  refresh();
}
