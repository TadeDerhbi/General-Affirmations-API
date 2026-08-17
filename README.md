![Status](https://img.shields.io/website?url=https%3A%2F%2Fgeneral-affirmations-api-production.up.railway.app%2Fhealth&label=api)

# Affirmations API

A small, standalone REST API that serves affirmations by category. Built to be reused across any app (WOA and future projects), not tied to Firebase.

## Stack
- Node.js + Express + TypeScript
- PostgreSQL (via Neon) + Prisma ORM
- Deployed on Railway (or Render)

## Endpoints

All routes are prefixed with `/api/affirmations` and require an `x-api-key` header.

| Method | Route | Description |
|---|---|---|
| GET | `/api/affirmations/random` | One random affirmation |
| GET | `/api/affirmations/random?category=confidence` | Random affirmation from a category |
| GET | `/api/affirmations?category=gratitude&limit=20` | List affirmations, optionally filtered |
| GET | `/api/affirmations/categories` | List of all distinct categories |
| POST | `/api/affirmations` | Add a new affirmation (requires `x-admin-key`) |

`GET /health` is unauthenticated, for uptime checks.

### Example

```bash
curl https://your-api-url.up.railway.app/api/affirmations/random \
  -H "x-api-key: your-key-here"
```

Response:
```json
{
  "id": "uuid",
  "text": "I trust myself to make good decisions.",
  "category": "confidence",
  "tags": ["self-trust"],
  "isActive": true,
  "createdAt": "2026-08-17T00:00:00.000Z"
}
```

## Local development

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Neon `DATABASE_URL`, API keys
3. `npm run prisma:migrate` (creates the table)
4. `npm run seed` (loads starter affirmations)
5. `npm run dev` (starts local server on port 3000)

## Deployment

Deployed via Railway, connected to this GitHub repo for auto-deploy on push to `main`. Environment variables are set in the Railway dashboard, matching `.env.example`.
