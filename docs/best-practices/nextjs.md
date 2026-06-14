# Next.js Best Practices

## Purpose

Next.js is the application framework: routing, rendering, Server Components,
Server Actions, and the web API surface.

## Use it for

- App Router routing.
- Server Components.
- Server Actions.
- Route Handlers.
- Metadata.
- Image and font optimization.
- API endpoints that belong to the web app.

## Project conventions

- Use `src/app`.
- Use route groups for product surfaces.
- Use Server Components by default.
- Use Client Components only when needed.
- Use `loading.tsx`, `error.tsx`, and `not-found.tsx`.
- Keep Server Actions thin.
- Keep DB logic in the DAL.
- Keep vendor integrations behind server adapters.

## Do not

- Do not use Pages Router for new features.
- Do not fetch user-specific data in globally cached functions.
- Do not place database queries directly in Client Components.
- Do not return sensitive DB rows to the client.
- Do not use wildcard image domains.

## Review checklist

- Is this route in the correct route group?
- Can this be a Server Component?
- Are mutations authenticated?
- Is caching intentional?
- Are metadata and error states handled?

## References

- Installed docs: `node_modules/next/dist/docs/`
- [nextjs.org/docs](https://nextjs.org/docs)
- ADR [0001](../decisions/0001-use-next-app-router.md)
