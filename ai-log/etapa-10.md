# Stage 10 - AI Log

Tool: Claude (Anthropic).
Date: 7 December 2026.

## Context
Implement Stage 10 from TW_Etapa10_Ghid.pdf in AutoTrack: move the data from
the Express server memory into MariaDB (Docker) and complete CRUD with editing
on the detail page.

## Assistance received
- Added `docker-compose.yml` (mariadb:11.4, volume, schema mounted in
  docker-entrypoint-initdb.d, healthcheck), root `.env.example` and `.gitignore`.
- Wrote `database/schema.sql`: `users`, `sisteme` (Motor, Transmisie, Interior,
  Exterior, matching the System field from the data model) and `interventii`,
  with primary keys, foreign keys (CASCADE / SET NULL), ENUM for `tip`, BOOLEAN
  for `efectuata`, utf8mb4 and demo data.
- Added `db.js` (mysql2 pool), `dotenv` and the connection check in `server.js`.
- Rewrote `routes/interventii.js` with parameterized queries, a LEFT JOIN
  (`SELECT_INTERVENTIE`), `AND user_id = ?` on every query (demo user for now)
  and boolean mapping. Added `routes/sisteme.js` and the 400 response for an
  invalid foreign key in `app.js`.
- Extended `validation.js` with `sistem_id`; the free-text `sistem` field from
  Stage 8 became the relation to `sisteme`.
- Frontend: `fetchSisteme`, reusable `InterventieForm` (initial values,
  `onSubmit`, system select, description, status checkbox), system label on the
  card, `Promise.all` on the list page, detail page with edit and delete.
- Updated `tw.json` (`sistem_id` in sample, `categories: "sisteme"`), README.

## Verification
- `docker compose up -d` reaches healthy; SHOW of foreign keys from
  information_schema lists both constraints.
- curl: unknown system 400, SQL in title stored as text (201), `GET
  /interventii/1 OR 1=1` returns 400, PATCH with empty body 400.
- Data survives backend restart and `docker compose down` / `up -d`;
  `down -v` restores the demo data from `schema.sql`.
- `npm run build` and `npm run lint` passed.
- Browser test on the compiled app: add with system, toggle, edit from the
  detail page (title, system, status), cancel, delete with confirmation,
  persistence after reload.
