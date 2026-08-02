# Rabbi Global Academy

A React + Vite website for Karnataka's premier abacus academy.

## Stack

- **Frontend**: React 18, Vite, Tailwind CSS v3, Radix UI, React Router v6
- **Backend**: Node.js + Express (`api-server.js`) — stores data in JSON files under `data/`
- **No database required** — all persistence is JSON file-based

## How to run

Two workflows run in parallel:

| Workflow | Command | Port |
|---|---|---|
| Backend API | `node api-server.js` | 3001 |
| Start application | `npm run dev` | 5000 (proxies `/api` → 3001) |

Start both with the **Run** button, or restart them individually from the Workflows panel.

The frontend is visible at port 5000 (mapped to external port 80).

## Folder structure

```
src/
  pages/       # Page components (Home, About, Courses, Admin, etc.)
  components/  # Shared UI components
  contexts/    # React contexts
  hooks/       # Custom hooks
  lib/         # Utilities
data/          # JSON data files (events, gallery, enquiries, franchise, portal users…)
public/images/ # Static image assets
api-server.js  # Express backend (2200+ lines) — handles all /api/* routes
db/            # SQL schema (legacy reference — not used; backend is JSON-based)
public-api/    # PHP API files (legacy reference — not used; backend is Node.js)
```

## Admin access

Default admin password is set in `api-server.js` (`ADMIN_PASSWORD`). Override via the `ADMIN_PASSWORD` environment variable (recommended for production).

## Deployment

The Express server also serves the built frontend in production:
- Build: `npm run build`
- Run: `PORT=5000 node api-server.js`

## User preferences

<!-- Add any remembered preferences here -->
