# Database

PostgreSQL with [Drizzle ORM](https://orm.drizzle.team). Prisma is documented as
an alternative path in [decisions/0003](../decisions/0003-use-drizzle-postgres.md).

## Layout

- Schema: [`src/server/db/schema.ts`](../../src/server/db/schema.ts)
- Client: [`src/server/db/index.ts`](../../src/server/db/index.ts) (`server-only`)
- Config: [`drizzle.config.ts`](../../drizzle.config.ts)
- Migrations: `src/server/db/migrations/` (committed)
- Queries/mutations: the Data Access Layer in `src/server/dal/`

## Workflow

```bash
pnpm db:generate    # generate SQL migration from schema changes
pnpm db:migrate     # apply migrations
pnpm db:studio      # browse data
```

## Rules

1. Keep schema under `src/server/db`.
2. Keep migrations committed.
3. Never run destructive migrations automatically on app startup.
4. Run migrations as a CI/CD step or a manual deployment step.
5. Use `server-only` for DB access — never import DB code into Client Components.
6. All reads/writes go through the DAL, which authenticates and authorizes first.
