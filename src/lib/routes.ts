/**
 * Centralized route map. Import these instead of hardcoding paths so that
 * route changes happen in one place.
 */
export const routes = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  admin: "/admin",
  settings: "/settings",
  api: {
    health: "/api/health",
    auth: "/api/auth",
  },
} as const;

export type AppRoute = typeof routes;
