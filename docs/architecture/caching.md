# Caching

Next.js caching is powerful and easy to misuse. The default stance here is
**explicit and conservative**.

## Guidelines

- Do **not** fetch user-specific data inside globally cached functions.
- Make caching intentional — annotate why a fetch is cached or dynamic.
- Use `revalidatePath` / `revalidateTag` after mutations, scoped to what changed.
- Prefer per-request data for anything tied to the authenticated user.
- Treat the Data Access Layer as request-scoped; do not cache its results across users.

## Review questions

- Is this data user-specific? If so, it must not be globally cached.
- Is the cache lifetime intentional and documented?
- After a mutation, are the right paths/tags revalidated?
