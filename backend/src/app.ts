import "dotenv/config";
import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import { prisma } from "./db.js";

const app = express();
const api = express.Router();
const isProd = process.env.NODE_ENV === "production";
const cookieName = "property_portal_session";
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

type User = { id: string; email: string; displayName: string; role: "GUEST" | "OWNER" | "ADMIN"; phone: string | null };
declare global { namespace Express { interface Request { user?: User } } }
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const publicUser = (u: User) => ({ id: u.id, email: u.email, displayName: u.displayName, role: u.role, phone: u.phone });
const auth = async (req: Request, _res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.[cookieName]; if (!token) return next();
    const session = await prisma.session.findUnique({ where: { tokenHash: hash(token) }, include: { user: true } });
    if (session && session.expiresAt > new Date() && session.user.active) req.user = session.user as User;
    next();
  } catch (e) { next(e); }
};
app.use(auth);
const requireUser = (req: Request, res: Response, next: NextFunction) => req.user ? next() : res.status(401).json({ error: { message: "Sign in to continue" } });
const requireRole = (...roles: User["role"][]) => (req: Request, res: Response, next: NextFunction) => !req.user ? res.status(401).json({ error: { message: "Sign in to continue" } }) : roles.includes(req.user.role) ? next() : res.status(403).json({ error: { message: "You do not have permission to do that" } });
const fail = (res: Response, status: number, message: string) => res.status(status).json({ error: { message } });
const requestedId = (req: Request) => {
  const value = req.params.id ?? req.params.listingId;
  return typeof value === "string" ? value : "";
};
const validateId = (req: Request, res: Response, next: NextFunction) => {
  const id = requestedId(req);
  if (typeof id !== "string" || id.length < 1 || id.length > 64 || !/^[a-zA-Z0-9_-]+$/.test(id)) return fail(res, 400, "Invalid identifier");
  next();
};
const listingInclude = { images: { orderBy: { displayOrder: "asc" as const } }, owner: { select: { id: true, displayName: true } } };
function shapeListing<T extends { amenities: string }>(row: T) { return { ...row, amenities: JSON.parse(row.amenities || "[]") as string[] }; }
const listingSchema = z.object({
  title: z.string().trim().min(6).max(120), description: z.string().trim().min(20).max(5000),
  transaction: z.enum(["SALE", "RENT"]), propertyType: z.enum(["APARTMENT", "HOUSE", "LAND", "COMMERCIAL"]),
  city: z.enum(["YANGON", "MANDALAY"]), township: z.string().trim().min(2).max(80), addressText: z.string().max(240).optional().nullable(),
  priceMmk: z.number().int().positive(), rentPeriod: z.enum(["MONTHLY", "YEARLY"]).optional().nullable(),
  bedrooms: z.number().int().min(0).max(30).optional().nullable(), bathrooms: z.number().int().min(0).max(30).optional().nullable(),
  areaAmount: z.number().positive().optional().nullable(), areaUnit: z.enum(["SQFT", "SQM"]).optional().nullable(),
  contactName: z.string().trim().min(2).max(100), contactPhone: z.string().trim().min(6).max(40),
  amenities: z.array(z.string().trim().min(1).max(50)).max(30).default([]),
  images: z.array(z.object({ url: z.string().min(1).max(500), altText: z.string().max(160).default("Property photo") })).min(1).max(12),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
}).refine(v => v.transaction === "RENT" ? !!v.rentPeriod : !v.rentPeriod, { message: "Rent period is required for rental listings and should be empty for sale listings", path: ["rentPeriod"] });

api.get("/health", (_req, res) => res.json({ status: "ok" }));
api.post("/auth/register", async (req, res, next) => {
  try {
    const data = z.object({ email: z.string().email().max(200), password: z.string().min(8).max(100), displayName: z.string().trim().min(2).max(100), phone: z.string().max(40).optional(), role: z.enum(["GUEST", "OWNER"]).default("GUEST") }).parse(req.body);
    const email = data.email.toLowerCase(); if (await prisma.user.findUnique({ where: { email } })) return fail(res, 409, "An account with this email already exists");
    const user = await prisma.user.create({ data: { ...data, email, passwordHash: await bcrypt.hash(data.password, 12) } });
    const token = randomBytes(32).toString("hex"); await prisma.session.create({ data: { tokenHash: hash(token), userId: user.id, expiresAt: new Date(Date.now() + 30 * 864e5) } });
    res.cookie(cookieName, token, { httpOnly: true, sameSite: "lax", secure: isProd, maxAge: 30 * 864e5 }); res.status(201).json({ user: publicUser(user as User) });
  } catch (e) { next(e); }
});
api.post("/auth/login", async (req, res, next) => {
  try {
    const { email, password } = z.object({ email: z.string().email(), password: z.string().min(1).max(100) }).parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!user || !user.active || !await bcrypt.compare(password, user.passwordHash)) return fail(res, 401, "Email or password is incorrect");
    const token = randomBytes(32).toString("hex"); await prisma.session.create({ data: { tokenHash: hash(token), userId: user.id, expiresAt: new Date(Date.now() + 30 * 864e5) } });
    res.cookie(cookieName, token, { httpOnly: true, sameSite: "lax", secure: isProd, maxAge: 30 * 864e5 }); res.json({ user: publicUser(user as User) });
  } catch (e) { next(e); }
});
api.post("/auth/logout", async (req, res, next) => { try { const token = req.cookies?.[cookieName]; if (token) await prisma.session.deleteMany({ where: { tokenHash: hash(token) } }); res.clearCookie(cookieName, { httpOnly: true, sameSite: "lax", secure: isProd }); res.json({ ok: true }); } catch (e) { next(e); } });
api.get("/auth/me", (req, res) => res.json({ user: req.user ? publicUser(req.user) : null }));

