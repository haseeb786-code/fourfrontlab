const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
require('@next/env').loadEnvConfig(process.cwd())

const prisma = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL || 'file:./local.db' })

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !password || password.length < 12 || Buffer.byteLength(password) > 72) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (12 characters minimum, 72 UTF-8 bytes maximum)')
  }

  const passwordHash = await bcrypt.hash(password, 12)
  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash, name: process.env.ADMIN_NAME?.trim() || 'Site Administrator', role: 'admin' },
  })
  console.log('Administrator credentials saved.')
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
}).finally(() => prisma.$disconnect())
