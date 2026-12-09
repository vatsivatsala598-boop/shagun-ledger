// Confirmed headcount: guests who replied yes, counted with their party size.
export function confirmedHeadcount(guests) {
  return guests
    .filter((guest) => guest.rsvp === 'yes')
    .reduce((total, guest) => total + guest.headcount, 0);
}

// Search by name or city, and filter by side or RSVP; empty filters match all.
export function filterGuests(guests, { query = '', side = '', rsvp = '' } = {}) {
  const needle = query.trim().toLowerCase();
  return guests.filter((guest) => {
    const text = `${guest.name} ${guest.city}`.toLowerCase();
    return text.includes(needle)
      && (side === '' || guest.side === side)
      && (rsvp === '' || guest.rsvp === rsvp);
  });
}

// Counts of guests for each RSVP answer.
export function rsvpSummary(guests) {
  const summary = { yes: 0, no: 0, maybe: 0 };
  for (const guest of guests) summary[guest.rsvp] += 1;
  return summary;
}
