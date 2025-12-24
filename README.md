# Enginow Full-Stack Demo

This project turns the static Enginow site into a small full-stack app. The contact form talks to an Express API backed by MongoDB, and an admin page shows saved submissions end to end.

## Tech Stack
- Frontend: HTML, CSS, vanilla JS (fetch)
- Backend: Node.js, Express, MongoDB (Mongoose), Joi validation
- Deployment targets: Netlify/Vercel/GitHub Pages (frontend), Render/Railway (backend), MongoDB Atlas (database)

## Project Structure
- `index.html`, `contact.html`, `admin.html`, `style.css`, `config.js`, `app.js` – static frontend pages/assets
- `server.js` + `src/` – Express API for contact submissions

## API
- `GET /api/health` – health check
- `POST /api/contact` – submit a message `{ name, email, phone?, message }`
- `GET /api/contact` – list messages (newest first)

Validation: name (2-80 chars), email (valid), phone (10-15 digits, optional), message (10-1000 chars). Errors return `400` with details; unexpected errors return `500`.

## Database Schema
`Contact` collection (`server/src/models/contact.js`)
- `name: String`
- `email: String`
- `phone: String`
- `message: String`
- `createdAt: Date` (auto)

## Local Setup
1) Backend
- Create `.env` based on `.env.example` (set `MONGODB_URI`, `ALLOWED_ORIGINS`, `PORT`)
- Install deps: `npm install`
- Run dev server: `npm run dev` (or `npm start`)
- The API defaults to `http://localhost:4000`

2) Frontend
- Update `config.js` `API_BASE_URL` if your backend is not on `http://localhost:4000`
- Open `contact.html` locally (Live Server) to submit; view saved entries on `admin.html`

## Deployment Guide (manual steps)
- Backend: deploy the Node project (root) to Render/Railway. Set env vars (`MONGODB_URI`, `ALLOWED_ORIGINS` with your frontend URL, `PORT` if required). Note the deployed API URL.
- Frontend: deploy the static root (HTML/CSS/JS) to Netlify/Vercel/GitHub Pages. In `config.js`, set `API_BASE_URL` to your deployed backend URL and redeploy.
- Database: provision MongoDB Atlas, create a database user, and use its connection string in `MONGODB_URI`.
- Verify live flow: submit via live `contact.html` → data should appear via `GET /api/contact` and on `admin.html`.

## Screenshots To Capture (for submission)
- Contact form submission success message
- MongoDB Atlas collection showing saved document (hide credentials)
- Admin dashboard showing table rows

## Notes
- Secrets are loaded from `.env`; never commit `.env`.
- CORS is restricted via `CLIENT_ORIGIN` (comma-separated origins).
- `config.js` is the single place to point the frontend at a new backend URL.

# Enginow Full-Stack (Task 4)

This repository upgrades the static Enginow site (Tasks 1–3) into a basic full-stack app with a Node.js + Express backend, MongoDB persistence, and an admin dashboard to read stored contact submissions.

## Project Structure
- `index.html`, `courses.html`, `blog.html`, `about.html`, `contact.html`, `admin.html`: Frontend pages
- `style.css`, `components.css`: Styling
- `app.js`: Frontend logic for contact submission + admin dashboard fetch
- `server.js`: Express entry point
- `src/config/db.js`: MongoDB connection helper
- `src/models/Contact.js`: Mongoose schema
- `src/controllers/contactController.js`: API handlers
- `src/routes/contactRoutes.js`: API routes
- `src/middleware/*`: Validation + error handling
- `.env.example`: Environment variables template

## Tech Stack
- Frontend: HTML, CSS, vanilla JavaScript
- Backend: Node.js, Express, Helmet, CORS, Morgan
- Database: MongoDB Atlas (or any MongoDB instance)

## API Routes
- `GET /health` — health check
- `POST /api/contact` — create a submission  
  Body: `{ name, email, phone?, message }`
- `GET /api/contact` — list submissions (newest first)

Responses are JSON in the shape `{ success, data?, message?, errors? }`.

## Environment Variables
Copy `.env.example` to `.env` and fill in:
- `PORT` — server port (default 4000)
- `MONGODB_URI` — Mongo connection string
- `ALLOWED_ORIGINS` — comma-separated list of allowed frontend URLs (e.g., `http://localhost:4000,https://your-site.netlify.app`)

## Running Locally
1. Install dependencies: `npm install`
2. Start backend: `npm run dev` (or `npm start`)
3. Open `contact.html` or `admin.html` in a browser. Set the API base URL via the `<meta name="api-base-url">` tag in each page (defaults to `http://localhost:4000`).

## Deployment
- Frontend: deploy static files (Netlify/Vercel/GitHub Pages). Update the `<meta name="api-base-url">` content in `contact.html` and `admin.html` to point at the live backend.
- Backend: deploy `server.js` (Render/Railway/Cyclic). Add environment variables there and include your frontend URL in `ALLOWED_ORIGINS`.
- Database: MongoDB Atlas (recommended). Use an SRV URI in `MONGODB_URI`.

## Screenshots to Capture (for submission)
- Form submission success
- MongoDB collection showing inserted documents
- Admin dashboard table populated from the API

## Notes
- Contact form validation runs on both client and server.
- Admin dashboard is read-only by design (no edit/delete per requirements).

