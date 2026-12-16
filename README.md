# Support Request Triage

A small React + Node.js demo by Abdullah Khan: paste a website support request and get a category, priority, owner, confidence score and practical next steps.

Built to show full-stack product thinking beyond WordPress: API design, input validation, transparent classification logic, tests, and a React interface.

## What it does

- Classifies requests such as site-down, security, payments, migration, performance and content
- Returns priority, owner and a short action plan
- Rejects empty or oversized requests
- Uses fake/example data only — no client data, credentials or API keys

## Honest AI boundary

This public demo uses deterministic, testable rules, not a live LLM call. That is deliberate: the classification boundary is where an LLM adapter would sit in production, behind redaction, schema validation, confidence thresholds and human review. The project is AI-assisted in development and designed for an AI workflow; it does not pretend a keyword matcher is a model.

## Run the API

```bash
npm start
curl -X POST http://localhost:3001/api/triage \
  -H 'content-type: application/json' \
  -d '{"message":"WooCommerce checkout payment is failing"}'
```

## Sample response

Request: `{"message":"WooCommerce checkout payment is failing with Stripe"}`

Response category `payments`, priority `high`, owner `engineering`, with next steps to reproduce checkout in test mode, check gateway logs/webhooks, and verify order configuration.

## What this is and is not

This is a rules-based demo with an LLM adapter interface that is not enabled. It is not a live AI model and uses no client data.

## Test

```bash
npm test
```

## Structure

- `server/triage.js` — classification rules and next-step plans
- `server/index.js` — dependency-free Node HTTP API (`GET /health`, `POST /api/triage`)
- `src/App.jsx` — React interface
- `test/triage.test.js` — Node test suite

## Next steps

- Add a Vite build and deploy a live demo
- Add an optional LLM adapter with structured-output validation
- Store triage history and measure classification accuracy against human labels

## Licence

MIT
