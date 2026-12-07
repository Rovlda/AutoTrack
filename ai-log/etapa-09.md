# Stage 9 - AI Log

Tool: Claude (Anthropic).
Date: 7 December 2026.

## Context
Implement Stage 9 from TW_Etapa9_Ghid.pdf in the existing AutoTrack project:
replace json-server with an own Express API, keeping the React app unchanged
except for reading the server error message.

## Assistance received
- Created `backend/` with Express 5 and cors, `"type": "module"`, `start` and `dev` scripts.
- Added `.env.example` (PORT, CORS_ORIGIN) and `.gitignore` (node_modules, .env).
- Wrote `routes/interventii.js` with GET list, GET by id, POST, PATCH and DELETE,
  data kept in memory (the three sample interventions from the README).
- Wrote `validation.js`: required title (max 100), type from the fixed list
  identical to `constants.js`, boolean `efectuata`, optional `sistem` and
  `descriere`; whitelist of fields and `parseId` for the route id.
- Separated `app.js` (CORS, express.json, /health, routes, 404, error handler)
  from `server.js`.
- Updated `api.js` to throw the `{ error }` message sent by the server; the detail
  page shows it for a missing intervention.
- Removed json-server, the `api` script and `db.json` from `frontend/`, then ran
  `npm install` to update `package-lock.json`.
- Updated the README (Stage 9 section, how to run, status).

## Verification
- curl: list 200, POST 201 (id from server, efectuata false by default), empty
  title and empty object 400, invalid type/boolean 400, unknown id 404,
  invalid id 400, PATCH 200, DELETE 204, unknown route 404, malformed JSON 400.
- `Access-Control-Allow-Origin: http://localhost:5173` present in the response.
- Frontend `npm run build` and `npm run lint` passed.
- Browser test on the compiled app: add, toggle, delete survive reload; empty
  title error; missing detail shows "Intervenția nu există"; no CORS errors.

