# Property Portal API

Node.js, Express, TypeScript and Prisma 7 API with a local SQLite database. Run these commands from this folder:

See [API Guide](API.md) for endpoints, authentication, and request conventions.

```sh
npm install
cp .env.example .env
npm run prisma:generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

The API listens on `http://localhost:4000`; health check: `/api/v1/health`. Set `DATABASE_URL` and `FRONTEND_ORIGIN` in `.env`. Sessions use high-entropy random tokens stored as hashes and are sent in HTTP-only cookies. Use HTTPS in production. Demo listings use Unsplash-hosted property photographs and include five photos per listing; uploads can be added behind the existing `ListingImage` model.

Development-only demo accounts (password for all: `DemoPass123!`):

- Admin: `admin@propertyportal.local`
- Owner: `owner.yangon@propertyportal.local`
- Owner: `owner.mandalay@propertyportal.local`
- Guest: `guest@propertyportal.local`

Never use these credentials outside local development. `npm run db:seed` is safe to repeat and updates its sample users and listings.
