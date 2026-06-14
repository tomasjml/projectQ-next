# Use Drizzle ORM with PostgreSQL

## Status

Accepted

## Context

We need a typed database layer over PostgreSQL that is lightweight, SQL-first, and
easy to reason about, with a clear migration story.

## Decision

Use Drizzle ORM + `postgres` driver with Drizzle Kit for migrations. PostgreSQL is
the default database. Prisma remains a documented alternative path.

## Consequences

What improves: end-to-end types from schema, explicit SQL-like queries, small
runtime, committed SQL migrations, and a simple `server-only` client.

Tradeoffs: fewer batteries-included features than Prisma; relational query
ergonomics are improving but less mature; the team writes more explicit SQL.

## Alternatives considered

- Prisma — great DX and tooling, heavier runtime/codegen; kept as an alternative.
- Kysely — excellent query builder, but we want schema + migrations integrated.
- Raw SQL — maximal control, minimal safety.
