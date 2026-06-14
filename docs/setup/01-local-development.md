# Local Development

## Prerequisites

- Node 24 LTS — `nvm install 24 && nvm use 24` (respects `.nvmrc` / `.node-version`).
- pnpm 11 — `corepack enable`.
- Docker (optional) for Postgres, Redis, and Mailpit.

## First run

```bash
corepack enable
pnpm install
cp .env.example .env
npx auth secret            # writes a strong AUTH_SECRET

# Start infrastructure only (recommended on Mac/Windows):
docker compose up -d db redis mailpit

pnpm db:generate
pnpm db:migrate
pnpm dev
```

The app runs at http://localhost:3000. Mailpit UI is at http://localhost:8025.

## Native vs. Docker

- Prefer native `pnpm dev` on Mac and Windows — file watching is faster.
- Use `pnpm docker:dev` to run the app inside Docker for parity with production.
- Either way, Postgres/Redis/Mailpit come from Compose.

## Useful commands

```bash
pnpm typecheck     # tsc --noEmit
pnpm lint          # eslint
pnpm test          # vitest (watch)
pnpm test:run      # vitest (once)
pnpm test:e2e      # playwright
pnpm db:studio     # drizzle studio
```

## Troubleshooting

- `pnpm` not found → run `corepack enable`.
- Native build scripts skipped → approve them in `pnpm-workspace.yaml` (`allowBuilds`).
- Env validation error on boot → a required variable is missing or invalid; see
  [02-environment-variables.md](02-environment-variables.md).
