# AutoTrack
A web application for tracking car maintenance, repairs, and modifications.

## Data model
| Field | Type | Notes |
| --- | --- | --- |
| Intervention Title | text | required, max 100 chars |
| Status (done) | boolean | toggled from the list, default false |
| Type | fixed values | Mechanics, Electronics, Aesthetics |
| System | relation | Engine, Transmission, Interior, Exterior |
| Owner | relation | the user who owns the car (from week 11) |

Sample data used across all stages:
1. Segmentare bloc motor și reparație chiuloasă, done, Mechanics
2. Instalare cameră marșarier, active, Electronics
3. Schimb ulei cutie DSG, active, Mechanics

## AI usage
Tools: ChatGPT, Gemini, OpenAI Codex
Used for: Generating CSS Grid layout, brainstorming the data model, formatting semantic HTML.
Details per stage: see the `ai-log/` folder.

## How to run
Este nevoie doar de Docker Desktop pornit; Node.js nu trebuie instalat.

```sh
cp .env.example .env        # în rădăcină; apoi se schimbă parolele și JWT_SECRET
docker compose up --build   # baza de date, API-ul și aplicația
```

Aplicația: http://localhost:8080 · API: http://localhost:3001. Intră cu un cont demo
(`ana@autotrack.local` sau `bogdan@autotrack.local`, parola `parola123`) sau creează
un cont nou. Dacă un port este ocupat, se schimbă `FRONTEND_PORT` sau `BACKEND_PORT` în `.env`.

### Development
Pentru scrierea codului, API-ul și aplicația React pornesc direct din Node.js
(minimum 22.12, cerut de Vite 8), iar în Docker rămâne doar baza de date. Se
decomentează secțiunea `ports` a serviciului `db` din `docker-compose.yml`, apoi:

```sh
docker compose up -d db                    # doar baza de date, port 3306
cd backend && cp .env.example .env         # aceleași DB_*; JWT_SECRET nou, generat aleator
npm install && npm run dev                 # terminal 1, port 3001
cd frontend && npm install && npm run dev  # terminal 2, port 5173
```

Verificări pentru frontend: `npm run build` și `npm run lint`.
Versiunea HTML istorică se află în `mockup/`.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite si React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation

