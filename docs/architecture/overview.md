# Architecture Overview

The boilerplate is a single Next.js App Router application with strict boundaries
between framework code, product features, and infrastructure.

## Layers

```
Client Components ──▶ Server Components ──▶ Server Actions / Route Handlers
                                                   │
                                                   ▼
                                        Data Access Layer (src/server/dal)
                                                   │
                                                   ▼
                                        Drizzle ORM ──▶ PostgreSQL
```

- **`src/app`** — routing, layouts, pages, route handlers. Server Components by default.
- **`src/components`** — `ui/` (shadcn primitives), `shared/`, `forms/`, `layout/`.
- **`src/features`** — product-specific UI + thin Server Actions per domain.
- **`src/server`** — server-only modules: `auth`, `db`, `dal`, `email`, `billing`,
  `analytics`, `observability`. Everything here is `server-only`.
- **`src/lib`** — vendor-neutral helpers: `env`, `routes`, `constants`, `utils`.

## Key principles

- Server Components and Server Actions do the work; Client Components stay small.
- The DAL is the only path to the database, and it authorizes every call.
- Vendor integrations live behind server adapters so they can be swapped.
- Validated, typed env vars; no raw `process.env` in app code.

See the per-topic docs: [folder-structure](folder-structure.md),
[data-access-layer](data-access-layer.md), [server-actions](server-actions.md),
[caching](caching.md), [vendor-boundaries](vendor-boundaries.md).
