# Property Portal Specification

## 1. Product overview

Build a property portal for people in Myanmar to discover properties for sale or rent in Yangon and Mandalay. Owners can create and manage listings. Visitors can browse without an account, and registered users can save listings. Administrators can archive and restore listings and manage user accounts.

The product includes a responsive web application and a native iOS/Android app backed by the same versioned API.

## 2. Goals

- Make it easy to browse, search, and compare properties in Yangon and Mandalay.
- Let property owners create and manage accurate sale and rental listings.
- Let Owners publish listings immediately or save them as drafts; Admins can archive and restore listings after publication.
- Include useful local seed data and ready-to-use demo accounts for each role.
- Keep the codebase organized into separate frontend, backend, and mobile folders. Both clients use the same API and backend rules.

## 3. Project structure

The repository contains three top-level project folders:

```text
frontend/   React and Vite web application
backend/    Express API, Prisma ORM, PostgreSQL database, migrations and seed data
mobile/     Expo and React Native app for iOS and Android
```

The frontend, backend, and mobile app are active projects, each with its own package configuration and setup instructions. Do not add a second backend or duplicate business rules in either client.

## 4. Initial release scope

### Included

- Public property browsing and listing detail pages.
- Buy and rent search modes. “Sell” is the owner workflow for creating a property offered for sale.
- Yangon and Mandalay as supported cities.
- Listing search, filters, sorting, and pagination.
- Guest, Owner, and Admin accounts, sign-in, and role-based access.
- Owner listing creation, editing, immediate publishing, draft saving, and status tracking.
- Admin archiving and restoration of listings.
- Guest favorites for signed-in Guest accounts.
- Seeded users and listings suitable for local development and demonstration.
- Responsive web layouts for desktop and mobile-sized browsers.
- A web customer support chat widget with clearly labeled example Q&A answers.
- Native iOS and Android app for browsing, search, listing details, accounts, favorites, owner listing management, and admin listing moderation.

### Not included in the initial release

- Payments, deposits, booking, or rental contract workflows.
- Property owner messaging, inquiries, or appointment scheduling.
- Live customer support, agent handoff, persistence, and AI/model-backed responses.
- Maps, geocoding, or live location services.
- Identity verification, escrow, or legal/property ownership checks.
- Multiple currencies or cities beyond Yangon and Mandalay.
- Production email or SMS delivery.

## 5. Roles and permissions

Browsing published listings is public and does not require an account. An authenticated account has one of these roles:

| Role | Capabilities |
| --- | --- |
| Guest | Browse and search published listings; sign in; save and remove favorites. Cannot create listings. |
| Owner | Guest capabilities; create and manage their own listings; publish listings immediately or save drafts; see listing status. Cannot moderate listings or edit another owner's listings. |
| Admin | View all listings; archive or restore listings; manage users; view a basic portal summary. |

Role checks must be enforced by the backend API. Hiding controls in the frontend is not sufficient authorization.

## 6. Listing and transaction rules

- A listing is for either `SALE` or `RENT`.
- The user-facing search modes are **Buy** and **Rent**. The owner-facing action for a `SALE` listing may be labeled **Sell property** or **List for sale**.
- All listing prices are in Myanmar Kyat (MMK). Store amounts as integer MMK values; do not use floating-point amounts.
- A rental listing states its rent period (monthly or yearly). A sale listing has no rent period.
- Every listing belongs to exactly one supported city: Yangon or Mandalay.
- Owners can publish a listing immediately or explicitly save it as a draft. There is no pre-publication approval step.
- Changes an Owner makes to a published listing are immediately visible.
- Draft and archived listings do not appear in public browse/search results or public detail pages. Admins can archive and restore listings.

## 7. Core user journeys

### Browse and search

1. A visitor opens the home page and chooses Buy or Rent.
2. They select Yangon or Mandalay, optionally set filters, and see matching published listings.
3. They open a detail page to see the description, photos, price, location, amenities, and owner contact information.
4. If they want to save a listing, they sign in or create a Guest account.

### Owner lists a property

1. An Owner signs in and opens the owner dashboard.
2. They enter the required property details and photos.
3. They publish the listing immediately or explicitly save it as a draft.
4. They can see whether it is Draft, Published, or Archived. Published listing details and edits are immediately visible to the public.

### Admin manages listings