api.get("/listings", async (req, res, next) => {
  try {
    const q = z.object({ city: z.enum(["YANGON", "MANDALAY"]).optional(), transaction: z.enum(["SALE", "RENT"]).optional(), propertyType: z.enum(["APARTMENT", "HOUSE", "LAND", "COMMERCIAL"]).optional(), minPrice: z.coerce.number().int().nonnegative().optional(), maxPrice: z.coerce.number().int().positive().optional(), bedrooms: z.coerce.number().int().nonnegative().optional(), sort: z.enum(["newest", "price_asc", "price_desc"]).default("newest"), page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(40).default(12) }).parse(req.query);
    const where = { status: "PUBLISHED" as const, ...(q.city && { city: q.city }), ...(q.transaction && { transaction: q.transaction }), ...(q.propertyType && { propertyType: q.propertyType }), ...(q.bedrooms !== undefined && { bedrooms: { gte: q.bedrooms } }), ...(q.minPrice !== undefined || q.maxPrice !== undefined ? { priceMmk: { ...(q.minPrice !== undefined && { gte: q.minPrice }), ...(q.maxPrice !== undefined && { lte: q.maxPrice }) } } : {}) };
    const orderBy = q.sort === "newest" ? [{ createdAt: "desc" as const }, { id: "asc" as const }] : q.sort === "price_asc" ? [{ priceMmk: "asc" as const }, { id: "asc" as const }] : [{ priceMmk: "desc" as const }, { id: "asc" as const }];
    const [rows, total] = await Promise.all([prisma.listing.findMany({ where, include: listingInclude, orderBy, skip: (q.page - 1) * q.limit, take: q.limit }), prisma.listing.count({ where })]);
    res.json({ items: rows.map(shapeListing), page: q.page, limit: q.limit, total, pages: Math.ceil(total / q.limit) });
  } catch (e) { next(e); }
});
api.get("/listings/:id", validateId, async (req, res, next) => { try { const row = await prisma.listing.findUnique({ where: { id: requestedId(req) }, include: listingInclude }); if (!row || (row.status !== "PUBLISHED" && req.user?.role !== "ADMIN" && row.ownerId !== req.user?.id)) return fail(res, 404, "Listing not found"); res.json({ listing: shapeListing(row) }); } catch (e) { next(e); } });

api.get("/favorites", requireRole("GUEST", "OWNER", "ADMIN"), async (req, res, next) => { try { const rows = await prisma.favorite.findMany({ where: { userId: req.user!.id, listing: { status: "PUBLISHED" } }, include: { listing: { include: listingInclude } }, orderBy: { createdAt: "desc" } }); res.json({ items: rows.map(x => shapeListing(x.listing)) }); } catch (e) { next(e); } });
api.post("/favorites/:listingId", validateId, requireRole("GUEST", "OWNER", "ADMIN"), async (req, res, next) => { try { const listing = await prisma.listing.findFirst({ where: { id: requestedId(req), status: "PUBLISHED" } }); if (!listing) return fail(res, 404, "Listing not found"); await prisma.favorite.upsert({ where: { userId_listingId: { userId: req.user!.id, listingId: listing.id } }, create: { userId: req.user!.id, listingId: listing.id }, update: {} }); res.status(201).json({ ok: true }); } catch (e) { next(e); } });
api.delete("/favorites/:listingId", validateId, requireRole("GUEST", "OWNER", "ADMIN"), async (req, res, next) => { try { await prisma.favorite.deleteMany({ where: { userId: req.user!.id, listingId: requestedId(req) } }); res.json({ ok: true }); } catch (e) { next(e); } });

