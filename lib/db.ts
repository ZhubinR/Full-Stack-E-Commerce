import { PrismaClient } from '@/prisma/generated';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const db = new PrismaClient({ adapter });

const globalForPrisma = global as unknown as { prisma: typeof db };

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;

export default db;
