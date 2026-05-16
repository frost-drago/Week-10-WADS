// lib/prisma.ts
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// 1. Grab the connection string
const connectionString = `${process.env.DATABASE_URL}`;

// 2. Set up the PostgreSQL connection pool and adapter
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 3. Define a global variable to hold the Prisma instance
const globalForPrisma = global as unknown as { prisma: PrismaClient };

// 4. Instantiate the client using the adapter
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter, // Prisma 7 strictly requires the adapter to be passed here
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
