export type User = { id: string; email: string; displayName: string; role: "GUEST" | "OWNER" | "ADMIN"; phone?: string | null };
export type Listing = {
  id: string; title: string; description: string; transaction: "SALE" | "RENT";
  propertyType: "APARTMENT" | "HOUSE" | "LAND" | "COMMERCIAL"; city: "YANGON" | "MANDALAY";
  township: string; addressText?: string | null; priceMmk: number; rentPeriod?: "MONTHLY" | "YEARLY" | null;
  bedrooms?: number | null; bathrooms?: number | null; areaAmount?: number | null; areaUnit?: string | null;
  amenities: string[]; status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  images: { id?: string; url: string; altText: string; isCover?: boolean }[];
  owner?: { displayName: string }; contactName: string; contactPhone: string; createdAt: string;
};

const API = process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";

export function mobileImageUri(uri: string): string {
  try {
    const imageUrl = new URL(uri);
    if (imageUrl.hostname === "images.unsplash.com" && imageUrl.searchParams.get("auto") === "format") {
      imageUrl.searchParams.delete("auto");
      imageUrl.searchParams.set("fm", "jpg");
    }
    return imageUrl.toString();
  } catch {
    return uri;
  }
}

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API}${path}`, {
      ...options,
      credentials: "include",
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    throw new Error("Could not reach Haven. Check the API address and network connection.");
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body?.error?.message ?? "Something went wrong. Please try again.");
  return body as T;
}

export const money = (amount: number) => `${new Intl.NumberFormat("en-US").format(amount)} MMK`;
export const cityName = (city: Listing["city"]) => city === "YANGON" ? "Yangon" : "Mandalay";
export const typeName = (type: Listing["propertyType"]) => ({ APARTMENT: "Apartment", HOUSE: "House", LAND: "Land", COMMERCIAL: "Commercial" })[type];
export const listingPrice = (listing: Listing) => `${money(listing.priceMmk)}${listing.rentPeriod ? ` / ${listing.rentPeriod === "MONTHLY" ? "month" : "year"}` : ""}`;
