# Deployment

The app produces a standalone build (`output: "standalone"`) and a non-root
production Docker image. Deploy it anywhere that runs a container or a Node 24
server.

## Options

1. **Managed platform** (Vercel, etc.) — push to Git, set env vars in the dashboard.
2. **Container platform** (Fly, Render, Railway, ECS, Cloud Run) — build the
   `runner` image and supply env vars + a managed Postgres.
3. **Self-hosted / VPS** — `docker-compose.prod.yml` with a reverse proxy in front.

## Release steps

See [runbooks/release.md](../runbooks/release.md). In short:

1. Confirm CI is green.
2. Run database migrations as a **separate** release step.
3. Build and deploy the app.
4. Check `/api/health`, logs, and error tracking.
5. Watch Web Vitals once traffic arrives.

## Production checklist

- Managed PostgreSQL (preferred) with backups.
- Secrets from a secret manager, never committed.
- HTTPS terminated outside the app container.
- Migrations gated and reviewed.
- Observability + error tracking connected before launch.