const ownerAccess = requireRole("OWNER", "ADMIN");
api.get("/owner/listings", ownerAccess, async (req, res, next) => { try { const rows = await prisma.listing.findMany({ where: req.user!.role === "ADMIN" ? {} : { ownerId: req.user!.id }, include: listingInclude, orderBy: { updatedAt: "desc" } }); res.json({ items: rows.map(shapeListing) }); } catch (e) { next(e); } });
api.post("/owner/listings", ownerAccess, async (req, res, next) => { try { const data = listingSchema.parse(req.body); const { images, amenities, ...fields } = data; const listing = await prisma.listing.create({ data: { ...fields, ownerId: req.user!.id, amenities: JSON.stringify(amenities), images: { create: images.map((im, i) => ({ ...im, displayOrder: i, isCover: i === 0 })) } }, include: listingInclude }); res.status(201).json({ listing: shapeListing(listing) }); } catch (e) { next(e); } });
api.get("/owner/listings/:id", validateId, ownerAccess, async (req, res, next) => { try { const listing = await prisma.listing.findUnique({ where: { id: requestedId(req) }, include: listingInclude }); if (!listing || (req.user!.role !== "ADMIN" && listing.ownerId !== req.user!.id)) return fail(res, 404, "Listing not found"); res.json({ listing: shapeListing(listing) }); } catch (e) { next(e); } });
api.patch("/owner/listings/:id", validateId, ownerAccess, async (req, res, next) => { try { const existing = await prisma.listing.findUnique({ where: { id: requestedId(req) } }); if (!existing || (req.user!.role !== "ADMIN" && existing.ownerId !== req.user!.id)) return fail(res, 404, "Listing not found"); if (req.user!.role === "OWNER" && existing.status === "ARCHIVED") return fail(res, 403, "An admin must restore an archived listing before it can be edited"); const data = listingSchema.partial().parse(req.body); const { images, amenities, ...fields } = data; const listing = await prisma.listing.update({ where: { id: existing.id }, data: { ...fields, ...(amenities && { amenities: JSON.stringify(amenities) }), ...(images && { images: { deleteMany: {}, create: images.map((im, i) => ({ ...im, displayOrder: i, isCover: i === 0 })) } }) }, include: listingInclude }); res.json({ listing: shapeListing(listing) }); } catch (e) { next(e); } });

api.get("/admin/summary", requireRole("ADMIN"), async (_req, res, next) => { try { const [listings, published, users, drafts] = await Promise.all([prisma.listing.count(), prisma.listing.count({ where: { status: "PUBLISHED" } }), prisma.user.count(), prisma.listing.count({ where: { status: "DRAFT" } })]); res.json({ listings, published, users, drafts }); } catch (e) { next(e); } });
api.get("/admin/listings", requireRole("ADMIN"), async (req, res, next) => { try { const status = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional().parse(req.query.status); const rows = await prisma.listing.findMany({ where: status ? { status } : {}, include: listingInclude, orderBy: { updatedAt: "desc" } }); res.json({ items: rows.map(shapeListing) }); } catch (e) { next(e); } });
api.post("/admin/listings/:id/archive", validateId, requireRole("ADMIN"), async (req, res, next) => { try { const row = await prisma.listing.update({ where: { id: requestedId(req) }, data: { status: "ARCHIVED" }, include: listingInclude }); res.json({ listing: shapeListing(row) }); } catch (e) { next(e); } });
api.post("/admin/listings/:id/restore", validateId, requireRole("ADMIN"), async (req, res, next) => { try { const row = await prisma.listing.update({ where: { id: requestedId(req) }, data: { status: "PUBLISHED" }, include: listingInclude }); res.json({ listing: shapeListing(row) }); } catch (e) { next(e); } });
api.get("/admin/users", requireRole("ADMIN"), async (_req, res, next) => { try { const users = await prisma.user.findMany({ select: { id: true, email: true, displayName: true, role: true, phone: true, active: true, createdAt: true }, orderBy: { createdAt: "desc" } }); res.json({ items: users }); } catch (e) { next(e); } });
api.patch("/admin/users/:id", validateId, requireRole("ADMIN"), async (req, res, next) => { try { const { active } = z.object({ active: z.boolean() }).parse(req.body); const user = await prisma.user.update({ where: { id: requestedId(req) }, data: { active }, select: { id: true, email: true, displayName: true, role: true, active: true } }); if (!active) await prisma.session.deleteMany({ where: { userId: user.id } }); res.json({ user }); } catch (e) { next(e); } });
api.get("/admin/categories", requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ items: await prisma.category.findMany({ orderBy: [{ group: "asc" }, { label: "asc" }] }) }); } catch (e) { next(e); } });
api.post("/admin/categories", requireRole("ADMIN"), async (req, res, next) => { try { const body = z.object({ key: z.string().regex(/^[a-z0-9_-]+$/), label: z.string().trim().min(2).max(80), group: z.string().trim().min(2).max(40) }).parse(req.body); res.status(201).json({ category: await prisma.category.create({ data: body }) }); } catch (e) { next(e); } });
api.delete("/admin/categories/:id", requireRole("ADMIN"), async (req, res, next) => { try { await prisma.category.delete({ where: { id: requestedId(req) } }); res.json({ ok: true }); } catch (e) { next(e); } });

app.use("/api/v1", api);
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof z.ZodError) return res.status(400).json({ error: { message: "Please check the submitted fields", details: err.issues } });
  console.error(err); return res.status(500).json({ error: { message: "An unexpected server error occurred" } });
});
export { app };
