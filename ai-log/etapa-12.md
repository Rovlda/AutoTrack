# Stage 12 - AI Log

Tool: Claude (Anthropic).
Date: 14 December 2026.

## Context
Implement Stage 12 from TW_Etapa12_Ghid.pdf in AutoTrack: the frontend, the
backend and MariaDB start together with `docker compose up --build`, without
Node installed on the computer.

## Assistance received
- `backend/src/server.js`: retries the database connection (10 times, 3 seconds
  apart) instead of stopping at the first error.
- Wrote `backend/Dockerfile` (node:22-alpine, `npm ci --omit=dev`, `USER node`)
  and `backend/.dockerignore`.
- Wrote `frontend/Dockerfile` in two steps (build with Node, served by
  nginx:1.27-alpine), with `VITE_API_URL` as build argument, plus
  `frontend/nginx.conf` (`try_files` for React Router, long cache for
  `/assets/`) and `frontend/.dockerignore`.
- Extended `docker-compose.yml` with the `backend` and `frontend` services,
  `depends_on` with `service_healthy` and required variables; the database port
  is no longer published.
- Added `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_PORT` and `BACKEND_PORT` to
  the root `.env.example`.
- Updated README: how to run with Docker, development mode, Stage 12 section.

## Verification
- With the old `.env`, compose stops with `required variable JWT_SECRET is
  missing a value`; with the new example, `docker compose config --services`
  lists db, backend and frontend.
- On a clean clone with `.env.example` copied to `.env`, all three services
  start and the database is healthy before the backend starts. Port 8080 was
  used by another program on the computer, so the local test used
  `FRONTEND_PORT=8081`.
- `GET /interventii/1` on the frontend returns 200 with `index.html`; API
  without token returns 401; the CORS header matches the frontend address.
- The backend container runs as `node`; the frontend image has no Node.
- A new account and its intervention are still there after `docker compose down`
  and `docker compose up -d`.
- With the database stopped, the backend logs the failed attempts and connects
  after the database starts.
- Browser test: login, list, add, refresh on the detail page, logout, no console
  errors. `npm run lint` passed.

## Interface redesign (after the stage)
- Requested a more professional look instead of the red header, then a new layout
  with illustrations and effects.
- Claude wrote the new styles, the components `Bord`, `Turometru`, `Masina`,
  `Filtre`, `Scena` and `CadruAuth`, the SVG drawings and the animations, and
  added the `@fontsource/barlow` font. The demo account line was removed from the
  login page; the accounts remain in README.
- Verification: `npm run lint` and the Docker build passed. Browser tests covered
  login, the filters, search without diacritics, add, toggle, delete, the light
  and dark themes, widths from 320 to 1280 px without horizontal scroll, and
  reduced motion.
