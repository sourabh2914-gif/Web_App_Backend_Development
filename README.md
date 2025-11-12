# Fullstack Todo App (Frontend + Backend)

This repository contains a small fullstack example: a Node/Express + MongoDB backend and a React (Vite) frontend. It implements a minimal authentication flow (JWT) and an items/tasks CRUD API protected by authentication.

This README documents the project structure, how to run the app locally, where the important files live, environment variables, and common troubleshooting steps.

---

## Table of contents
- Project overview
- Quick start (run locally)
- Project structure (what's in frontend/ and backend/)
- Environment variables
- Important files and where to look
- How authentication works
- MongoDB Atlas notes and troubleshooting
- Common errors and fixes
- Tests / helper scripts
- Contributing / next steps

---

## Project overview

- Backend: Node.js + Express + Mongoose (MongoDB). Provides JSON REST API for authentication and item management (CRUD). JWT for authentication.
- Frontend: React (Vite) with a small component library (Tailwind-like utility classes are used in markup). The frontend calls the backend API and stores the JWT in localStorage.

The app is intentionally small and meant as a learning / starter project.

---

## Quick start (run locally)

Prerequisites:
- Node.js (v16+ recommended)
- npm (comes with Node.js)
- A MongoDB Atlas cluster or local MongoDB server

Run the backend

PowerShell (from project root):

```powershell
cd .\backend
npm install
# create a .env file (see Environment Variables below)
npm run dev
```

Run the frontend

PowerShell (from project root):

```powershell
cd .\frontend
npm install
# create a .env file (see Environment Variables below)
npm run dev
```

Open the browser at the Vite dev server URL (usually http://localhost:5173) and the backend is on port 5000 by default.

---

## Project structure (high level)

Root
- backend/
	- package.json — backend dependencies & scripts
	- src/
		- app.js — express app, routes, middleware
		- server.js — server bootstrap and DB connection
		- config/ — DB helpers (mongoose connection helpers)
		- controllers/ — route handlers (authController, itemsController)
		- middleware/ — auth, error handling
		- models/ — Mongoose models (User, Item)
		- routes/ — express routes (auth, items)
		- scripts/ — helper scripts (test-mongo.js)
	- .env — environment variables for backend (not committed)

- frontend/
	- package.json — frontend dependencies & scripts
	- src/
		- main.jsx — app entry (wrapped in AuthProvider & BrowserRouter)
		- App.jsx — routes and page layout
		- index.css — global styles / Tailwind imports
		- pages/ — Login.jsx, Register.jsx, Dashboard.jsx
		- components/ — Navbar.jsx, Sidebar.jsx, ProtectedRoute.jsx
		- services/api.js — axios wrapper and API helper functions
		- context/AuthContext.jsx — centralized auth state (login/logout/user)
	- .env — frontend env (VITE_API_BASE_URL)

This layout keeps the frontend and backend separated so you can run them independently.

---

## Environment variables

Backend `.env` (backend/.env):

- PORT (optional) — e.g. `5000`
- MONGO_URI — MongoDB connection string. Example (Atlas):
	`mongodb+srv://<user>:<password>@cluster0.abcd.mongodb.net/<dbname>?retryWrites=true&w=majority`
- JWT_SECRET — secret used to sign tokens (set to a secure secret for production)
- FRONTEND_ORIGIN — allowed CORS origin (e.g. `http://localhost:5173`)

Frontend `.env` (frontend/.env):

- VITE_API_BASE_URL — the API base URL exposed to the client. Example:
	`VITE_API_BASE_URL=http://localhost:5000/api`

Notes:
- Frontend uses `import.meta.env.VITE_API_BASE_URL` (Vite) — do not use `process.env` in client code.
- Never commit `.env` files with secrets.

---

## Important files to inspect

- Backend
	- `src/config/db.js` / `src/config/connection.js` — mongoose connect/ disconnect logic and retry/backoff
	- `src/server.js` — startup sequence. The updated server starts after DB connection and sets graceful shutdown hooks.
	- `src/controllers/authController.js` — register/login/me handlers (JWT creation + password hashing)
	- `src/controllers/itemsController.js` — CRUD for items, uses `req.user` from auth middleware

- Frontend
	- `src/context/AuthContext.jsx` — centralizes auth state, provides `login(token)` and `logout()` and exposes `user`
	- `src/services/api.js` — axios instance that reads token from localStorage and sets Authorization header; uses `import.meta.env.VITE_API_BASE_URL`
	- `src/components/Navbar.jsx` and `src/components/Sidebar.jsx` — layout and navigation
	- `src/pages/Dashboard.jsx` — main page that lists items and contains the add/edit form

---

## How authentication works

1. User registers via `/api/auth/register` providing name/email/password. Backend hashes password, creates user and returns a JWT.
2. User logs in via `/api/auth/login` and receives a JWT.
3. Frontend stores JWT in `localStorage.token` (AuthContext.login stores the token and fetches user via `/api/auth/me`).
4. The axios instance (frontend/src/services/api.js) attaches `Authorization: Bearer <token>` automatically for requests.
5. Backend has `auth` middleware that verifies the token and sets `req.user` (id) for protected routes.

Note: The frontend uses an `AuthProvider` (React Context) to provide `user`, `login`, and `logout` across components.

---

## MongoDB Atlas notes and troubleshooting

- If you see MongooseServerSelectionError: Could not connect to any servers in your MongoDB Atlas cluster — common causes:
	- Your IP is not whitelisted in Atlas Network Access (add your IP or `0.0.0.0/0` for temporary testing)
	- Incorrect username/password or missing database user permissions
	- Cluster paused or network/DNS issues

Steps to debug:
1. Confirm `MONGO_URI` in backend/.env is correct (do not post it publicly).
2. From your dev machine run `npm run test-mongo` in `backend/` — a small script (`scripts/test-mongo.js`) attempts a connection and prints the full error.
3. Check Atlas -> Network Access -> Add IP Address -> Add Current IP Address.
4. If DNS/SRV resolution fails, try the non-SRV connection string (Atlas provides both formats).

---

## Common errors & fixes

- Frontend: `Uncaught ReferenceError: process is not defined` — this happens when client code uses `process.env` instead of `import.meta.env` with Vite. Fix: use `import.meta.env.VITE_...`.
- Backend: `useNewUrlParser/useUnifiedTopology` warnings — Mongoose 6+ uses modern settings by default; remove deprecated options from `mongoose.connect()`.
- 401/403 on protected endpoints — ensure `localStorage.token` exists and is valid; verify the token returned from login and that `api.js` attaches Authorization header.

---

## UX / Layout notes (what I changed during work on this repo)

- The frontend layout includes a persistent sidebar on `md+` screens and a slide-in sidebar on small screens. The main content (`<main>`) is padded on the left (`md:pl-64`) so it does not get covered by the persistent sidebar.
- Auth state is provided by `AuthContext` so components can react to login/logout without custom events.
- Sidebar displays user initials in a circular avatar (generated from user name or email prefix).

If you want to adjust spacing or styles, see `src/index.css` (global small utilities) and the component classes.

---

## Scripts / helper commands

- Backend
	- `npm run dev` — start backend with nodemon (auto-restart)
	- `npm run start` — start node server
	- `node scripts/test-mongo.js` or `npm run test-mongo` — quick connection test using MONGO_URI

- Frontend
	- `npm run dev` — start Vite dev server
	- `npm run build` — create production build (if configured)

---

## Contributing / next steps

- If you plan to continue this project you might consider:
	- Adding unit/integration tests for backend endpoints (jest/supertest)
	- Adding form validation on the backend and frontend
	- Replacing localStorage JWT with httpOnly cookies for better security
	- Improving UX with loading states and server error displays
	- Adding a user settings/profile page and file uploads for avatars

---

## Troubleshooting development server

- If the frontend dev server reports build errors after edits, try clearing Vite cache and restarting:
	```powershell
	rm -r node_modules/.vite || true
	npm run dev
	```
- If you see a React hook or Router error about `useLocation()` / `useNavigate()`, ensure the app is wrapped in a `<BrowserRouter>` (this repo wraps the app at `src/main.jsx`).

---

If you'd like, I can also:
- Add a short developer checklist (how to create an Atlas user, how to rotate secrets)
- Add sample `.env.example` files for frontend and backend
- Add small visual tests or a simple Cypress config for E2E checks

Happy to make any of those improvements — tell me which one you'd like next.

