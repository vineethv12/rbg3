# Rabbi Global Academy

A React + Vite website for Karnataka's premier abacus academy, with a Node.js/Express backend that uses local JSON files for data storage.

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS v3, Radix UI, React Router v6
- **Backend**: Node.js + Express (`api-server.js`), JSON file storage (no database required)

## Running the App

Two workflows run in parallel:

| Workflow | Command | Port |
|---|---|---|
| Backend API | `node api-server.js` | 3001 |
| Start application | `npm run dev` | 5000 |

The Vite dev server proxies `/api/*` and `/uploads/*` to the Express backend on port 3001.

## Key Directories

- `src/pages/` — Page components (Home, About, Courses, Gallery, Contact, etc.)
- `src/components/` — Shared UI components
- `src/contexts/` — React contexts
- `data/` — JSON files used as the data store by the API server
- `public/images/` — Place site images here (hero, founders, gallery, etc.)

## Admin Panel

An admin panel is available at `/admin`. Default password: set via `ADMIN_PASSWORD` environment variable (defaults to a hardcoded value in `api-server.js`).

## Images

Place images in `public/images/` matching paths used in source code:
- `public/images/hero/` — Hero section
- `public/images/founders/` — Founder & award photos
- `public/images/gallery/` — Gallery photos
- `public/images/franchises/` — Franchise partner photos

## User Preferences
