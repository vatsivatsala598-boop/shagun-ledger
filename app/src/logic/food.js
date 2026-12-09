// Portion per person for each kind of dish (grams, pieces or millilitres).
export const PORTIONS = { rice: 150, curry: 120, sweet: 2, drink: 250 };

// Menu shown on the food page.
export const DISHES = [
  { name: 'Jeera rice', portion: 'rice', unit: 'g' },
  { name: 'Paneer curry', portion: 'curry', unit: 'g' },
  { name: 'Gulab jamun', portion: 'sweet', unit: 'pieces' },
  { name: 'Buttermilk', portion: 'drink', unit: 'ml' },
];

// Confirmed headcount split by food preference; only RSVP "yes" counts.
export function headcountByFood(guests) {
  const counts = { veg: 0, 'non-veg': 0, jain: 0 };
  for (const guest of guests.filter((item) => item.rsvp === 'yes')) {
    counts[guest.food] += guest.headcount;
  }
  return counts;
}

// Quantity with a 10% buffer; integer maths avoids floating point drift.
export function quantityFor(portionKey, headcount) {
  return Math.ceil((PORTIONS[portionKey] * headcount * 110) / 100);
}

// Estimated catering cost for the confirmed headcount.
export function estimateCost(headcount, plateCost) {
  return headcount * plateCost;
}
