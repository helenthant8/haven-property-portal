import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/db.js";

const passwordHash = await bcrypt.hash("DemoPass123!", 12);
const demoUsers = [
  { email: "admin@propertyportal.local", displayName: "Portal Admin", role: "ADMIN" as const },
  { email: "owner.yangon@propertyportal.local", displayName: "Aye Chan", role: "OWNER" as const },
  { email: "owner.mandalay@propertyportal.local", displayName: "Min Thu", role: "OWNER" as const },
  { email: "guest@propertyportal.local", displayName: "Demo Guest", role: "GUEST" as const },
];
const users = new Map<string, string>();
for (const item of demoUsers) {
  const user = await prisma.user.upsert({ where: { email: item.email }, update: { displayName: item.displayName, role: item.role, passwordHash, active: true }, create: { ...item, passwordHash, phone: "+95 9 000 000 000" } });
  users.set(item.email, user.id);
}

const photos = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=85",
];
const records = [
  ["Light-filled Bahan apartment", "SALE", "APARTMENT", "YANGON", "Bahan", 285000000, null, 2, 2, 1250, "Lift · Backup generator · Balcony", "PUBLISHED", 1],
  ["Quiet family home in Kamayut", "SALE", "HOUSE", "YANGON", "Kamayut", 640000000, null, 4, 3, 2800, "Garden · Parking · Fitted kitchen", "PUBLISHED", 1],
  ["Residential plot near Thingangyun", "SALE", "LAND", "YANGON", "Thingangyun", 195000000, null, null, null, 2400, "Road access · Residential area", "PUBLISHED", 1],
  ["Street-front shop and workspace", "RENT", "COMMERCIAL", "YANGON", "Bahan", 3800000, "MONTHLY", null, 1, 1050, "Street frontage · Air conditioning · Parking", "PUBLISHED", 1],
  ["Two-bedroom home close to Inya Road", "RENT", "APARTMENT", "YANGON", "Kamayut", 1450000, "MONTHLY", 2, 2, 1150, "Lift · Security · Balcony", "PUBLISHED", 1],
  ["Chanayethazan city apartment", "SALE", "APARTMENT", "MANDALAY", "Chanayethazan", 168000000, null, 2, 2, 980, "Lift · Generator · City views", "PUBLISHED", 2],
  ["Spacious Mahaaungmyay family house", "SALE", "HOUSE", "MANDALAY", "Mahaaungmyay", 425000000, null, 4, 3, 3100, "Courtyard · Parking · Storage", "PUBLISHED", 2],
  ["Chanmyathazi garden land", "SALE", "LAND", "MANDALAY", "Chanmyathazi", 132000000, null, null, null, 2100, "Corner plot · Paved access", "PUBLISHED", 2],
  ["Flexible Mandalay office suite", "RENT", "COMMERCIAL", "MANDALAY", "Chanayethazan", 2200000, "MONTHLY", null, 2, 1350, "Air conditioning · Meeting room · Lift", "PUBLISHED", 2],
  ["Furnished apartment for a year", "RENT", "APARTMENT", "MANDALAY", "Mahaaungmyay", 18000000, "YEARLY", 1, 1, 720, "Furnished · Generator · Security", "PUBLISHED", 2],
  ["Draft: renovated home near the lake", "SALE", "HOUSE", "YANGON", "Bahan", 720000000, null, 4, 4, 3400, "Garden · Parking", "DRAFT", 1],
  ["Draft: compact retail unit", "RENT", "COMMERCIAL", "MANDALAY", "Chanmyathazi", 950000, "MONTHLY", null, 1, 640, "Street frontage", "DRAFT", 2],
  ["Archived: older township apartment", "SALE", "APARTMENT", "YANGON", "Thingangyun", 98000000, null, 2, 1, 760, "Balcony · Parking", "ARCHIVED", 1],
] as const;

let recordIndex = 0;
for (const [title, transaction, propertyType, city, township, priceMmk, rentPeriod, bedrooms, bathrooms, areaAmount, amenities, status, ownerNo] of records) {
  const ownerId = users.get(ownerNo === 1 ? "owner.yangon@propertyportal.local" : "owner.mandalay@propertyportal.local")!;
  const existing = await prisma.listing.findFirst({ where: { title, ownerId } });
  const data = {
    ownerId, title, transaction, propertyType, city, township, priceMmk, rentPeriod,
    bedrooms, bathrooms, areaAmount, areaUnit: "SQFT", status,
    description: `${title.replace(/^Draft: |^Archived: /, "")} in ${township}, ${city === "YANGON" ? "Yangon" : "Mandalay"}. A well-maintained property with practical layouts, convenient local amenities and easy access to everyday services. Contact the owner to arrange a viewing and confirm current availability.`,
    contactName: ownerNo === 1 ? "Aye Chan" : "Min Thu", contactPhone: ownerNo === 1 ? "+95 9 421 000 111" : "+95 9 421 000 222",
    amenities: JSON.stringify(amenities.split(" · ")),
  };
  const images = Array.from({ length: 3 }, (_, imageIndex) => ({
    url: photos[(recordIndex + imageIndex) % photos.length],
    altText: `${title} sample property photo ${imageIndex + 1}`,
    displayOrder: imageIndex,
    isCover: imageIndex === 0,
  }));
  recordIndex++;
  if (existing) await prisma.listing.update({ where: { id: existing.id }, data: { ...data, images: { deleteMany: {}, create: images } } });
  else await prisma.listing.create({ data: { ...data, images: { create: images } } });
}

const categories = [
  ["apartment", "Apartment / condo", "Property type"], ["house", "House", "Property type"], ["land", "Land", "Property type"], ["commercial", "Commercial", "Property type"],
  ["yangon", "Yangon", "City"], ["mandalay", "Mandalay", "City"], ["sale", "For sale", "Transaction"], ["rent", "For rent", "Transaction"],
];
for (const [key, label, group] of categories) await prisma.category.upsert({ where: { key }, update: { label, group }, create: { key, label, group } });
console.log(`Seeded ${demoUsers.length} demo accounts and ${records.length} sample properties.`);
await prisma.$disconnect();
