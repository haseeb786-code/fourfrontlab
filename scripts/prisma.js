const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const { loadEnvConfig } = require('@next/env')

const root = path.resolve(__dirname, '..')
const args = process.argv.slice(2)
const development = args[0] === '--development'
if (development) args.shift()
loadEnvConfig(root, development)

const databaseUrl = process.env.DATABASE_URL
const postgres = /^postgres(?:ql)?:\/\//.test(databaseUrl || '')
if ((process.env.VERCEL && !postgres) ||
    (databaseUrl && !postgres && !databaseUrl.startsWith('file:'))) {
  console.error('Configure a PostgreSQL DATABASE_URL on Vercel, or a file: URL for local SQLite.')
  process.exit(1)
}

const source = path.join(root, 'prisma', 'schema.prisma')
let schema = source
if (postgres) {
  schema = path.join(root, 'prisma', 'schema.postgresql.prisma')
  const sqliteSchema = fs.readFileSync(source, 'utf8')
  fs.writeFileSync(schema, sqliteSchema.replace('provider = "sqlite"', 'provider = "postgresql"'))
}
const result = spawnSync(process.execPath, [require.resolve('prisma/build/index.js'), ...args, '--schema', schema], {
  cwd: root,
  env: { ...process.env, DATABASE_URL: databaseUrl || 'file:./local.db' },
  stdio: 'inherit',
})
if (result.error) throw result.error
process.exitCode = result.status ?? 1
