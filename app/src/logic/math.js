// Sums one numeric field over a list; shared by ledger and budget logic.
export function sumBy(items, field) {
  return items.reduce((total, item) => total + item[field], 0);
}

// Whole-number percentage, safe when the whole is zero.
export function percent(part, whole) {
  return whole > 0 ? Math.round((part * 100) / whole) : 0;
}
