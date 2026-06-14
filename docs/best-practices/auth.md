# Auth Best Practices

## Purpose

Authentication and authorization. Default is Auth.js; vendor alternatives are
documented so the product is not locked in.

## Project conventions

- Keep auth config centralized.
- Use server helpers for current user/session.
- Re-check auth inside mutations.
- Add role and organization checks near the DAL.

## Do not

- Do not rely only on page-level protection.
- Do not expose tokens to Client Components.
- Do not trust user IDs from client input.
- Do not skip authorization checks in Server Actions.

## Review checklist

- Is the user authenticated?
- Is the user authorized for this organization/resource?
- Is the action protected server-side?
- Is sensitive session data hidden?

## Vendor alternatives

Clerk · Supabase Auth · Auth0 · Better Auth — keep any of them behind the same
server helpers (`getCurrentUser`, etc.).

## References

- [authjs.dev](https://authjs.dev)
- `src/server/auth/`, `src/auth.ts`
