import "server-only";

import { auth } from "@/auth";
import { DEV_MOCK_USER, isDevMockUserEnabled } from "@/server/auth/dev-user";

/**
 * Returns the authenticated user or `null`.
 * Always call this inside Server Components, Route Handlers, and Server
 * Actions that touch protected data — never trust page-level protection alone.
 *
 * Before Auth.js is configured, a dev-only mock user may stand in for a real
 * session (see `dev-user.ts`); this is hard-disabled in production.
 */
export async function getCurrentUser() {
  // Dev-only: before Auth.js is configured, stand in a mock user and skip
  // auth() entirely — with no provider/secret it would throw MissingSecret.
  if (isDevMockUserEnabled()) {
    return DEV_MOCK_USER;
  }

  const session = await auth();
  return session?.user ?? null;
}
