import { PrismaClient } from "@prisma/client";

// Reuse a single PrismaClient instance across the app (avoids exhausting
// the Postgres connection pool, especially on serverless-style deploys).
const prisma = new PrismaClient();

export default prisma;
