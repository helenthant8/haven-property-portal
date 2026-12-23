# Haven Vercel deployment plan

## Hosting layout

- Vercel serves the Vite frontend and the Express API as a Node.js function from this repository.
- Prisma uses a managed PostgreSQL database. SQLite is not reachable from Vercel's serverless functions and cannot persist there.
- The frontend calls `/api/v1` on its own Vercel origin in production. Local development continues to call `http://localhost:4000/api/v1`.
- Session cookies remain HTTP-only, secure and same-site in production.

## Setup

1. Set the Vercel project Root Directory to the repository root (`.`), then deploy the repository's `vercel.json` configuration. It installs both project packages, builds backend and frontend, and publishes `frontend/dist`.
2. Connect a managed PostgreSQL database to the Vercel project. Configure its direct connection as `DATABASE_URL` and pooled connection as `DATABASE_URL_POOLED` for Production. Keep credentials in Vercel environment variables, never in Git.
3. The production Vercel build generates Prisma and applies the checked-in PostgreSQL migration before building the API. Preview deployments do not run production migrations and do not receive Production database credentials.
4. Do not run the demo seed on production: it installs public shared passwords. Use the app's account registration to create real test accounts and owner listings.
5. Verify `https://haven-property-portal.vercel.app/api/v1/health`, public listing search, account registration, login, and owner listing creation.

SQLite migrations are retained in `backend/prisma/sqlite-migrations-archive/` for reference. The active Prisma migration history is PostgreSQL-only.
