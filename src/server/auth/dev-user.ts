import "server-only";

import type { User } from "next-auth";

import { isAuthConfigured } from "@/server/auth/config";

/**
 * Stable mock user used during local development before Auth.js is configured.
 *
 * Auth.js has no built-in "mock/dev user" feature — the official recommendation
 * is a Credentials provider (https://authjs.dev/getting-started/authentication/credentials),
 * which is explicitly not for production. This is a boilerplate convenience so
 * protected surfaces are reachable while you build, before wiring a real provider.
 */
export const DEV_MOCK_USER = {
  id: "00000000-0000-0000-0000-000000000000",
  name: "Dev User",
  email: "dev@example.com",
  image: null,
} satisfies User;

/**
 * Read the `AUTH_DEV_MOCK_USER` toggle straight from `process.env` — NOT from
 * the validated `@/lib/env` object.
 *
 * This is a deliberate exception to the "always use validated env" rule: the
 * whole point of the mock is to run the app with zero configuration (no `.env`,
 * no secret, no DB). Routing this flag through `createEnv` would force every
 * page that calls `getCurrentUser()` to validate `DATABASE_URL`/`AUTH_SECRET`,
 * which is exactly what we want to avoid here. It defaults to enabled when unset.
 */
function devMockFlagEnabled(): boolean {
  const raw = process.env.AUTH_DEV_MOCK_USER?.trim().toLowerCase();
  if (!raw) return true; // default on when unset/empty
  return !["false", "0", "no", "off"].includes(raw);
}

/**
 * Whether the dev mock user should stand in for a real session.
 *
 * Enabled only when ALL of these hold:
 * - the `AUTH_DEV_MOCK_USER` flag is on (the default when unset),
 * - we are NOT in production (a mock auth bypass must never ship), and
 * - no Auth.js provider is configured yet (it disables itself automatically the
 *   moment you add a real provider).
 */
export function isDevMockUserEnabled(): boolean {
  return (
    devMockFlagEnabled() &&
    process.env.NODE_ENV !== "production" &&
    !isAuthConfigured
  );
}
