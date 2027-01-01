# Contributing (TEST-15)

## Repository layout

- `frontend/` — React 19 + Vite + Tailwind CSS 4 client
- `backend/` — Laravel REST API (PHP 8.5 / Composer)

Each application owns its own dependencies, `.env` file and build tooling. Never mix
frontend and backend source files or commit real `.env` files.

## Branching conventions

- `main` — always deployable; protected from direct pushes.
- `feature/TEST-<issue>-<short-name>` — one Jira work item per branch, e.g.
  `feature/TEST-13-frontend-libraries`.
- `fix/TEST-<issue>-<short-name>` — bug fixes.
- `chore/<short-name>` — tooling and documentation.

Create branches from `main`, keep them rebased on `main`, and open a pull request per
ticket (or a clearly listed batch PR for tightly coupled initialization tickets).

## Commits

Use Conventional Commits prefixed with the Jira key:

```
feat(TEST-12): initialize React + Vite frontend
chore(TEST-13): configure Tailwind, React Router, Axios and Lucide
chore(TEST-14): separate frontend and backend .env strategies
```

## Environment rules

- Only `.env.example` files are tracked; `.env` is gitignored in both `frontend/` and `backend/`.
- Frontend may only read `VITE_`-prefixed, non-secret values (e.g. `VITE_API_URL`).
- API keys, `APP_KEY`, database credentials and AI provider secrets stay in `backend/.env`.

See [docs/environment.md](./docs/environment.md).
