import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/haven?schema=public";
const adapter = new PrismaPg({ connectionString });
export const prisma = new PrismaClient({ adapter });
