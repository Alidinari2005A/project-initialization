# Project Initialization (TEST-1)

Base structure for the REST API and React client, each in its own directory with isolated
dependencies and environment configuration.

## Layout

```
├── backend/    Laravel REST API (PHP 8.5, Composer)
└── frontend/   React 19 + Vite + Tailwind CSS 4 (npm)
```

## Quick start

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan serve        # http://localhost:8000
php artisan test
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev              # http://localhost:5173
npm run build
npm run lint
```

## Configuration and workflow

- [docs/environment.md](./docs/environment.md) — `.env` strategy and secret isolation (TEST-14).
- [CONTRIBUTING.md](./CONTRIBUTING.md) — branching conventions and commit rules (TEST-15).
