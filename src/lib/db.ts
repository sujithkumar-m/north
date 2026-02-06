import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

const createPrismaClient = () => {
    console.log("SYNCING PRISMA CLIENT WITH SCHEMA...");
    const pool = new Pool({ connectionString: process.env.DATABASE_URL })
    const adapter = new PrismaPg(pool)
    return new PrismaClient({
        log: ['error', 'warn'],
        adapter
    })
}

export const prisma = globalForPrisma.prisma || createPrismaClient()

// Force refresh in dev to catch schema changes during hot-reloads
if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma
}
