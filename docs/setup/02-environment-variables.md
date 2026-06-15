# Environment Variables

Environment variables are validated at startup with Zod via
[`@t3-oss/env-nextjs`](https://env.t3.gg) in [`src/lib/env.ts`](../../src/lib/env.ts).
Invalid or missing variables fail the boot (and the build, unless explicitly skipped).

## Variables

| Variable              | Scope  | Description                             |
| --------------------- | ------ | --------------------------------------- |
| `NODE_ENV`            | server | `development` \| `test` \| `production` |
| `NEXT_PUBLIC_APP_URL` | client | Public base URL of the app              |
| `DATABASE_URL`        | server | Postgres connection string              |
| `AUTH_SECRET`         | server | Auth.js secret (min 32 chars)           |

## Rules

1. Never commit `.env`. Keep `.env.example` updated.
2. Validate env variables at startup — treat errors as build/boot failures.
3. Prefix only browser-safe variables with `NEXT_PUBLIC_`.
4. Access variables through `env` from `@/lib/env`, never `process.env` directly
   in application code.

## Generating a secret

```bash
npx auth secret
```

## Build-time skip

The Docker build sets `SKIP_ENV_VALIDATION=1` so images can be built without
runtime secrets. Validation still runs when the container boots.
