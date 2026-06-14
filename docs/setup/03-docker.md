# Docker

Three Compose targets and a multi-stage `Dockerfile` (`base` → `deps` → `dev` /
`builder` → `runner`).

## Files

- `Dockerfile` — multi-stage build; production `runner` uses Next.js standalone output and runs as a non-root user.
- `docker-compose.yml` — local infrastructure (Postgres, Redis, Mailpit) plus an optional app-in-Docker `dev` service.
- `docker-compose.prod.yml` — staging / VPS / production-like self-hosting.
- `.dockerignore` — keeps secrets and local build output out of the build context.

## Common commands

```bash
pnpm docker:dev      # docker compose up --build
pnpm docker:down     # docker compose down
pnpm docker:clean    # docker compose down -v   (drops volumes)
pnpm docker:prod     # docker compose -f docker-compose.prod.yml up --build -d
```

Infrastructure only (recommended for native dev):

```bash
docker compose up -d db redis mailpit
```

## Rules

- Use multi-stage builds and `output: "standalone"`.
- Run production containers as non-root.
- Never copy `.env` or host `node_modules` into the image.
- Use `--frozen-lockfile`.
- Do not run database migrations automatically in the app container — run them as
  a separate release step (see [runbooks/migrations.md](../runbooks/migrations.md)).

## Production notes

- Prefer managed PostgreSQL for real products.
- Store secrets in the host, a cloud secret manager, or the deployment platform.
- Do not commit `.env.production`.
- Put the app behind a reverse proxy / load balancer and terminate HTTPS outside
  the app container.
