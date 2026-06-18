# Next Product Boilerplate

A small, secure, well-documented Next.js product spine for 2026. Strong defaults,
clean boundaries, no vendor lock-in maze.

## Stack

- **Next.js 16** (App Router, Turbopack, React Compiler) + **React 19**
- **TypeScript** strict mode
- **CSS Modules** + design tokens; shadcn/ui-derived primitives (Radix, Lucide)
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

| Script                                          | Description                          |
| ----------------------------------------------- | ------------------------------------ |
| `pnpm dev`                                      | Start the dev server (Turbopack)     |
| `pnpm build`                                    | Production build (standalone output) |
| `pnpm start`                                    | Run the production server            |
| `pnpm lint` / `pnpm lint:fix`                   | ESLint                               |
| `pnpm typecheck`                                | `tsc --noEmit`                       |
| `pnpm test` / `pnpm test:run`                   | Vitest (watch / once)                |
| `pnpm test:e2e`                                 | Playwright E2E                       |
| `pnpm db:generate` / `db:migrate` / `db:studio` | Drizzle Kit                          |
| `pnpm docker:dev`                               | Build + run the full stack in Docker |
| `pnpm docker:prod`                              | Run the production compose stack     |
| `pnpm rename --to <new-slug>`                   | Rename the project (see below)       |
| `pnpm audit:names`                              | Find leftover old-name references    |

## Renaming the project

The boilerplate ships a rename script that updates every name form across the repo in one command.

```bash
pnpm rename --to my-app-name
```

This updates `package.json`, `src/lib/constants.ts`, `README.md`, Docker Compose container names, and `.env` files, then prints a ripgrep audit of anything still referencing the old name.

```bash
pnpm rename --to my-app-name --dry-run  # preview without touching files
pnpm audit:names                         # scan for old-name leftovers at any time
```

The script derives all name forms automatically — slug, display name, camelCase, snake_case, UPPER_SNAKE, env prefix — from the single slug you provide. After running it, follow the manual checklist in [`docs/RENAMING_PROJECT.md`](docs/RENAMING_PROJECT.md) for the steps that can't be automated (GitHub repo, Vercel project, OAuth callbacks, etc.).

## Docker

How Docker is used here:

- **`Dockerfile`** — multi-stage (`base` → `deps` → `dev` / `builder` → `runner`).
  The `runner` stage ships the Next.js **standalone** output and runs as a
  non-root user. No secrets or host `node_modules` are baked in.
- **`docker-compose.yml`** — local infrastructure: **Postgres**, **Redis**, and
  **Mailpit** (mail catcher), plus an optional app-in-Docker `dev` service.
- **`docker-compose.prod.yml`** — staging / VPS / production-like self-hosting
  (the `runner` image + Postgres). Reads `.env.production`.

Recommended flow: run the app natively with `pnpm dev` and use Docker only for
infrastructure. Run migrations as a separate step — never on container startup.

```bash
# Infrastructure only (recommended for native dev)
docker compose up -d db redis mailpit     # Postgres :5432 · Redis :6379 · Mailpit UI :8025
docker compose down                       # stop · add -v to wipe volumes

# Whole app in Docker
pnpm docker:dev      # docker compose up --build (app + infra)
pnpm docker:down     # docker compose down
pnpm docker:clean    # docker compose down -v (drops volumes/data)

# Production-like
pnpm docker:prod     # docker compose -f docker-compose.prod.yml up --build -d
```

More detail in [`docs/setup/03-docker.md`](docs/setup/03-docker.md).

## Documentation

Everything else lives in [`docs/`](docs/README.md): setup guides, architecture,
per-technology best practices, runbooks, and architecture decision records.

## Philosophy

Stay boring in the right places. Framework code, product features, database
access, auth, billing, email, and observability each have a clear home. That is
what makes the boilerplate reusable instead of cursed.
