# Drizzle Best Practices

## Purpose

Drizzle ORM is the typed query layer over PostgreSQL. Prisma is the documented
alternative path.

## Project conventions

- Keep schema in `src/server/db/schema.ts`.
- Keep migrations committed.
- Use the DAL for queries and mutations.
- Keep DB access server-only.

## Do not

- Do not run migrations from app startup.
- Do not import DB modules in Client Components.
- Do not write raw SQL without a reason.
- Do not ignore migration review.

## Review checklist

- Does this migration match the schema change?
- Is the query scoped by user or organization?
- Is this DB call in the DAL?

## References

- [orm.drizzle.team](https://orm.drizzle.team)
- ADR [0003](../decisions/0003-use-drizzle-postgres.md)
