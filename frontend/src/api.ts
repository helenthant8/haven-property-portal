const API = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.DEV ? "http://localhost:4000/api/v1" : "/api/v1");
export type User = { id: string; email: string; displayName: string; role: "GUEST" | "OWNER" | "ADMIN"; phone?: string | null };
export type Listing = { id: string; title: string; description: string; transaction: "SALE" | "RENT"; propertyType: "APARTMENT" | "HOUSE" | "LAND" | "COMMERCIAL"; city: "YANGON" | "MANDALAY"; township: string; addressText?: string | null; priceMmk: number; rentPeriod?: "MONTHLY" | "YEARLY" | null; bedrooms?: number | null; bathrooms?: number | null; areaAmount?: number | null; areaUnit?: string | null; amenities: string[]; status: "DRAFT" | "PUBLISHED" | "ARCHIVED"; images: { id: string; url: string; altText: string; isCover: boolean }[]; owner?: { displayName: string }; contactName: string; contactPhone: string; createdAt: string };
export class ApiError extends Error { status: number; constructor(message: string, status = 500) { super(message); this.status = status; } }
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API}${path}`, { ...options, credentials: "include", headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers } });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(payload?.error?.message ?? "Something went wrong. Please try again.", response.status);
  return payload as T;
}
export const money = (value: number) => `Ks ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value)}`;
export const cityLabel = (city: Listing["city"]) => city === "YANGON" ? "Yangon" : "Mandalay";
export const typeLabel = (type: Listing["propertyType"]) => ({ APARTMENT: "Apartment / condo", HOUSE: "House", LAND: "Land", COMMERCIAL: "Commercial" })[type];
