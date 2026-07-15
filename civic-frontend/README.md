# NagarFix — Civic Issue Tracker (Frontend)

React + Vite + Tailwind + Leaflet frontend for the civic issue tracker. Verified to
build cleanly (`npm run build`) and to run against the live Render backend.

## Design
- **Palette**: municipal teal `#0B3B36`, clay `#C1502E` (unresolved), amber `#E8A33D`
  (in progress), cream `#F7F5F0` background
- **Type**: Space Grotesk (display) + Inter (body)
- **Signature element**: pulsing pins on the map for freshly reported, unassigned issues

## Run locally

```bash
npm install
cp .env.example .env   # points the app at your live backend by default
npm run dev
```

Open `http://localhost:5173`. To point at your local backend instead of the live
one, edit `.env` and set `VITE_API_BASE=http://127.0.0.1:8000`.

## Pages
- `/` — map + live report list (public)
- `/report` — submission form, requires login/signup
- `/track` — look up a report by its ID, see full status history
- `/admin` — admin-only status updates + analytics summary (promote a user via the
  backend's `quick_promote.py` first)

## Deploying to Netlify (matches your other projects)

1. Push this folder to a GitHub repo
2. Netlify → Add new site → Import from GitHub → select the repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variable: `VITE_API_BASE` = your Render backend URL
6. Deploy — you'll get a live URL like your other two projects

## Note on the deployed backend

`VITE_API_BASE` is already set in `.env.example` to the live Render URL from your
backend deploy. If that URL changes, update it there and in Netlify's environment
variables.
