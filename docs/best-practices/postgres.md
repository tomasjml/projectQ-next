# PostgreSQL Best Practices

## Purpose

PostgreSQL is the system of record. Local development uses the `postgres:17-alpine`
Compose service; production should prefer a managed instance.

## Project conventions

- Use a single connection pool (`max: 10`) created in `src/server/db/index.ts`.
- Scope every query by user / organization in the DAL.
- Use UUID primary keys and `timestamptz` for time columns.
- Keep credentials in env vars; never hardcode connection strings.

## Do not

- Do not connect to the database from Client Components.
- Do not run unbounded queries — paginate.
- Do not store secrets or PII unencrypted where avoidable.
- Do not point local development at a production database.

## Review checklist

- Is the query indexed and bounded?
- Is the connection pool reused (not created per request)?
- Are migrations reviewed and reversible where possible?

## References

- [postgresql.org/docs](https://www.postgresql.org/docs/)
- [setup/04-database.md](../setup/04-database.md)
