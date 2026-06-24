"use client";

import * as React from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Tracks the user's reduced-motion preference. JS-driven effects (count-ups,
 * marquees, the queue lane) must check this — `globals.css` only resets CSS
 * animation, so motion implemented in JavaScript has to opt out here too.
 *
 * Returns `false` (motion allowed) for the first render so server and client
 * markup match, then reconciles to the live value on mount and whenever the OS
 * setting changes mid-session.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mql = window.matchMedia(QUERY);
    setReduced(mql.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
