# Next Product Boilerplate

A small, secure, well-documented Next.js product spine for 2026. Strong defaults,
clean boundaries, no vendor lock-in maze.

## Stack

- **Next.js 16** (App Router, Turbopack, React Compiler) + **React 19**
- **TypeScript** strict mode
- **Tailwind CSS v4** + **shadcn/ui** (Radix primitives, Lucide icons)
- **PostgreSQL** + **Drizzle ORM** (Prisma documented as an alternative)
- **Auth.js** (`next-auth@beta`) — Clerk / Supabase / Auth0 / Better Auth documented
- **Zod** + `@t3-oss/env-nextjs` for validated, typed environment variables
- **Vitest** + React Testing Library + **Playwright**
- **OpenTelemetry** via `@vercel/otel`, Web Vitals, structured logs
- **Docker** (dev / prod multi-stage, standalone output) + Compose (Postgres, Redis, Mailpit)
- GitHub Actions CI + Dependabot

## Prerequisites

- Node 24 LTS (`.nvmrc` / `.node-version`)
- pnpm 11 (`corepack enable`)
- Docker (optional, for local infrastructure)

## Quick start

```bash
corepack enable
pnpm install
cp .env.example .env        # then fill in values
npx auth secret             # generate AUTH_SECRET

# Local infrastructure (Postgres, Redis, Mailpit):
docker compose up -d db redis mailpit

pnpm db:generate            # generate the first migration from the schema
pnpm db:migrate             # apply migrations
pnpm dev                    # http://localhost:3000
```

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start the dev server (Turbopack) |
| `pnpm build` | Production build (standalone output) |
| `pnpm start` | Run the production server |
| `pnpm lint` / `pnpm lint:fix` | ESLint |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` / `pnpm test:run` | Vitest (watch / once) |
| `pnpm test:e2e` | Playwright E2E |
| `pnpm db:generate` / `db:migrate` / `db:studio` | Drizzle Kit |
| `pnpm docker:dev` | Build + run the full stack in Docker |
| `pnpm docker:prod` | Run the production compose stack |

## Documentation

Everything else lives in [`docs/`](docs/README.md): setup guides, architecture,
per-technology best practices, runbooks, and architecture decision records.

## Philosophy

Stay boring in the right places. Framework code, product features, database
access, auth, billing, email, and observability each have a clear home. That is
what makes the boilerplate reusable instead of cursed.
