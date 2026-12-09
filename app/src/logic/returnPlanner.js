// Traditional auspicious gift amounts: every step ends in 1.
const LADDER = [101, 201, 501, 1001, 1501, 2101, 3101, 5101, 11001, 21001, 51001];

// How weighty each kind of function is, used to scale a return gift.
export const WEIGHT = {
  wedding: 1, engagement: 0.8, housewarming: 0.7, naming: 0.5, birthday: 0.5, other: 0.5,
};

// Starting amounts when we have no history with the person.
const DEFAULTS = {
  close: { low: 2101, medium: 3101, high: 5101 },
  relative: { low: 1001, medium: 2101, high: 3101 },
  friend: { low: 501, medium: 1001, high: 2101 },
  colleague: { low: 201, medium: 501, high: 1001 },
};

// Rounds up to the next auspicious amount; above the ladder, steps of 10,000 plus 1.
export function roundUpAuspicious(amount) {
  const hit = LADDER.find((step) => step >= amount);
  if (hit) return hit;
  return Math.ceil((amount - 1) / 10000) * 10000 + 1;
}

// The past gift, scaled up when today's event is weightier than theirs was.
function scaledGift(entry, eventType) {
  const ratio = WEIGHT[eventType] / WEIGHT[entry.eventType];
  return entry.amount * Math.max(1, ratio);
}

// Chooses the return amount; it is never below what they gave us.
export function suggestAmount({ history, eventType, relation, level }) {
  const received = history.filter((entry) => entry.direction === 'received');
  if (received.length === 0) {
    const row = DEFAULTS[relation] ?? DEFAULTS.friend;
    return row[level] ?? row.medium;
  }
  const base = Math.max(...received.map((entry) => scaledGift(entry, eventType)));
  return roundUpAuspicious(base);
}

// Message templates per language; no network or AI is involved.
const TEMPLATES = {
  en: {
    reason: (name, amount) => `Based on your past exchange with ${name}, ₹${amount} is a fitting return.`,
    greeting: (name) => `Dear ${name}, warm wishes on your special day. May your joy multiply!`,
  },
  kn: {
    reason: (name, amount) => `${name} ಅವರೊಂದಿಗಿನ ಹಿಂದಿನ ವಿನಿಮಯದ ಆಧಾರದ ಮೇಲೆ ₹${amount} ಸೂಕ್ತ.`,
    greeting: (name) => `ಪ್ರೀತಿಯ ${name}, ನಿಮ್ಮ ಶುಭ ದಿನಕ್ಕೆ ಹೃತ್ಪೂರ್ವಕ ಶುಭಾಶಯಗಳು!`,
  },
  hi: {
    reason: (name, amount) => `${name} के साथ पिछले लेन-देन के आधार पर ₹${amount} उचित है।`,
    greeting: (name) => `प्रिय ${name}, आपके शुभ अवसर पर हार्दिक शुभकामनाएँ!`,
  },
};

// Writes the short reason and greeting in the chosen language.
export function buildAdvice(name, amount, language = 'en') {
  const text = TEMPLATES[language] ?? TEMPLATES.en;
  return { reason: text.reason(name, amount), greeting: text.greeting(name) };
}

// A WhatsApp share link with the message safely encoded.
export function whatsappLink(message) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
