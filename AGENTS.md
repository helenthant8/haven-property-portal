# Agent instructions

These instructions apply to the whole repository. Read this file before making changes. If a subdirectory contains a nearer `AGENTS.md`, follow it as well; the more specific instructions add to these unless they directly conflict.

## Project at a glance

- This is Haven, a property portal for browsing homes for sale or rent in Yangon and Mandalay.
- `frontend/` is the React 19, TypeScript, Vite web application. It uses Tailwind CSS 4 and shadcn/ui conventions.
- `backend/` is the Node.js, Express 5, TypeScript API. It uses Prisma 7 and SQLite for local development.
- `mobile/` is the Expo and React Native app for iOS and Android. It uses the same versioned API as the web app; do not add a second backend or move authoritative business rules into either client.
- `SPEC.md` is the product and acceptance specification. Read the relevant sections before changing user-facing behavior or domain rules. Keep `README.md` and the project READMEs accurate when setup or architecture changes.

## Working in this repository

- Keep frontend and backend responsibilities separate. The backend owns validation, authorization, persistence, and business rules; do not duplicate domain logic in the frontend or add a second backend.
- Preserve the existing project structure and TypeScript conventions. Make focused changes that fit the current code instead of introducing a framework or dependency without a clear need.
- Inspect nearby code and existing scripts before editing. Do not overwrite user changes or unrelated work.
- Do not edit generated Prisma client files under `backend/src/generated/prisma/`. Change the Prisma schema or source configuration and regenerate the client using the documented workflow when needed.
- Keep environment-specific values and secrets in environment variables. Update `.env.example` with placeholder values when configuration changes; never commit real credentials, local database contents, or production secrets.
- Treat demo accounts and seeded listings as local development data only. Do not present seeded inventory as verified real properties.
- Keep accessibility and responsive behavior in mind: use semantic controls, associated form labels, keyboard-accessible interactions, visible focus, and useful image alt text.
- When editing project UI translations in any supported language, follow `.agents/skills/portal-localization/SKILL.md`.
- When editing Burmese UI translations or adding Burmese interface strings, also follow `.agents/skills/burmese-translation/SKILL.md`.

## React and frontend practices

These rules apply to `frontend/` and its React 19, TypeScript, Vite, React Router, Tailwind CSS 4, and shadcn/ui stack.

- Use function components and React hooks. Keep components focused on one UI responsibility, and extract repeated or independently understandable UI into nearby components instead of growing a single page or `App.tsx` indefinitely.
- Type component props and API data explicitly. Reuse shared domain types from the frontend API layer; avoid `any`, unsafe casts, non-null assertions, and duplicated API shapes. Narrow unknown or optional values before using them.
- Keep state as close as practical to the components that own it. Derive values from existing props/state during render rather than storing redundant state or synchronizing it with effects. Use `useMemo` and `useCallback` only when they prevent a measured or clear performance issue or stabilize a required dependency.
- Use effects to synchronize with external systems such as network requests, browser APIs, subscriptions, or timers. Include every reactive dependency, clean up subscriptions/timers, and prevent stale requests from updating state when inputs change or a component unmounts. Do not use effects for ordinary calculations or event-driven work.
- Keep HTTP calls, API base URL handling, and response/error parsing in the existing API layer (`frontend/src/api.ts`). Pages should handle user-facing loading, empty, validation, and error states; do not silently swallow failures that a user needs to understand.
- Use React Router links and navigation for route changes. Keep shareable search/filter/page state in URL search parameters where appropriate, and use router APIs rather than reading or changing `window.location` directly.
- Give mapped elements stable keys from their data. Do not use array indexes when items can be inserted, removed, filtered, or reordered.
- Use native HTML controls and semantic elements first. Provide labels, accessible names for icon-only buttons, keyboard operation, visible focus, meaningful image alt text, and appropriate disabled/loading states. Do not use clickable `div` or `span` elements as controls.
- Prefer existing shadcn/ui components and shared styles where suitable. Use Tailwind utilities and the project's CSS conventions; avoid adding a styling system, component library, or dependency for a local need.
- Keep presentation and domain rules separate. The frontend may guide input and display validation feedback, but the backend remains authoritative for validation, permissions, and business rules.
- Preserve localization behavior: user-facing strings belong in the existing locale/i18n flow. Follow `.agents/skills/portal-localization/SKILL.md`; for Burmese UI translations, also follow `.agents/skills/burmese-translation/SKILL.md`.
- Keep the interface responsive and cover the product's loading, empty, validation, and error states. Follow the relevant `SPEC.md` acceptance criteria before changing user-visible behavior.

## React Native and mobile practices

These rules apply to `mobile/` and its Expo SDK 58, React Native, TypeScript, and Expo Router stack.

- Use Expo Router for navigation and follow the existing route and layout structure under `mobile/src/app/`.
- Reuse the existing mobile API and session layers (`mobile/src/api.ts` and `mobile/src/session.tsx`). Keep requests pointed at the configured `EXPO_PUBLIC_API_BASE_URL`; do not hard-code machine-specific or production URLs.
- The API is authoritative for validation, authentication, authorization, ownership, and listing rules. Preserve the existing cookie-based session behavior and do not expose credentials or tokens in app storage or logs.
- Build native screens with React Native primitives and the existing shared UI helpers. Keep controls accessible, touch targets usable, and layouts readable across supported device sizes; provide loading, empty, validation, and error states.
- Keep platform-specific configuration in Expo config and document required environment variables in `mobile/README.md`. Use HTTPS for production API traffic.
- Check the relevant `SPEC.md` mobile requirements before changing mobile behavior. Keep the mobile README accurate when setup or supported flows change.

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

Mobile (`mobile/`):

```sh
npm install
npx expo start
```

Use Node.js 22.13 or newer for Expo SDK 58. Set `EXPO_PUBLIC_API_BASE_URL` to the versioned API URL reachable from the device, as described in `mobile/README.md`.

The frontend's production build is `npm run build` in `frontend/`; the API TypeScript build is `npm run build` in `backend/`; mobile type checking is `npm run typecheck` in `mobile/`. Use the existing scripts rather than inventing alternate setup commands. Do not run tests or builds unless the user asks for verification or they are necessary to complete the requested change.

## Before finishing

- Review the final diff for accidental changes, secrets, generated files, and consistency with `SPEC.md`.
- If behavior, setup, or configuration changed, update the matching documentation.
- Report what changed and any verification actually performed; do not claim checks that were not run.
