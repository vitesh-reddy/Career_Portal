# Career Portal — Client (Frontend)

A React + TypeScript single-page application for the Career Portal. Users can browse jobs, view details, and apply; admins can manage jobs and view applicants.

## Tech stack

- React 18 + TypeScript
- Vite 6 (React SWC)
- React Router 6
- Axios
- React Hook Form + Zod (validation)
- Tailwind CSS v4
- Lucide React (icons)
- Sonner / react-hot-toast (notifications)

## Project structure

```
client/
  src/
    api/               # Axios instance and API helpers
    components/        # UI and feature components (admin, user, ui)
    contexts/          # React context providers (Auth, Job)
    pages/             # Route pages (admin, auth, user)
    routes/            # Route guards and helpers
    styles/            # Global styles (Tailwind)
    utils/             # Utilities (cn, helpers)
    App.tsx            # App shell and routes
    main.tsx           # App bootstrap
  vite.config.ts       # Dev server, aliases, build
```

Path aliases (configured in `vite.config.ts`): `@`, `@components`, `@pages`, `@contexts`, `@api`, `@utils`, `@styles`, `@routes`.

## Environment variables

Create `client/.env` from `client/.env.example`:

```
VITE_API_BASE_URL=http://localhost:3000
# Example production:
# VITE_API_BASE_URL=https://api.careerportal.com
```

`VITE_API_BASE_URL` must point to the backend API (local dev or your ALB/API domain in AWS).

## Scripts

- `npm run dev` — start the dev server on `http://localhost:5175`
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally
- `npm run format` — format code with Prettier

The dev server port is set to 5175 in `vite.config.ts`.

## Local development

1. Install Node.js 18 or newer.
2. From `client/`, install dependencies: `npm install`.
3. Configure `client/.env` with `VITE_API_BASE_URL`.
4. Start the app: `npm run dev`.
5. Open `http://localhost:5175`.

Ensure the backend is running and CORS allows the client origin.

## Build and deploy

1. Build: `npm run build` (outputs to `client/dist`).
2. Deploy the contents of `dist/` to Amazon S3 (static website hosting) or use it as a CloudFront origin.
3. Invalidate CloudFront cache on each release to serve the latest assets.

See `../DEPLOYMENT_AWS.md` for the complete 3‑tier deployment guide (S3 + CloudFront, EC2, Aurora, CloudWatch).

## Styling and UI

- Tailwind CSS v4 is used for utility-first styling.
- Reusable UI primitives are under `src/components/ui/`.

## Troubleshooting

- API 4xx/5xx: verify `VITE_API_BASE_URL` and that the backend is reachable.
- CORS issues: backend must include `CLIENT_URL` in allowed origins.
- Port already in use: update `vite.config.ts` or free the port 5175.
- Empty lists: confirm database is seeded and the server is connected to the right DB.
