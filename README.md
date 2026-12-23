# Haven Property Portal

A property portal for homes for sale and rent in Yangon and Mandalay, with listings across Thailand, the UAE, Oman, Germany, and the USA. It is available as a responsive web app and native iOS/Android apps; both clients use the same API.

## Projects

- `frontend/` — React, TypeScript, Vite, Tailwind and shadcn/ui preset `b6sUdwFcm`.
- `backend/` — Express, TypeScript, Prisma 7 and PostgreSQL.
- `mobile/` — Expo SDK 58, React Native, TypeScript, and Expo Router app for iOS and Android.

## Local setup

Use Node.js 20 or newer for the API and web app. Expo SDK 58 in `mobile/` requires Node.js 22.13 or newer. In one terminal:

```sh
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

In another terminal:

```sh
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`). The API defaults to `http://localhost:4000/api/v1` in local development and `/api/v1` in production. The API health check is `/api/v1/health`.

## Vercel deployment

The repository-root `vercel.json` builds the Vite frontend and exposes the Express API through a Node.js function. Connect managed PostgreSQL credentials in the Vercel Production environment. Production builds apply the checked-in Prisma migration; preview builds do not run production migrations. Do not use the shared demo seed accounts in production.

## Native app

See [mobile/README.md](mobile/README.md) for Expo setup. The app uses the same API and needs an API URL reachable from the device.

## Demo accounts

All local demo accounts use `DemoPass123!`:

- Admin: `admin@propertyportal.local`
- Yangon owner: `owner.yangon@propertyportal.local`
- Mandalay owner: `owner.mandalay@propertyportal.local`
- Guest: `guest@propertyportal.local`

These are development-only credentials and must never be used in production. Seed data is clearly marked sample inventory and uses Unsplash-hosted property photographs; listings are for demonstration and are not verified real-world inventory.
