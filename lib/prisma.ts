import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as { prisma?: PrismaClient }
const databaseUrl = process.env.DATABASE_URL || 'file:./local.db'

if (process.env.VERCEL && !/^postgres(?:ql)?:\/\//.test(databaseUrl)) {
  throw new Error('A PostgreSQL DATABASE_URL is required on Vercel')
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  datasourceUrl: databaseUrl,
  log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma
