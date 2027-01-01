import axios from 'axios';

/**
 * Shared Axios client (TEST-13 / TEST-14).
 * Only VITE_-prefixed public configuration is read here; secrets belong in the
 * Laravel backend .env and must never be exposed to the browser.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api',
  timeout: 10000,
  headers: { Accept: 'application/json' },
});
