# Stage 11 - AI Log

Tool: Claude (Anthropic).
Date: 7 December 2026.

## Context
Implement Stage 11 from TW_Etapa11_Ghid.pdf in AutoTrack: user accounts with
register, login and logout, hashed passwords, JWT-protected routes and data
separated per user.

## Assistance received
- Installed `bcryptjs` and `jsonwebtoken`; added `JWT_SECRET` and
  `JWT_EXPIRES_IN` to `backend/.env.example` and the startup check in `server.js`.
- Replaced the demo user in `database/schema.sql` with Ana and Bogdan
  (password `parola123` as a bcrypt hash) and different interventions for each.
- Wrote `routes/auth.js` (register, login, me): validation, 409 for a duplicate
  email, the same 401 message for unknown email and wrong password, no hash in
  responses.
- Wrote `middleware/auth.js` (`requireAuth`) and protected `/interventii` in `app.js`.
- Replaced `DEMO_USER_ID` with `req.user.id` in all queries of `routes/interventii.js`.
- Frontend: token handling and auth functions in `api.js`, `AuthContext`,
  `ProtectedRoute`, `LoginPage`, `RegisterPage`, `AuthForm.module.css`,
  `AuthProvider` in `main.jsx`, public and private routes in `App.jsx`, user name
  and logout button in `Layout`, updated About page and README.

## Verification
- The server exits with a clear message when `JWT_SECRET` is empty.
- curl: 401 without token and with an invalid token; Ana sees only her 3
  interventions, Bogdan only his 2; 404 for GET, PATCH and DELETE on the other
  user's intervention; a `user_id` sent in the body is ignored; wrong password
  and unknown email give the same 401; duplicate email 409; short password 400.
- The `users` table contains only `$2b$10$...` hashes.
- `npm run build` and `npm run lint` passed.
- Browser test on the compiled app: private page redirects to `/login` and
  returns to it after login, wrong password message, refresh keeps the session,
  logout clears it, Ana and Bogdan see different lists, Bogdan gets "not found"
  on Ana's item, duplicate email error on register, a new account sees an empty
  list, an invalid saved token sends the user to login.
