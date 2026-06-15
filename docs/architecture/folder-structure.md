# Folder Structure

```
.
├── docs/                      # this knowledge base
├── public/                    # static assets
├── src/
│   ├── app/                   # App Router
│   │   ├── (marketing)/       # public marketing surface (home page)
│   │   ├── (auth)/            # login / auth surfaces
│   │   ├── (dashboard)/       # authenticated product surface
│   │   ├── admin/             # admin surface
│   │   ├── api/               # route handlers (health, auth)
│   │   ├── _components/       # app-local components (web-vitals)
│   │   ├── layout.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── global-error.tsx
│   ├── components/
│   │   ├── ui/                # shadcn/ui primitives, one folder per component
│   │   │   └── button/        #   button.tsx, button.module.css, *.stories.tsx, index.ts
│   │   ├── shared/
│   │   ├── forms/
│   │   └── layout/
│   ├── features/              # auth, billing, organizations, users, projects
│   ├── server/                # server-only modules
│   │   ├── auth/  db/  dal/  email/  billing/  analytics/  observability/
│   ├── lib/                   # env.ts, routes.ts, constants.ts, utils.ts
│   ├── styles/globals.css
│   ├── test/                  # setup.ts, factories/
│   ├── auth.ts                # Auth.js instance (resolved via @/auth)
│   ├── proxy.ts               # edge proxy / middleware
│   └── instrumentation.ts     # OpenTelemetry registration
├── e2e/                       # Playwright specs
├── Dockerfile
├── docker-compose.yml
├── docker-compose.prod.yml
├── drizzle.config.ts
├── next.config.ts
├── vitest.config.mts
└── playwright.config.ts
```

## Conventions

- `@/*` resolves to `src/*`. `auth.ts` and `proxy.ts` live in `src/` so `@/auth`
  resolves correctly.
- Route groups (`(marketing)`, `(auth)`, `(dashboard)`) organize product surfaces
  without affecting URLs.
- Anything under `src/server` is `server-only` and must never be imported by a
  Client Component.
