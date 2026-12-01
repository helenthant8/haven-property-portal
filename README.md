# Haven Property Portal

A responsive property portal for people browsing homes for sale and rent in Yangon and Mandalay. The initial release keeps the web frontend and API in separate projects; native mobile work is reserved for a later phase.

## Projects

- `frontend/` — React, TypeScript, Vite, Tailwind and shadcn/ui preset `b6sUdwFcm`.
- `backend/` — Express, TypeScript, Prisma 7 and SQLite.
- `mobile/` — reserved for later native iOS and Android development.

## Local setup

Use Node.js 20 or newer. In one terminal:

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

Open the Vite URL (usually `http://localhost:5173`). The API defaults to `http://localhost:4000/api/v1`; set `VITE_API_BASE_URL` to change it. The API health check is `/api/v1/health`.

## Demo accounts

All local demo accounts use `DemoPass123!`:

- Admin: `admin@propertyportal.local`
- Yangon owner: `owner.yangon@propertyportal.local`
- Mandalay owner: `owner.mandalay@propertyportal.local`
- Guest: `guest@propertyportal.local`

These are development-only credentials and must never be used in production. Seed data is clearly marked sample inventory and uses property photographs hosted by Unsplash; sample listings are not verified real-world inventory.
