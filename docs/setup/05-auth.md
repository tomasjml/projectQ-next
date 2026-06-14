# Authentication

Default: [Auth.js](https://authjs.dev) (`next-auth@beta`).

## Layout

- Config: [`src/server/auth/config.ts`](../../src/server/auth/config.ts)
- Instance: [`src/auth.ts`](../../src/auth.ts) — exports `handlers`, `auth`, `signIn`, `signOut`
- Route handler: `src/app/api/auth/[...nextauth]/route.ts`
- Current user helper: [`src/server/auth/current-user.ts`](../../src/server/auth/current-user.ts) (`server-only`)
- Edge session refresh: [`src/proxy.ts`](../../src/proxy.ts) (scoped to protected routes)

## Enabling login

1. Add a provider to `authConfig.providers` (GitHub, Google, Credentials, …).
2. Set `AUTH_SECRET` (`npx auth secret`).
3. For OAuth, set the provider client id/secret env vars and add them to
   `src/lib/env.ts`.

## Dev mock user (before auth is configured)

Auth.js has no built-in mock-user feature — the
[official dev recommendation](https://authjs.dev/getting-started/authentication/credentials)
is a Credentials provider, which is explicitly not for production. To make
protected surfaces (e.g. `/dashboard`) reachable while you build, `getCurrentUser()`
returns a stable mock user when **all** of these hold:

- `AUTH_DEV_MOCK_USER` is true (the default when the var is unset),
- `NODE_ENV` is not `production`, and
- no Auth.js providers are configured yet.

It therefore disables itself automatically once you add a real provider, and it
**never** activates in production. Opt out earlier with `AUTH_DEV_MOCK_USER=false`.
See [`src/server/auth/dev-user.ts`](../../src/server/auth/dev-user.ts).

This path is intentionally **zero-config**: the flag is read directly from
`process.env` (not the validated `@/lib/env`), and `getCurrentUser()` returns the
mock without calling `auth()`. The edge proxy also stays in pass-through mode
until a provider exists (`isAuthConfigured` in `config.ts`). So protected pages
like `/dashboard` work with no `.env`, secret, or database present — no
`MissingSecret`, no env-validation errors. `@/lib/env` is only loaded by code
that genuinely needs it (the database layer).

## Vendor alternatives (documented, not wired)

- Clerk
- Supabase Auth
- Auth0
- Better Auth

Keep any alternative behind the same server helpers so product code does not care
which vendor is used.

## Rules

- Keep auth helpers `server-only`.
- Do not trust page-level protection alone — re-check auth inside Server Actions.
- Keep role / organization checks close to the Data Access Layer.
- Never expose raw session tokens to Client Components.
