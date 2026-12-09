import { ValidationError } from './errors.js';

// Allowed values for every enumerated field, kept in one place.
export const ENUMS = {
  side: ['bride', 'groom'],
  rsvp: ['yes', 'no', 'maybe'],
  food: ['veg', 'non-veg', 'jain'],
  direction: ['received', 'given'],
  eventType: ['wedding', 'engagement', 'housewarming', 'naming', 'birthday', 'other'],
  level: ['low', 'medium', 'high'],
  relation: ['close', 'relative', 'friend', 'colleague'],
};

// Names must be real text of a sensible length.
export function validateName(value) {
  const text = String(value ?? '').trim();
  if (text.length < 2 || text.length > 60) {
    throw new ValidationError('Name must be 2 to 60 characters long');
  }
  return text;
}

// Money must be a finite number; zero is allowed only when asked for.
export function validateAmount(value, allowZero = false) {
  const amount = Number(value);
  const tooSmall = allowZero ? amount < 0 : amount <= 0;
  if (!Number.isFinite(amount) || tooSmall) {
    throw new ValidationError('Amount must be a positive number');
  }
  return amount;
}

// Indian mobile numbers have 10 digits and start with 6, 7, 8 or 9.
export function validatePhone(value) {
  const phone = String(value ?? '').trim();
  if (!/^[6-9]\d{9}$/.test(phone)) {
    throw new ValidationError('Phone must be a 10 digit Indian mobile number');
  }
  return phone;
}

// Dates are yyyy-mm-dd; the round trip rejects impossible days like Feb 30.
export function validateDate(value) {
  const text = String(value ?? '');
  const parsed = new Date(`${text}T00:00:00Z`);
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(parsed.getTime());
  if (!valid || parsed.toISOString().slice(0, 10) !== text) {
    throw new ValidationError('Date must be a real date like 2026-12-09');
  }
  return text;
}

// A value must be one of the allowed options for its field.
export function validateEnum(field, value) {
  if (!ENUMS[field]?.includes(value)) {
    throw new ValidationError(`Invalid ${field}: ${value}`);
  }
  return value;
}

// Headcount is a whole number between 1 and 20 per invitation.
export function validateCount(value) {
  const count = Number(value);
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    throw new ValidationError('Headcount must be a whole number from 1 to 20');
  }
  return count;
}

// Builds a clean guest record from raw form values.
export function validateGuest(raw) {
  return {
    id: crypto.randomUUID(),
    name: validateName(raw.name),
    side: validateEnum('side', raw.side),
    relation: validateEnum('relation', raw.relation),
    phone: validatePhone(raw.phone),
    city: validateName(raw.city),
    headcount: validateCount(raw.headcount),
    rsvp: validateEnum('rsvp', raw.rsvp),
    food: validateEnum('food', raw.food),
  };
}

// Builds a clean gift ledger entry from raw form values.
export function validateEntry(raw) {
  return {
    id: crypto.randomUUID(),
    personName: validateName(raw.personName),
    direction: validateEnum('direction', raw.direction),
    amount: validateAmount(raw.amount),
    eventType: validateEnum('eventType', raw.eventType),
    date: validateDate(raw.date),
  };
}

// Builds a clean budget line; actual spend may still be zero.
export function validateBudgetItem(raw) {
  return {
    id: crypto.randomUUID(),
    category: validateName(raw.category),
    planned: validateAmount(raw.planned),
    actual: validateAmount(raw.actual, true),
  };
}
