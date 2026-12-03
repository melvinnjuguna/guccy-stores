# Faith Store

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Better Auth · Drizzle ORM · Neon Postgres

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL and BETTER_AUTH_SECRET
npx auth secret              # prints a value for BETTER_AUTH_SECRET
npm run dev
```

## Database and auth tables

No tables exist yet. To create the Better Auth tables:

1. `npm run auth:generate` writes `src/db/schema/auth.ts`.
2. Add `export * from "./auth";` to `src/db/schema/index.ts`.
3. `npm run db:generate` creates a migration, then `npm run db:migrate` applies it
   (or use `npm run db:push` while prototyping).

## Layout

```
drizzle.config.ts              drizzle-kit config (loads .env.local via @next/env)
src/db/index.ts                Drizzle client over Neon's HTTP driver
src/db/schema/index.ts         schema barrel; every table module is re-exported here
src/lib/auth.ts                Better Auth server instance (Drizzle adapter, pg)
src/lib/auth-client.ts         Better Auth React client
src/app/api/auth/[...all]/     Better Auth route handler
```

## Scripts

| Script                  | Purpose                                     |
| ----------------------- | ------------------------------------------- |
| `npm run dev`           | Start the dev server                        |
| `npm run build`         | Production build (needs `DATABASE_URL` set) |
| `npm run lint`          | ESLint                                      |
| `npm run typecheck`     | Generate route types and run `tsc`          |
| `npm run auth:generate` | Generate the Better Auth Drizzle schema     |
| `npm run db:generate`   | Create a migration from the schema          |
| `npm run db:migrate`    | Apply migrations                            |
| `npm run db:push`       | Push the schema directly (no migration)     |
| `npm run db:studio`     | Open Drizzle Studio                         |

## Notes

- `cacheComponents` is enabled. Reading the session (`cookies()`/`headers()`) in a page
  or layout must happen inside a `<Suspense>` boundary, or the build fails.
- This version of Next.js ships its docs in `node_modules/next/dist/docs/`. See `AGENTS.md`.
