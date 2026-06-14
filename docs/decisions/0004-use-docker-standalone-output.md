# Use Docker with Next.js standalone output

## Status

Accepted

## Context

We want portable, reproducible production images that run anywhere and stay small,
without vendor lock-in to a single hosting platform.

## Decision

Use a multi-stage `Dockerfile` with `output: "standalone"`. The production
`runner` stage copies only the standalone server + static assets and runs as a
non-root user. Compose files cover local infra and production-like self-hosting.

## Consequences

What improves: small images, fast cold starts, non-root by default, no host
`node_modules` or `.env` baked in, and deployability to any container platform.

Tradeoffs: standalone output must be configured and tested; migrations run as a
separate release step (never in the app container); image layering needs care to
stay cache-friendly.

## Alternatives considered

- Full `node_modules` image — larger and slower.
- Platform-specific build (e.g. only Vercel) — convenient but locks deployment.
