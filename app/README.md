# Shagun Ledger

Shagun Ledger is a wedding manager for Indian families. It keeps the guest
list, records the money and gifts exchanged at functions, plans food
quantities, tracks the budget, and suggests an auspicious return amount when
you attend someone else's function. Families usually keep these records in
memory or in notebooks, which leads to forgotten gifts and awkward moments.

## Links

- Demo video: https://www.youtube.com/watch?v=REPLACE_WITH_YOUR_VIDEO_ID
- Live project: https://REPLACE-WITH-YOUR-PROJECT.vercel.app
- LinkedIn post (tagging COPG Global and Zero Day Arena):
  https://www.linkedin.com/posts/REPLACE_WITH_YOUR_POST

## Features

- Dashboard with confirmed headcount, RSVP replies, shagun totals and budget use.
- Guest list with RSVP, food preference and party size.
- Shagun ledger showing who is ahead with each person, case-insensitively.
- Return planner: never below the past gift, scaled for the type of function,
  rounded up to an auspicious amount ending in 1 (501, 1001, 2101, 5101).
  Reasons and greetings are written in English, Kannada and Hindi.
- Food page with a 10% buffer on every dish and a catering cost estimate.
- Budget page with planned against actual spending and overspend warnings.

## Setup

The project has no dependencies, so there is nothing to install.

```bash
git clone <your-repository-url>
cd shagun-ledger
npm test
python -m http.server 8000
```

Then open http://localhost:8000 in a browser. ES modules need http, so the
page will not work when opened directly from the file system.

## Project structure

- `src/logic` holds pure functions for amounts, ledgers, food and budget.
- `src/pages` holds one screen per file; `src/components` holds shared widgets.
- `src/validation.js` checks every input before it is saved.
- `tests` holds 41 tests that run with the built-in Node test runner.

## Security and quality

The interface is built with createElement and textContent only. Identifiers
come from the platform generator. Storage failures and invalid input raise
typed errors that are shown to the user instead of being hidden.

## Deployment

`vercel.json` serves the project as a static site on Vercel. The workflow in
`.github/workflows/ci.yml` runs the tests on every push and pull request.
