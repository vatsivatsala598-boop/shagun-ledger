// Builds one demo guest; ids come from the platform generator.
const guest = (name, side, relation, city, headcount, rsvp, food, phone) => ({
  id: crypto.randomUUID(), name, side, relation, city, headcount, rsvp, food, phone,
});

// Builds one demo ledger entry.
const entry = (personName, direction, amount, eventType, date) => ({
  id: crypto.randomUUID(), personName, direction, amount, eventType, date,
});

// Sample data loaded only when the device has nothing saved yet.
export function demoState() {
  return {
    guests: [
      guest('Asha Rao', 'bride', 'close', 'Mysuru', 4, 'yes', 'veg', '9876543210'),
      guest('Bhaskar Gowda', 'groom', 'relative', 'Hubballi', 3, 'yes', 'non-veg', '9845012345'),
      guest('Chitra Nair', 'bride', 'friend', 'Kochi', 2, 'maybe', 'veg', '9740011223'),
      guest('Deepak Shetty', 'groom', 'colleague', 'Mangaluru', 1, 'no', 'jain', '9900112233'),
      guest('Esha Patil', 'bride', 'relative', 'Pune', 5, 'yes', 'jain', '9823456789'),
      guest('Farhan Ali', 'groom', 'friend', 'Bengaluru', 2, 'yes', 'non-veg', '9611223344'),
    ],
    // Gifts exchanged earlier, so the planner has history to work with.
    entries: [
      entry('Asha Rao', 'received', 2101, 'wedding', '2024-02-10'),
      entry('Asha Rao', 'given', 1001, 'birthday', '2025-05-03'),
      entry('Bhaskar Gowda', 'received', 5101, 'wedding', '2023-11-19'),
      entry('Chitra Nair', 'given', 1001, 'housewarming', '2025-08-21'),
      entry('Farhan Ali', 'received', 501, 'naming', '2025-01-12'),
      entry('Esha Patil', 'given', 2101, 'engagement', '2024-09-14'),
    ],
    // Budget lines; venue is deliberately over plan to show the warning.
    budget: [
      { id: crypto.randomUUID(), category: 'Venue', planned: 300000, actual: 320000 },
      { id: crypto.randomUUID(), category: 'Catering', planned: 250000, actual: 180000 },
      { id: crypto.randomUUID(), category: 'Decoration', planned: 80000, actual: 60000 },
    ],
    platePrice: 450,
  };
}