## Checklist Etapa 1

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/Rovlda/AutoTrack/blob/main/README.md) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/Rovlda/AutoTrack/blob/main/README.md) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/Rovlda/AutoTrack/tree/main/ai-log) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L..-L..](https://github.com/Rovlda/AutoTrack/blob/9b86b8514d5dbeb10cb2575e65fa62226a93c9dd/index.html#L10-L62) | open the page |
| S1-R5 | finished card looks different | [style.css#L..](https://github.com/Rovlda/AutoTrack/blob/9b86b8514d5dbeb10cb2575e65fa62226a93c9dd/style.css#L100-L124) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css#L..](https://github.com/Rovlda/AutoTrack/blob/9b86b8514d5dbeb10cb2575e65fa62226a93c9dd/style.css#L142-L148) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css#L..](https://github.com/Rovlda/AutoTrack/blob/9b86b8514d5dbeb10cb2575e65fa62226a93c9dd/style.css#L17-L28) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [link-catre-commit-ul-tau](https://github.com/Rovlda/AutoTrack/commit/fdbc15befabdfe96df375cb14aba1be6ca8c09b7) | commit history |






## Checklist Etapa 2

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S2-R1 | JS file linked, logs on page load | [index.html#L..](https://github.com/Rovlda/AutoTrack/blob/4d9e4cd062ac8c23aa18db609f243ffaae774e96/index.html#L67) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [interventii.js#L2-L6](https://github.com/Rovlda/AutoTrack/blob/4d9e4cd062ac8c23aa18db609f243ffaae774e96/interventii.js#L2-L6) | read |
| S2-R3 | list, count, search, add, toggle, delete | [interventii.js#L11-L47](https://github.com/Rovlda/AutoTrack/blob/4d9e4cd062ac8c23aa18db609f243ffaae774e96/interventii.js#L11-L56) | console output |
| S2-R4 | add rejects empty name and invalid tag | [interventii.js#L74-L75](https://github.com/Rovlda/AutoTrack/blob/4d9e4cd062ac8c23aa18db609f243ffaae774e96/interventii.js#L76-L77) | last 2 console lines |
| S2-R5 | original array unchanged after add | [interventii.js#L64](https://github.com/Rovlda/AutoTrack/blob/4d9e4cd062ac8c23aa18db609f243ffaae774e96/interventii.js#L66) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/Rovlda/AutoTrack/blob/main/README.md), [ai-log/etapa-02.md](https://github.com/Rovlda/AutoTrack/blob/main/ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [Commit URL](https://github.com/Rovlda/AutoTrack/commit/4d9e4cd062ac8c23aa18db609f243ffaae774e96) | commit history |



## Etapa 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## How to run
```sh
cd frontend
npm ci
npm run dev
```




## Checklist Etapa 4

| ID | Requirement | Where (https://github.com/Rovlda/AutoTrack/tree/main/frontend/src/components) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/Rovlda/AutoTrack/tree/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [frontend/src/components/InterventieCard.jsx#L4-L16](https://github.com/Rovlda/AutoTrack/blob/9f322cc9644cfab13e78e7ecdcd5ece2fde50679/frontend/src/components/InterventieCard.jsx#L4-L16) | read |
| S4-R3 | map + key={id}, no console warnings | [frontend/src/components/InterventieList.jsx#L10-L15](https://github.com/Rovlda/AutoTrack/blob/9f322cc9644cfab13e78e7ecdcd5ece2fde50679/frontend/src/components/InterventieList.jsx#L10-L12) | F12, Console |
| S4-R4 | message for empty list | [frontend/src/components/InterventieList.jsx#L4-L7](https://github.com/Rovlda/AutoTrack/blob/9f322cc9644cfab13e78e7ecdcd5ece2fde50679/frontend/src/components/InterventieList.jsx#L4-L7) | set array to [] |
| S4-R5 | state changes the card look | [frontend/src/components/InterventieCard.jsx#L6](https://github.com/Rovlda/AutoTrack/blob/9f322cc9644cfab13e78e7ecdcd5ece2fde50679/frontend/src/components/InterventieCard.jsx#L6) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/Rovlda/AutoTrack/blob/main/README.md), [ai-log/etapa-04.md](https://github.com/Rovlda/AutoTrack/blob/main/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [Commit URL](https://github.com/Rovlda/AutoTrack/commit/9f322cc9644cfab13e78e7ecdcd5ece2fde50679) | commit history |




## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. At Stage 5, changes were lost on refresh. Stage 7 now persists add, toggle and delete through the API.

## Stage 5 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [https://github.com/Rovlda/AutoTrack/blob/1de30081c49e03e84016f64d136d0e2e1d7811b7/frontend/src/App.jsx#L17] | read |
| S5-R2 | toggling changes state and card look | [https://github.com/Rovlda/AutoTrack/blob/1de30081c49e03e84016f64d136d0e2e1d7811b7/frontend/src/App.jsx#L21-L25] | click a checkbox |
| S5-R3 | delete removes the item | [https://github.com/Rovlda/AutoTrack/blob/1de30081c49e03e84016f64d136d0e2e1d7811b7/frontend/src/App.jsx#L28-L30] | click Delete |
| S5-R4 | header counter derived, not in state | [https://github.com/Rovlda/AutoTrack/blob/1de30081c49e03e84016f64d136d0e2e1d7811b7/frontend/src/App.jsx#L39] | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [https://github.com/Rovlda/AutoTrack/blob/1de30081c49e03e84016f64d136d0e2e1d7811b7/frontend/src/App.jsx#L23] | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [https://github.com/Rovlda/AutoTrack/blob/1de30081c49e03e84016f64d136d0e2e1d7811b7/frontend/src/App.jsx#L33-L37] | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [https://github.com/Rovlda/AutoTrack/blob/main/README.md][https://github.com/Rovlda/AutoTrack/blob/main/ai-log/etapa-05.md] | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [https://github.com/Rovlda/AutoTrack/commit/fcb2d7b86f689a3c32432428b64a8014eff2c803] | commit history |




## Stage 6: data from a mock API
The list is served by json-server from db.json. The app fetches it on load and shows a loading state and an error state.
```bash
npm run api  # terminal 1, http://localhost:3001
npm run dev  # terminal 2, http://localhost:5173
```


## Stage 6 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | [package.json](https://github.com/Rovlda/AutoTrack/blob/e596179e77491910c51a240b1c6fc5cdb0bbe038/frontend/package.json#L11) | open localhost:3001/interventii |
| S6-R2 | data no longer in React code | [App.jsx](https://github.com/Rovlda/AutoTrack/blob/e596179e77491910c51a240b1c6fc5cdb0bbe038/frontend/src/App.jsx#L11) | read |
| S6-R3 | loading message while waiting | [App.jsx](https://github.com/Rovlda/AutoTrack/blob/e596179e77491910c51a240b1c6fc5cdb0bbe038/frontend/src/App.jsx#L72) | run API with --delay 4000 |
| S6-R4 | error message when API is down | [App.jsx](https://github.com/Rovlda/AutoTrack/blob/e596179e77491910c51a240b1c6fc5cdb0bbe038/frontend/src/App.jsx#L74-L76) | stop API, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js](https://github.com/Rovlda/AutoTrack/blob/e596179e77491910c51a240b1c6fc5cdb0bbe038/frontend/src/api.js#L5) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README](https://github.com/Rovlda/AutoTrack/blob/e596179e77491910c51a240b1c6fc5cdb0bbe038/README.md), [AI log](https://github.com/Rovlda/AutoTrack/blob/e596179e77491910c51a240b1c6fc5cdb0bbe038/ai-log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6" pushed | [Stage 6 commit](https://github.com/Rovlda/AutoTrack/commit/e596179e77491910c51a240b1c6fc5cdb0bbe038) | commit history |

## Stage 7: form and validation

Interventions can be added directly from the page using a controlled form. The title is required, trimmed, and limited to 100 characters. The type must be mecanica, electronica, or estetica.

All changes are saved through the API: POST creates an intervention, PATCH updates its status, and DELETE removes it. The list updates only after the server confirms the operation, using the data returned by the server. Added interventions receive their IDs from the server.

The submit button is disabled while saving, preventing duplicate submissions. The form is cleared only after a successful save. If saving fails, an error is displayed next to the form and the entered values are preserved. Failed updates or deletions display an error while keeping the list visible and unchanged.

The layout displays the form and list in two columns on desktop and one column below 700px. The existing light/dark theme switch is preserved.

The repository includes tw.json at its root and the required data-testid attributes for automated verification.

Run the following commands from frontend/, in two separate terminals:

```bash
npm run api  # terminal 1, http://localhost:3001
npm run dev  # terminal 2, http://localhost:5173
```

To test the pending state, stop the API and restart it with a delay:

```bash
npm run api -- --delay 3000
```

Build and code checks:

```bash
npm run build
npm run lint
```

Manual checks:
- Submit an empty or whitespace-only title: an inline error appears and no POST request is sent.
- Submit a title longer than 100 characters: validation prevents submission.
- Add an intervention and refresh: the intervention remains in the list.
- Toggle an intervention and refresh: its status is preserved.
- Delete an intervention and refresh: it remains deleted.
- Stop the API after loading the page and submit: the error appears and the form values remain.
- With the API stopped, attempt to toggle or delete: an error appears and the item remains unchanged.
- Restart the API and retry: the operation succeeds.
- With a delayed response, verify that the submit button is disabled and the form clears only after success.

## Stage 7 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [InterventieForm.jsx](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/components/InterventieForm.jsx#L57-L72) | inspect the title input and type select |
| S7-R2 | empty title shows an error, nothing is sent | [InterventieForm.jsx](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/components/InterventieForm.jsx#L18-L36) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/App.jsx#L37-L40), [api.js](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/api.js#L17-L21) | add an intervention, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/App.jsx#L43-L71), [api.js](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/api.js#L23-L31) | toggle, refresh; delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [Submit logic](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/components/InterventieForm.jsx#L38-L50), [Submit button](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/components/InterventieForm.jsx#L75-L77) | run API with --delay 3000; stop API and submit |
| S7-R6 | tw.json and required data-testid attributes | [tw.json](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/tw.json#L1-L8), [Form](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/components/InterventieForm.jsx#L54-L77), [Card](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/components/InterventieCard.jsx#L13-L42), [List](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/components/InterventieList.jsx#L4-L5), [App](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/frontend/src/App.jsx#L105-L110) | inspect tw.json; querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/README.md#stage-7-form-and-validation), [AI log](https://github.com/Rovlda/AutoTrack/blob/9728cb5161fcdaec3577bed18d07263a94d9ec1d/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [Stage 7 commit](https://github.com/Rovlda/AutoTrack/commit/9728cb5161fcdaec3577bed18d07263a94d9ec1d) | commit history |




## Stage 8: routing and detail page

React Router provides the intervention list at `/`, a detail page at
`/interventii/:id`, an about page at `/despre`, and a catch-all 404 page.
The detail route uses the resource name from `tw.json` exactly.

`BrowserRouter` wraps the app in `main.jsx`. `App.jsx` contains the route map;
`Layout` provides the shared header, `NavLink` navigation, `Outlet`, theme switch
and footer. Internal page navigation uses `Link`/`NavLink`, so it does not reload
the HTML document. The intervention counter now belongs to the list page.

`InterventieDetaliuPage` reads the id with `useParams` and calls
`fetchInterventie(id)` in `api.js`, requesting only `/interventii/<id>`.
The page displays loading, success, missing-item (HTTP 404), and connection-error
states. Requests are cancelled when the id changes or the page unmounts, and
responses are associated with their requested id so stale details are hidden.

The detail page also displays `sistem` and `descriere`. The five original entries
retain their ids, titles, types and statuses. Their new descriptions are demo
metadata inferred from their titles, not additional maintenance records. Items
created through the existing form can omit these fields; the detail page then
shows explicit fallback text.

Each UI component and page has an adjacent CSS Module. `index.css` contains
only theme variables, base styles and shared classes. `constants.js` centralizes
the intervention types and labels. The existing logo, icons, red theme, dark mode,
responsive layout and server-confirmed CRUD operations are preserved.

The Stage 7 test markers remain; `item-title` becomes `item-link` as required by
Stage 8. New markers: `nav`, `detail`, `detail-title`, `not-found`, and the detail
page's `loading`/`error` messages.

### Run and verify

From `frontend/`, use `npm ci` once, then `npm run api` and `npm run dev` in two
separate terminals. Run `npm run build` and `npm run lint` for code checks.
For the built app, use `npm run preview` while the API is running.

Test `/`, `/interventii/1`, `/interventii/999999`, `/despre` and `/ceva`.
Check browser Back/Forward, refresh on a detail route, and the Network tab:
navigation should produce API requests without new document requests.
Vite supports direct route refresh; production hosting will need an SPA fallback
to `index.html` (the later deployment stage).

Validation performed on 24 November 2026: clean dependency install, production
build, ESLint and 31 browser checks passed. Browser checks used the compiled app
and a separate test database. See [AI log](ai-log/etapa-08.md).

Reference: [React Router declarative routing](https://reactrouter.com/start/declarative/routing).

### Stage 8 Checklist

The source links below work in the repository. After publishing Stage 8,
replace them with permalinks to the implementation commit and publish the
checklist update separately. S8-R8 is pending publication.

| ID | Requirement | Where | How to check |
|---|---|---|---|
| S8-R1 | Header navigation changes page without reload | [App](frontend/src/App.jsx), [Layout](frontend/src/components/Layout.jsx) | Click navigation links; no new document in Network |
| S8-R2 | Item title opens its detail page | [Card](frontend/src/components/InterventieCard.jsx), [Detail](frontend/src/pages/InterventieDetaliuPage.jsx) | Click a title; check matching id and title |
| S8-R3 | Detail refresh works; missing id shows error | [Detail](frontend/src/pages/InterventieDetaliuPage.jsx), [API](frontend/src/api.js) | Refresh /interventii/1; open /interventii/999999 |
| S8-R4 | Unknown URL shows application 404 | [App](frontend/src/App.jsx), [NotFound](frontend/src/pages/NotFoundPage.jsx) | Open /ceva |
| S8-R5 | Adjacent CSS Modules; only shared global styles | [Components](frontend/src/components), [Pages](frontend/src/pages), [Global CSS](frontend/src/index.css) | Inspect imports and generated classes |
| S8-R6 | Stage 7/8 test markers; resource-matching detail route | [tw.json](tw.json), [Layout](frontend/src/components/Layout.jsx), [Card](frontend/src/components/InterventieCard.jsx), [Detail](frontend/src/pages/InterventieDetaliuPage.jsx) | Inspect data-testid; open /interventii/1 |
| S8-R7 | README Stage 8 section and AI log | [README](README.md#stage-8-routing-and-detail-page), [AI log](ai-log/etapa-08.md) | Read |
| S8-R8 | Stage 8 implementation commit pushed | Pending publication; no commit URL exists yet | Publish implementation, then add real permalinks in a separate checklist commit |



## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart.

The routes live in `backend/src/routes/interventii.js`, under the `/interventii`
prefix from `tw.json`:

| Method | Route | Success | Errors |
|---|---|---|---|
| GET | `/interventii` | 200 | – |
| GET | `/interventii/:id` | 200 | 400 invalid id, 404 missing |
| POST | `/interventii` | 201 | 400 invalid data |
| PATCH | `/interventii/:id` | 200 | 400, 404 |
| DELETE | `/interventii/:id` | 204 | 400, 404 |

`validation.js` accepts only known fields (`titlu`, `tip`, `efectuata`, `sistem`,
`descriere`); anything else, such as `id` or `user_id`, is ignored. The allowed
types (`mecanica`, `electronica`, `estetica`) are identical to `frontend/src/constants.js`.
Every error has the same shape, `{ "error": "..." }`, and the frontend shows that
message. `app.js` (middleware, routes, 404, error handler) is separate from
`server.js` (port). `GET /health` answers `{ "status": "ok" }`.

### How to run
    cd backend && npm install && npm run dev          # terminal 1, port 3001
    cd frontend && npm install && npm run dev         # terminal 2, port 5173

Optional settings are documented in `backend/.env.example` (`PORT`, `CORS_ORIGIN`).

### Test the API with curl
```bash
curl -s -w '   -> %{http_code}\n' http://localhost:3001/interventii
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/interventii \
  -H "Content-Type: application/json" \
  -d '{"titlu":"Din curl","tip":"electronica"}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/interventii \
  -H "Content-Type: application/json" \
  -d '{"titlu":""}'
curl -s -w '   -> %{http_code}\n' http://localhost:3001/interventii/999
curl -s -w '   -> %{http_code}\n' -X DELETE http://localhost:3001/interventii/4
```
Expected codes: 200, 201, 400, 404, 204.

From `frontend/`, json-server, the `api` script and `db.json` were removed.

## Stage 9 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/backend/package.json#L7-L10), [server.js](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/backend/src/server.js#L3-L7) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [routes/interventii.js#L35-L90](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/backend/src/routes/interventii.js#L35-L90) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js#L23-L65](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/backend/src/validation.js#L23-L65), [routes/interventii.js#L62-L70](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/backend/src/routes/interventii.js#L62-L70) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/frontend/package.json#L6-L12), [api.js#L9-L14](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/frontend/src/api.js#L9-L14) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js#L7-L9 (cors)](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/backend/src/app.js#L7-L9) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/README.md#stage-9-own-backend), [ai-log/etapa-09.md](https://github.com/Rovlda/AutoTrack/blob/fd46630e1171f1e4d5add252b4c435198716bc62/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [Stage 9 commit](https://github.com/Rovlda/AutoTrack/commit/fd46630e1171f1e4d5add252b4c435198716bc62) | commit history |



## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables, with foreign keys,
parameterized queries and a JOIN that brings the system name with every
intervention. Editing is done on the detail page.

    cp .env.example .env
    docker compose up -d

### Database
`database/schema.sql` runs automatically the first time the container starts
(empty volume). It creates three tables:

| Table | Columns | Keys and rules |
|---|---|---|
| `users` | id, nume, email, parola_hash, created_at | `email` UNIQUE; completed in Stage 11 |
| `sisteme` | id, nume | second table: Motor, Transmisie, Interior, Exterior |
| `interventii` | id, user_id, sistem_id, titlu, efectuata, tip, descriere, created_at | `user_id` → users ON DELETE CASCADE, `sistem_id` → sisteme ON DELETE SET NULL, `tip` ENUM('mecanica', 'electronica', 'estetica'), `efectuata` BOOLEAN |

The ENUM values are identical to `backend/src/validation.js` and `frontend/src/constants.js`.
The backend connects through a connection pool (`backend/src/db.js`) with a dedicated
user (not root); passwords live only in `.env` files, which are ignored by Git.
The server checks the database connection before it starts listening.

Every query uses `?` placeholders, so a title such as `x'); DROP TABLE interventii; --`
is stored as plain text. An unknown `sistem_id` returns 400 (`Sistemul nu există`),
not 500. `GET /sisteme` returns the list used by the form select, and `tw.json`
declares it under `categories`.

### Frontend
The form is reused for adding (list page) and editing (detail page), with a
select for the system and an optional description. The card shows the system
name next to the type badge. The detail page has **Editează** (form with initial
values and the **Efectuată** checkbox, **Renunță** to cancel) and **Șterge**
(with confirmation, then back to the list). The server orders the list: pending
first, newest first.

### Useful commands
| Command | What it does |
|---|---|
| `docker compose up -d` | starts the database in the background |
| `docker compose ps` | shows whether it is running and healthy |
| `docker compose down` | stops the container, keeps the data |
| `docker compose down -v` | deletes the data; `schema.sql` runs again on the next `up -d` |

```bash
docker compose exec db mariadb -u autotrack -p autotrack -t -e "SELECT i.id, i.titlu, i.efectuata, i.tip, s.nume AS sistem_nume FROM interventii i LEFT JOIN sisteme s ON s.id = i.sistem_id"
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/interventii \
  -H "Content-Type: application/json" -d '{"titlu":"Lab","sistem_id":99}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/interventii \
  -H "Content-Type: application/json" -d "{\"titlu\":\"x'); DROP TABLE interventii; --\"}"
```
Expected: the JOIN shows the system names (and NULL for the item without a system),
then 400 for system 99 and 201 for the title with SQL in it.

## Stage 10 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L18-L45](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/database/schema.sql#L18-L45) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml (volume)](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/docker-compose.yml#L17-L30) | restart, refresh |
| S10-R3 | list shows the system name via JOIN | [routes/interventii.js#L11-L16 (SELECT_INTERVENTIE)](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/backend/src/routes/interventii.js#L11-L16) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [InterventieDetaliuPage.jsx#L39-L57](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/frontend/src/pages/InterventieDetaliuPage.jsx#L39-L57), [InterventiiPage.jsx#L46-L80](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/frontend/src/pages/InterventiiPage.jsx#L46-L80) | try each |
| S10-R5 | no SQL built from client values | [routes/interventii.js](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/backend/src/routes/interventii.js) (all queries use ?) | search for ${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/.gitignore), [backend/.env.example](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/backend/.env.example#L6) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/README.md#stage-10-mariadb-and-full-crud), [ai-log/etapa-10.md](https://github.com/Rovlda/AutoTrack/blob/89f94e6280446412b3bd568b1290e99d60062a5b/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [Stage 10 commit](https://github.com/Rovlda/AutoTrack/commit/89f94e6280446412b3bd568b1290e99d60062a5b) | commit history |


## Stage 11: authentication
Register and login with hashed passwords and JWT. Every intervention belongs to a
user, and the user id always comes from the token, never from the request
body. Demo accounts: ana@autotrack.local and bogdan@autotrack.local,
password parola123.

### Backend
| Route | Access | Result |
|---|---|---|
| `POST /auth/register` `{ nume, email, parola }` | public | 201 `{ token, user }`; 400 invalid data; 409 email already used |
| `POST /auth/login` `{ email, parola }` | public | 200 `{ token, user }`; 401 `Email sau parolă greșită` for both unknown email and wrong password |
| `GET /auth/me` | token | the current user; 401 without a valid token |
| `/interventii/*` | token | 401 without token or with an invalid/expired token |
| `GET /sisteme` | public | shared list for the form |

- Passwords are stored only as bcrypt hashes (cost 10, `$2b$...`); the hash is never sent to the client.
- `middleware/auth.js` (`requireAuth`) checks `Authorization: Bearer <token>` and sets `req.user` from the token.
- Every query in `routes/interventii.js` filters with `AND user_id = ?` and `req.user.id`.
  A `user_id` sent by the client is ignored by the validation whitelist.
- Another user's intervention returns 404 (not 403) on read, update and delete, so its existence is not revealed.
- The server refuses to start if `JWT_SECRET` is missing or shorter than 32 characters.
  Generate one with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
  and put it in `backend/.env`; the value in `.env.example` is public and must not be used.
- `database/schema.sql` creates the two demo users and different interventions for each.
  After changing the schema: `docker compose down -v`, then `docker compose up -d`.

### Frontend
- `api.js` saves the token in `localStorage` and sends it automatically; a 401 on a
  protected route logs the user out. (localStorage is readable by any script on the
  page; real apps prefer httpOnly cookies. Acceptable for this project.)
- `auth/AuthContext.jsx` keeps the current user and checks a saved token with `/auth/me`
  on start, so a refresh keeps the session.
- `auth/ProtectedRoute.jsx` sends visitors to `/login` and remembers the requested page.
- `LoginPage` and `RegisterPage` are controlled forms that show the server errors.
- The header shows the user name and **Ieșire** for a logged in user, and
  **Autentificare** / **Cont nou** for visitors.
- New test markers: `login-email`, `login-password`, `login-submit`, `login-error`, `logout`.

### Test with curl
```bash
TOKEN=$(curl -s -X POST localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@autotrack.local","parola":"parola123"}' \
  | node -pe "JSON.parse(require('fs').readFileSync(0)).token")

curl localhost:3001/interventii                                        # 401
curl -H "Authorization: Bearer $TOKEN" localhost:3001/interventii      # only Ana's interventions
curl -H "Authorization: Bearer $TOKEN" localhost:3001/interventii/4    # Bogdan's: 404
curl -X DELETE -H "Authorization: Bearer $TOKEN" localhost:3001/interventii/4   # 404

docker compose exec db mariadb -u autotrack -p autotrack -t \
  -e "SELECT id, email, parola_hash FROM users"
```

## Stage 11 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js#L29-L61](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/backend/src/routes/auth.js#L29-L61) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L64-L81](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/backend/src/routes/auth.js#L64-L81) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L24](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/backend/src/app.js#L24), [middleware/auth.js](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/backend/src/middleware/auth.js#L4-L20) | curl without header |
| S11-R4 | two users see different lists | [routes/interventii.js](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/backend/src/routes/interventii.js#L46-L53) (req.user.id) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/interventii.js#L32-L44](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/backend/src/routes/interventii.js#L32-L44) (loadInterventie) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [routes/interventii.js](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/backend/src/routes/interventii.js) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L11-L25](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/frontend/src/auth/AuthContext.jsx#L11-L25), [Layout.jsx](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/frontend/src/components/Layout.jsx) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/README.md#stage-11-authentication), [ai-log/etapa-11.md](https://github.com/Rovlda/AutoTrack/blob/050d4fd127687f8ee5ac3fe727cb49f148aba546/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [Stage 11 commit](https://github.com/Rovlda/AutoTrack/commit/050d4fd127687f8ee5ac3fe727cb49f148aba546) | commit history |


## Stage 12: Docker Compose
The whole app runs with one command: nginx serves the built frontend,
Node runs the API, MariaDB keeps the data.

    cp .env.example .env
    docker compose up --build

App: http://localhost:8080 · API: http://localhost:3001

### Services
| Service | Image | Port on the computer | Role |
|---|---|---|---|
| `db` | `mariadb:11.4` | not published | keeps the data in the `db_data` volume; runs `schema.sql` on the first start |
| `backend` | `backend/Dockerfile` (`node:22-alpine`) | 3001 (`BACKEND_PORT`) | Express API, connects to `db:3306` |
| `frontend` | `frontend/Dockerfile` (build with Node, served by `nginx:1.27-alpine`) | 8080 (`FRONTEND_PORT`) | static files built by Vite |

- Inside the compose network the service name is the address, so the backend uses `DB_HOST: db`.
- The React code runs in the browser, not in the container, so `VITE_API_URL` is
  `http://localhost:3001`. Vite writes the value into the files at build time, so it is
  a build argument (`ARG`), not a runtime variable.
- `CORS_ORIGIN` is the address of the frontend in Docker, `http://localhost:8080`.
- The backend starts after the database is healthy (`depends_on` with `service_healthy`)
  and `server.js` retries the connection up to 10 times, 3 seconds apart.
- `frontend/nginx.conf` sends `index.html` for unknown addresses (`try_files`), so a
  refresh on `/interventii/1` opens the detail page instead of the nginx 404.
- The backend container runs as the `node` user, not as root; the final frontend image
  does not contain Node. `.dockerignore` keeps `node_modules` and `.env` out of the images.

### Environment variables
All the settings are in the root `.env` file, copied from `.env.example`. Compose refuses
to start if `DB_ROOT_PASSWORD`, `DB_PASSWORD` or `JWT_SECRET` is missing and says which one.
The values in `.env.example` start the app as they are, but they are public: for real
use, change the passwords and generate a new `JWT_SECRET`. The passwords are set when the
volume is created, so changing them later needs `docker compose down -v`.

### Useful commands
| Command | What it does |
|---|---|
| `docker compose up --build` | builds the images and starts everything |
| `docker compose up -d` | starts in the background, without rebuilding |
| `docker compose ps` | shows the state of the three services |
| `docker compose logs -f backend` | follows the backend output |
| `docker compose config` | checks the file and shows the final configuration |
| `docker compose down` | stops everything, keeps the data |
| `docker compose down -v` | deletes the data; `schema.sql` runs again on the next start |

### Test from scratch
```bash
docker compose down -v      # deletes the local data
git clone https://github.com/Rovlda/AutoTrack test-final
cd test-final
cp .env.example .env
docker compose up --build
```
Expected: the app opens on http://localhost:8080, login works and the list loads, a refresh
on `/interventii/1` shows the same page, and the data is still there after
`docker compose down` and `docker compose up -d`.

## Stage 12 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S12-R1 | on a clean clone, compose up --build starts all three services | [docker-compose.yml](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/docker-compose.yml), [backend/Dockerfile](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/backend/Dockerfile), [frontend/Dockerfile](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/frontend/Dockerfile) | clone, cp .env.example .env, up |
| S12-R2 | app opens on 8080 and login works | [docker-compose.yml#L35 (CORS_ORIGIN)](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/docker-compose.yml#L35), [docker-compose.yml#L54 (VITE_API_URL)](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/docker-compose.yml#L54) | open localhost:8080 |
| S12-R3 | refresh on a detail page is not a 404 | [frontend/nginx.conf#L7-L10 (try_files)](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/frontend/nginx.conf#L7-L10) | refresh /interventii/1 |
| S12-R4 | data survives compose down + up | [docker-compose.yml#L17-L21 (db_data)](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/docker-compose.yml#L17-L21), [volumes](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/docker-compose.yml#L62-L63) | down, up, check |
| S12-R5 | .env.example in the repo, .env not | [.env.example](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/.env.example), [.gitignore](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/.gitignore) | repo file list |
| S12-R6 | package-lock.json committed for both projects | [backend/package-lock.json](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/backend/package-lock.json), [frontend/package-lock.json](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [README.md](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/README.md#stage-12-docker-compose), [ai-log/etapa-12.md](https://github.com/Rovlda/AutoTrack/blob/a357eac77820f91675986251fef752be047bafc1/ai-log/etapa-12.md) | read |
| S12-R8 | commit "Stage 12" pushed | [Stage 12 commit](https://github.com/Rovlda/AutoTrack/commit/a357eac77820f91675986251fef752be047bafc1) | commit history |


## Interface design
The interface was redesigned after Stage 12. The routes, the API and the `data-testid`
attributes are unchanged.

- **Dashboard** (`Bord.jsx`): a greeting, a tachometer with the share of completed
  interventions (`Turometru.jsx`) and a technical drawing of the car (`Masina.jsx`). Every
  system on the drawing shows how many interventions it has; an amber light means that
  something is still pending. Clicking a system filters the list.
- **Filters** (`Filtre.jsx`): by system, by status and by text. The search ignores
  diacritics, so `marsarier` finds `marșarier`.
- **Feedback**: a short confirmation message after adding, completing or deleting.
- **Illustrations** (`Scena.jsx`): an animated night drive on the login, register, about
  and 404 pages. All the drawings are SVG and CSS made for this project, without external images.
- **Detail page**: the system of the intervention is marked on the drawing of the car.
- **Theme**: the colors are CSS variables in `index.css`, with light and dark values in one
  place (`light-dark()`). Red is used only for delete and errors. The font is Barlow,
  installed from `@fontsource/barlow`, so it works offline.
- **Accessibility**: visible focus, labels for the icon buttons, and no animations when the
  system asks for reduced motion (`prefers-reduced-motion`).
- **Responsive**: two columns on desktop, one column under 700px.