1. An Admin opens the listings area.
2. They can archive a listing if it should no longer be public, or restore an archived listing when appropriate.
3. Archiving removes the listing from public search and detail views. Publishing never waits for admin approval.

## 8. Property information

Each listing should support:

- Title and description.
- Transaction type: Sale or Rent.
- Property type: Apartment/condo, house, land, or commercial.
- City: Yangon or Mandalay.
- Township and optional neighborhood/address text.
- Price in MMK; rent period for rental listings.
- Bedrooms, bathrooms, area amount, and area unit (square feet or square meters), where relevant.
- Amenities as a list of labels.
- One or more property photos, with a cover photo.
- Owner-provided contact name and phone number.
- Status (Draft, Published, or Archived) and creation/update dates.

Do not require a precise street address. Public detail pages may show township and neighborhood/address text as supplied by the Owner.

## 9. Web application requirements

### Technology

- React with Vite; use TypeScript.
- Use shadcn/ui for interface components and Tailwind CSS for styling.
- Initialize shadcn/ui with the requested preset: `--preset b6sUdwFcm`.
- Use a responsive, accessible layout with clear loading, empty, validation, and error states.
- Call the backend through a configurable API base URL; do not hard-code the development host throughout the UI.

### Required pages and areas

- Home page with Buy/Rent entry points, city selection, and featured published listings.
- Search results with filters for city, transaction, property type, price range, bedrooms, and sort order.
- Property detail page with gallery, facts, description, amenities, and contact details.
- Sign-in and account registration pages. Public registration may create Guest accounts; Owner accounts may be created through an Owner registration option.
- Guest favorites page.
- Owner dashboard with listing statuses and create/edit listing forms.
- Admin dashboard with listing archive/restore actions, user list, and a basic portal summary.
- A sitewide support chat widget that answers a small set of common portal questions from local example Q&A. It must identify itself as a demo, make clear that no support agent is connected, and provide a useful fallback for unmatched questions. Do not send chat content to an API or model.

### Search behavior

- Search only published listings.
- Support pagination and stable sorting (newest first by default; price low-to-high and high-to-low as options).
- Combine filters rather than treating them as mutually exclusive.
- Provide a useful no-results state with a way to clear filters.

## 9A. Native mobile application

- Use Expo, React Native, TypeScript, and Expo Router. Keep the Expo SDK and its React Native version aligned with the current stable Expo release.
- Use the existing Express API. Do not add a second backend or duplicate server-side validation, authorization, or listing rules in the app.
- Support public browsing and search, listing details and owner contact, account sign-in/registration, Guest favorites, Owner listing creation/editing and drafts, and Admin listing archive/restore with a basic portal summary.
- Configure the API base URL for the runtime environment. Physical devices must use an API address reachable over the local network during development; production traffic must use HTTPS.
- Keep mobile controls accessible and provide loading, empty, validation, and error states.

## 10. Backend requirements

### Technology and API

- Node.js with Express and TypeScript.
- Prisma ORM 7 with PostgreSQL for local and production databases; use a managed PostgreSQL provider for serverless deployment.
- Expose a versioned JSON REST API under `/api/v1`.
- Validate request bodies, query parameters, and path identifiers on the server.
- Use consistent JSON error responses with appropriate HTTP status codes.
- Keep secrets and environment-specific settings in environment variables; provide an `.env.example` without real secrets.
- Configure CORS for the frontend's development origin, with allowed origins controlled through configuration.

### Authentication and security

- Hash passwords using a modern password-hashing library; never store or return plaintext passwords.
- Use secure, HTTP-only authentication cookies in production and configure local development appropriately.
- Protect owner and admin routes with authentication and server-side role checks.
- Owners may read and modify only their own listings.
- Do not expose password hashes or internal security fields in API responses.
- Add basic request validation and sensible limits for uploaded files and text fields.
- For local development, property photos may be stored in a backend-managed local uploads directory. Keep the storage mechanism isolated so it can be replaced later.

### Suggested domain entities

- `User`: email, password hash, display name, role, phone (optional), created/updated timestamps, active state.
- `Listing`: owner, title, description, transaction type, property type, city, township, address text (optional), price MMK, rent period (optional), bedrooms/bathrooms/area (optional), status, timestamps.
- `ListingImage`: listing, stored image path/URL, alt text, display order, cover flag.
- `Favorite`: user and listing association with a unique constraint per pair.
- Use enumerations or validated values for property type, city, transaction type, rent period, and listing status.

