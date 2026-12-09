import { renderDashboard } from './dashboard.js';
import { renderGuests } from './guests.js';
import { renderLedger } from './ledger.js';
import { renderPlanner } from './planner.js';
// Each page module exports one render function.
import { renderFood } from './food.js';
import { renderBudget } from './budget.js';

// Route name to page renderer, in navigation order.
export const PAGES = {
  dashboard: ['Home', renderDashboard],
  guests: ['Guests', renderGuests],
  ledger: ['Shagun', renderLedger],
  planner: ['Return', renderPlanner],
  food: ['Food', renderFood],
  budget: ['Budget', renderBudget],
};
