const fs = require('node:fs')
const { DatabaseSync } = require('node:sqlite')
const { PrismaClient } = require('@prisma/client')
require('@next/env').loadEnvConfig(process.cwd())

const tables = [
  ['Category', 'category'],
  ['Project', 'project'],
  ['Service', 'service'],
  ['Testimonial', 'testimonial'],
  ['SiteSetting', 'siteSetting'],
  ['BlogPost', 'blogPost'],
  ['MediaAsset', 'mediaAsset'],
  ['Inquiry', 'inquiry'],
]

async function main() {
  const source = process.argv[2]
  const databaseUrl = process.env.DATABASE_URL
  if (!source || !fs.statSync(source, { throwIfNoEntry: false })?.isFile()
    || !/^postgres(?:ql)?:\/\//.test(databaseUrl || '')) {
    throw new Error('Supply a SQLite backup path and a PostgreSQL DATABASE_URL')
  }

  const sqlite = new DatabaseSync(source, { readOnly: true })
  const prisma = new PrismaClient({ datasourceUrl: databaseUrl })
  try {
    sqlite.exec('BEGIN')
    const counts = await prisma.$transaction(async (tx) => {
      const summaries = []
      for (const [table, model] of tables) {
        if (await tx[model].count()) {
          throw new Error('Destination ' + table + ' must be empty. No records were imported.')
        }

        const rows = sqlite.prepare('SELECT * FROM "' + table + '"').all()
        for (const row of rows) {
          for (const key of ['createdAt', 'updatedAt']) {
            if (row[key] != null) row[key] = new Date(row[key])
          }
          for (const key of ['published', 'featured']) {
            if (key in row) row[key] = Boolean(row[key])
          }
        }

        // Media rows can contain image bytes. Bound each insert's payload.
        const batchSize = model === 'mediaAsset' ? 1 : 250
        for (let start = 0; start < rows.length; start += batchSize) {
          await tx[model].createMany({ data: rows.slice(start, start + batchSize) })
        }
        summaries.push(table + ': ' + rows.length)
      }
      return summaries
    }, { isolationLevel: 'Serializable', timeout: 120000 })

    console.log(counts.join('\n'))
  } finally {
    sqlite.close()
    await prisma.$disconnect()
  }
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
