import { el, clear, toast, guard } from '../dom.js';
import { buildForm } from '../components/form.js';
import { validateName, validateEnum, ENUMS } from '../validation.js';
import { suggestAmount, buildAdvice, whatsappLink } from '../logic/returnPlanner.js';

// Fields of the planner form; language codes match the message templates.
const FIELDS = [
  { name: 'name', label: 'Whose function are you attending?' },
  { name: 'eventType', label: 'Function', options: ENUMS.eventType },
  { name: 'relation', label: 'Relation', options: ENUMS.relation },
  { name: 'level', label: 'Budget level', options: ENUMS.level },
  { name: 'language', label: 'Message language', options: ['en', 'kn', 'hi'] },
];

// Copies the greeting and tells the user whether it worked.
function copyText(text) {
  navigator.clipboard.writeText(text)
    .then(() => toast('Copied'))
    .catch(() => toast('Could not copy on this browser', true));
}

// Return planner: suggests an auspicious amount from the shared history.
export function renderPlanner({ state, root }) {
  const result = el('div', { class: 'card', 'aria-live': 'polite' });
  const form = buildForm(FIELDS, (values) => guard(() => {
    const name = validateName(values.name);
    const eventType = validateEnum('eventType', values.eventType);
    // Match the typed name to past entries ignoring case and spaces.
    const history = state.entries.filter(
      (item) => item.personName.trim().toLowerCase() === name.toLowerCase(),
    );
    const amount = suggestAmount({ history, eventType, relation: values.relation, level: values.level });
    const advice = buildAdvice(name, amount, values.language);
    const message = `${advice.greeting} ₹${amount}`;
    // Show the amount, the reason and the ready-to-send greeting.
    clear(result);
    result.append(
      el('h3', {}, `Suggested: ₹${amount}`), el('p', {}, advice.reason), el('p', {}, advice.greeting),
      el('button', { type: 'button', onclick: () => copyText(message) }, 'Copy message'),
      el('a', { href: whatsappLink(message), target: '_blank', rel: 'noopener' }, 'Share on WhatsApp'),
    );
  }), 'Suggest amount');
  // The result card starts empty until the first suggestion.
  clear(root);
  root.append(el('h2', {}, 'Return planner'), form, result);
}
