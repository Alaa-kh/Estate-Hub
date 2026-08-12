# EstateHub

Full-stack real estate platform with JWT authentication, feature-first React architecture, and a REST API.

## Stack

- **Frontend:** React 19, TypeScript, Vite, Redux Toolkit, TanStack Query, React Router, React Hook Form, Zod, Axios, i18next, SCSS modules
- **Backend:** Express, JWT, bcrypt, in-memory seeded data

## Architecture

```
src/
  app/          # providers, router, layouts, store, styles
  features/     # auth, properties, favorites, profile
  shared/       # api client, config, errors, i18n, UI primitives
server/         # REST API
```

Layer flow: UI → hooks/services → API client → backend. DTOs are mapped to domain models before reaching the UI.

## Quick start

```bash
npm install
npm run dev
```

- Web: http://localhost:5173
- API: http://localhost:4000/api/health

## Demo accounts

| Role  | Email                 | Password      |
|-------|-----------------------|---------------|
| Agent | agent@estatehub.com   | Password123!  |
| Buyer | buyer@estatehub.com   | Password123!  |

## Scripts

- `npm run dev` — API + Vite together
- `npm run dev:web` — frontend only
- `npm run dev:api` — API only
- `npm run build` — production build
- `npm run build:pages` — production build + SPA `404.html` for GitHub Pages

## GitHub Pages

The built site is published to the `gh-pages` branch. Every push to `main` rebuilds and updates it via `.github/workflows/deploy-pages.yml`.

**One-time setup in the GitHub repo:**

1. Open **Settings → Pages**
2. **Source:** Deploy from a branch
3. **Branch:** `gh-pages` / `/ (root)` → Save

Live URL: `https://alaa-kh.github.io/Estate-Hub/`

GitHub Pages is static-only, so the production build uses an in-browser mock API (`VITE_USE_MOCK_API=true`) with the same demo accounts and seed listings. Local development still uses the Express API.

## Features

- Register / login / logout with access + refresh tokens
- Protected routes and agent-only listing creation
- Property search, filters, pagination, detail pages
- Favorites for authenticated users
- EN / AR localization with RTL
- Loading / empty / error states on every data screen