Use Prisma migrations for schema changes and a repeatable seed command for development data. Deleting a user or listing must not leave invalid favorites or image relations.

### Minimum API surface

- `GET /api/v1/listings` — public search/filter/sort/pagination of published listings.
- `GET /api/v1/listings/:id` — public detail for a published listing.
- `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`.
- `GET /api/v1/favorites`, `POST /api/v1/favorites/:listingId`, `DELETE /api/v1/favorites/:listingId` — Guest and higher.
- `GET /api/v1/owner/listings`, `POST /api/v1/owner/listings`, `GET /api/v1/owner/listings/:id`, `PATCH /api/v1/owner/listings/:id` — Owner and Admin as appropriate. Owners can choose to save a new listing as a draft; otherwise it is published immediately.
- Admin endpoints to browse all listings, archive/restore listings, manage users, and view a basic portal summary.
- `GET /api/v1/health` — development and deployment health check without sensitive information.

## 11. Demo accounts and seed data

The backend seed command must create the following local demo accounts. Use the same development-only password for ease of demonstration and document it in the backend README and this spec. These credentials must never be used in production.

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@propertyportal.local` | `DemoPass123!` |
| Owner | `owner.yangon@propertyportal.local` | `DemoPass123!` |
| Owner | `owner.mandalay@propertyportal.local` | `DemoPass123!` |
| Guest | `guest@propertyportal.local` | `DemoPass123!` |

The seed is repeatable and safe to run more than once: it should update or skip existing demo records rather than create duplicates. It should include at least 10 realistic sample listings across both cities, covering sale and rental listings and all four property types. Include mostly published listings, plus owner drafts and at least one archived listing so public browse, owner dashboard, and admin listing screens all have useful data. Use clearly marked local sample images or stable placeholder assets; do not rely on private or copyright-sensitive images. Include representative townships such as Bahan, Kamayut, and Thingangyun in Yangon and Chanayethazan, Mahaaungmyay, and Chanmyathazi in Mandalay.

Seed examples should use plausible MMK amounts and rent periods, meaningful descriptions, and a variety of bedrooms, areas, and amenities. Seeded demo data is for development only and must not be presented as verified real-world property inventory.

## 12. Accessibility, privacy, and quality

- Use semantic HTML, keyboard-operable controls, visible focus, labeled forms, and useful alternative text for property images.
- Do not require account creation for basic browsing.
- Collect only account and listing information needed for portal functions.
- Treat owner contact details as user-provided listing data and display them only on published listing details.
- Show clear confirmation before destructive admin actions such as archiving or disabling a user.
- Include development setup instructions, database migration/seed commands, and demo login details.

## 13. Acceptance criteria

The initial release is ready for review when:

1. The repository has separate `frontend/`, `backend/`, and `mobile/` folders.
2. The frontend runs as a Vite React TypeScript application and uses the specified shadcn/ui preset.
3. The backend runs as an Express TypeScript API using Prisma ORM 7 and SQLite, with migrations and a repeatable seed command.
4. Public users can browse published sale and rental listings in Yangon and Mandalay, search, filter, sort, paginate, and open details.
5. The four listed demo accounts can sign in and demonstrate Admin, Owner, and Guest permissions.
6. Owners can publish listings immediately or save drafts, and can edit their own listings; Admins can archive and restore listings. No pre-publication approval is required.
7. Guest accounts can save and remove favorites, while unauthenticated users can still browse.
8. Seed data contains at least 10 sample listings covering both cities, both transaction types, all property types, and the principal listing statuses.
9. Role and ownership rules are enforced by the backend, and setup documentation explains local startup, migrations, seeding, and demo credentials.
10. The Expo mobile app uses the existing API for its supported browse, account, favorite, owner, and admin flows, and its README documents device setup.

## 14. Implementation decisions to retain

- Use MMK as the single initial currency.
- Treat Sale and Rent as listing transaction types; Buy and Rent are the public search actions, and Sell/List for sale is an Owner action.
- Publish new listings and Owner edits immediately unless the Owner explicitly saves the listing as a draft; allow Admins to archive or restore listings.
- Keep payments, in-app messaging, bookings, maps, identity checks, and production email/SMS outside the initial release.
- Keep customer support chat as a local example Q&A experience until a separately scoped support service is added; do not imply live assistance or model integration.
- Keep the API versioned and independent from frontend implementation details.
