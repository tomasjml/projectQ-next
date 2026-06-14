// Next.js "proxy" (formerly middleware). Refreshes the Auth.js session at the
// edge for protected product surfaces.
//
// Until a provider is configured, this is a pass-through: running the Auth.js
// handler with no provider/secret would throw MissingSecret on every matched
// request. As soon as auth is set up it enforces sessions on the matched routes.
//
// The matcher is intentionally scoped to protected areas so public marketing
// pages, the auth routes, and static assets are never blocked or slowed.
//
// Add a strict Content-Security-Policy here once the third-party script list is
// known (see docs/best-practices/security.md).
import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { isAuthConfigured } from "@/server/auth/config";

export const proxy = isAuthConfigured ? auth : () => NextResponse.next();

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/settings/:path*"],
};
