# API Guide

Base URL: `http://localhost:4000/api/v1` (local development). The API uses JSON. Send browser requests with credentials enabled to use the HTTP-only session cookie.

## Authentication

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Public | Create a Guest or Owner account and sign in |
| `POST` | `/auth/login` | Public | Sign in |
| `POST` | `/auth/logout` | Public | Sign out and clear the session |
| `GET` | `/auth/me` | Public | Get the current user, or `null` |

Registration accepts `email`, `password`, `displayName`, optional `phone`, and optional `role` (`GUEST` or `OWNER`). Login accepts `email` and `password`.

## Listings and favorites

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Health check |
| `GET` | `/listings` | Public | Search published listings |
| `GET` | `/listings/:id` | Public | Get a published listing |
| `GET` | `/favorites` | Signed-in | List your favorites |
| `POST` | `/favorites/:listingId` | Signed-in | Add a favorite |
| `DELETE` | `/favorites/:listingId` | Signed-in | Remove a favorite |

Listing search accepts optional `city` (`YANGON`, `MANDALAY`), `transaction` (`SALE`, `RENT`), `propertyType` (`APARTMENT`, `HOUSE`, `LAND`, `COMMERCIAL`), `minPrice`, `maxPrice`, `bedrooms`, `sort` (`newest`, `price_asc`, `price_desc`), `page`, and `limit` (1–40). Results include `items`, pagination details, and total count.

## Owner and admin

Owner or admin access is required for `/owner/listings` (`GET` list, `POST` create, `GET` or `PATCH` `/:id`). Owners can manage their own listings; admins can manage all listings.

Admin access is required for:

- `GET /admin/summary`, `GET /admin/listings?status=...`, and `POST /admin/listings/:id/archive|restore`
- `GET /admin/users` and `PATCH /admin/users/:id` (body: `{"active":false}`)
- `GET /admin/categories`, `POST /admin/categories`, and `DELETE /admin/categories/:id`

Listing prices are integer MMK amounts. Rental listings require `rentPeriod` (`MONTHLY` or `YEARLY`); sale listings omit it. New listings accept `DRAFT` or `PUBLISHED` status.

## Responses and errors

Successful responses are JSON. Errors use `{ "error": { "message": "..." } }`; invalid fields may also include `details`. Common status codes are `400` (invalid input), `401` (sign-in required), `403` (insufficient access), `404` (not found), and `409` (email already registered).

For cookie-based requests from a browser, include credentials (for example, `fetch(url, { credentials: "include" })`). Configure `FRONTEND_ORIGIN` for the client origin.
