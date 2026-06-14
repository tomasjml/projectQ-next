import type { NextAuthConfig } from "next-auth";

/**
 * Central Auth.js configuration.
 *
 * Providers are intentionally empty in the boilerplate. Add a provider
 * (e.g. GitHub, Google, Credentials) when wiring real authentication.
 *
 * Vendor alternatives kept documented in `docs/best-practices/auth.md`:
 * Clerk, Supabase Auth, Auth0, Better Auth.
 */
export const authConfig = {
  providers: [],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
} satisfies NextAuthConfig;

/**
 * Single source of truth for "is real authentication set up?".
 *
 * It is `false` until a provider is added, which is what activates the dev mock
 * user and keeps the edge proxy in pass-through mode. Note: this is a static
 * check (no validated `env` import) so it is safe to read from edge middleware
 * and from pages that must run before a `.env` exists.
 */
export const isAuthConfigured = authConfig.providers.length > 0;
