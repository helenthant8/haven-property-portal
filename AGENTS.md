# Agent instructions

These instructions apply to the whole repository. Read this file before making changes. If a subdirectory contains a nearer `AGENTS.md`, follow it as well; the more specific instructions add to these unless they directly conflict.

## Project at a glance

- This is Haven, a property portal for browsing homes for sale or rent in Yangon and Mandalay.
- `frontend/` is the React 19, TypeScript, Vite web application. It uses Tailwind CSS 4 and shadcn/ui conventions.
- `backend/` is the Node.js, Express 5, TypeScript API. It uses Prisma 7 and SQLite for local development.
- `mobile/` is reserved for a later native app phase. Do not build a mobile app as part of the current web release.
- `SPEC.md` is the product and acceptance specification. Read the relevant sections before changing user-facing behavior or domain rules. Keep `README.md` and the project READMEs accurate when setup or architecture changes.

## Working in this repository

- Keep frontend and backend responsibilities separate. The backend owns validation, authorization, persistence, and business rules; do not duplicate domain logic in the frontend or add a second backend.
- Preserve the existing project structure and TypeScript conventions. Make focused changes that fit the current code instead of introducing a framework or dependency without a clear need.
- Inspect nearby code and existing scripts before editing. Do not overwrite user changes or unrelated work.
- Do not edit generated Prisma client files under `backend/src/generated/prisma/`. Change the Prisma schema or source configuration and regenerate the client using the documented workflow when needed.
- Keep environment-specific values and secrets in environment variables. Update `.env.example` with placeholder values when configuration changes; never commit real credentials, local database contents, or production secrets.
- Treat demo accounts and seeded listings as local development data only. Do not present seeded inventory as verified real properties.
- Keep accessibility and responsive behavior in mind: use semantic controls, associated form labels, keyboard-accessible interactions, visible focus, and useful image alt text.
- When editing Burmese UI translations or adding Burmese interface strings, follow `.agents/skills/burmese-translation/SKILL.md`.

## Product and domain rules

- The supported cities are Yangon and Mandalay. The initial currency is MMK; store prices as integer Kyat amounts, not floating-point values.
- A listing transaction is `SALE` or `RENT`. Public search actions are Buy and Rent; Sell/List for sale is an Owner workflow.
- Rental listings have a rent period; sale listings do not.
- Public browsing and search expose published listings only. Draft and archived listings must not appear in public results or public detail pages.
- Owners may create and manage their own listings. Enforce ownership and role permissions in the API, not only by hiding frontend controls.
- Owners may publish immediately or explicitly save a draft. Admins can archive and restore listings. Do not add a pre-publication approval step unless the specification is deliberately changed.
- Guests can browse without an account; signed-in Guest accounts can manage favorites.
- Keep the initial release web-only. Payments, messaging, bookings, maps, identity checks, and production email/SMS are outside the initial scope described in `SPEC.md`.

## Security and data handling

- Never store, log, or return plaintext passwords. Do not expose password hashes, session tokens, or other internal security fields in API responses.
- Keep authentication cookies HTTP-only and configure secure cookie behavior appropriately for production HTTPS and local development.
- Validate request bodies, query parameters, and identifiers at the API boundary, and return consistent errors without leaking secrets or stack traces.
- Keep CORS origins configurable. Do not hard-code a production origin or weaken role/ownership checks to make a UI flow work.
- Be cautious with destructive data operations and migrations. Preserve referential integrity for users, listings, images, and favorites.

## Local development commands

Run commands from the indicated project directory. Use Node.js 20 or newer.

Backend (`backend/`):

```sh
npm install
cp .env.example .env
npm run prisma:generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

Frontend (`frontend/`):

```sh
npm install
cp .env.example .env
npm run dev
```

The frontend's production build is `npm run build` in `frontend/`; the API TypeScript build is `npm run build` in `backend/`. Use the existing scripts rather than inventing alternate setup commands. Do not run tests or builds unless the user asks for verification or they are necessary to complete the requested change.

## Before finishing

- Review the final diff for accidental changes, secrets, generated files, and consistency with `SPEC.md`.
- If behavior, setup, or configuration changed, update the matching documentation.
- Report what changed and any verification actually performed; do not claim checks that were not run.
