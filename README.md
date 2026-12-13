# Four Front Lab

A Next.js 16 and React 19 agency website with public services, case studies and articles, plus an authenticated admin CMS and lead CRM. Prisma supports local SQLite and hosted PostgreSQL.

## Local development

Use Node.js 22 or newer. Copy `.env.example` to `.env`, keep the SQLite URL for local development, and set a random `ADMIN_SESSION_SECRET` of at least 32 characters. For example, generate one with `node -p "require('node:crypto').randomBytes(32).toString('hex')"`.

```sh
npm ci
npm run db:push
npm run dev
```

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your shell and run `npm run admin:provision` to create or update the account. Passwords must have at least 12 characters and at most 72 UTF-8 bytes. Sign in at `/admin/login`. Updating the administrator password invalidates that account's existing sessions. Changing `ADMIN_SESSION_SECRET` invalidates all existing sessions.

For demo content, explicitly set `DATABASE_URL=file:./local.db` and run `npm run db:seed` and `node scripts/seed-posts.js` against a fresh local database. Use a separate SQLite file for end-to-end tests, which create CRM records, modify site settings, and exercise CMS mutations.

## Production setup

1. Set `DATABASE_URL` to a PostgreSQL database in the deployment environment. Vercel requires PostgreSQL. The build generates the corresponding Prisma client from the shared schema.
2. From a trusted environment with database access, set `DATABASE_URL` to the direct PostgreSQL connection and run `npm run db:push`. For an existing deployment, review the schema changes against a database backup before applying them.
3. If migrating from SQLite, take a consistent backup of the database that contains the real production records. With the PostgreSQL client generated and the target content tables empty, run `node scripts/import-sqlite.js /secure/path/to/backup.db`. The import commits the content and inquiry records in one transaction. It excludes administrator credentials. Keep any legacy files linked under `/uploads/` available at their existing URLs or re-upload and update those links. New uploads are stored in the database and survive application restarts.
4. Provision the administrator with a new password. Use a fresh production `ADMIN_SESSION_SECRET`, then deploy. Keep the administrator password out of the application runtime configuration. Vercel multipart uploads are limited to 4 MB and self-hosted uploads to 10 MB.
5. If desired, configure the notification variables in `.env.example`. The CRM saves a lead before attempting notification. Add the database to your normal backup schedule.

Docker Compose expects the same PostgreSQL connection and session secret. Provision and migrate the database before starting the container.

## Verification

`npm run lint` runs ESLint. `npm run build` compiles and type-checks the production app. Start the build with `npm start`, then run `npm run test:e2e` with the test administrator credentials in your shell. The suite defaults to port 3000 and accepts `TEST_PORT` for another local port.
