# Environment variable strategy (TEST-14)

Frontend and backend keep separate `.env` files, both gitignored. Only the `.env.example`
templates are committed.

## Frontend (`frontend/.env`)

Vite exposes **only** variables prefixed with `VITE_` to browser JavaScript:

```
VITE_API_URL=http://localhost:8000/api
```

`frontend/src/lib/api.js` reads `import.meta.env.VITE_API_URL` and fails over to
`http://localhost:8000/api` in local development. Never put API keys, tokens,
database URLs or AI credentials here — they would be visible in the built bundle.

## Backend (`backend/.env`)

Laravel loads `backend/.env` server-side with Dotenv. It holds `APP_KEY`, `DB_*`,
`APP_URL`, and any AI service credentials (`AI_API_KEY`, `AI_MODEL`). Run
`php artisan key:generate` once after copying `backend/.env.example`.

Back-end secrets are never serialized into frontend responses or `VITE_*` variables.

## Verification checklist

- `git check-ignore frontend/.env backend/.env` confirms both are ignored.
- `grep -R "VITE_.*KEY\|VITE_.*SECRET" frontend/src` returns no matches.
- `npm run build -w frontend` succeeds without embedding secrets.
