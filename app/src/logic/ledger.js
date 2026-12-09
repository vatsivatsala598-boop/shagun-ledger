import { sumBy } from './math.js';

// Total money received and given across all entries.
export function ledgerTotals(entries) {
  const received = entries.filter((entry) => entry.direction === 'received');
  const given = entries.filter((entry) => entry.direction === 'given');
  return { received: sumBy(received, 'amount'), given: sumBy(given, 'amount') };
}

// Describes who is ahead in the exchange with one person.
function describeNet(net) {
  if (net > 0) return 'they gave more';
  if (net < 0) return 'we gave more';
  return 'even';
}

// Groups entries by person (case-insensitive) and computes each balance.
export function personBalances(entries) {
  const groups = new Map();
  for (const entry of entries) {
    const id = entry.personName.trim().toLowerCase();
    const current = groups.get(id) ?? { name: entry.personName, entries: [] };
    current.entries.push(entry);
    groups.set(id, current);
  }
  return [...groups.values()].map(({ name, entries: list }) => {
    const totals = ledgerTotals(list);
    const net = totals.received - totals.given;
    return { name, ...totals, net, status: describeNet(net) };
  });
}
