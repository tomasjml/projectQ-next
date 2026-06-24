"use client";

import * as React from "react";

export interface UseRevealOptions {
  /** Fraction of the element visible before it reveals. */
  threshold?: number;
  /** Reveal only once, then stop observing. Defaults to true. */
  once?: boolean;
}

/**
 * Adds an IntersectionObserver-driven "in view" flag to a node. The `Reveal`
 * wrapper uses this to fade/slide section content in on scroll. Falls back to
 * immediately visible when IntersectionObserver is unavailable.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.12,
  once = true,
}: UseRevealOptions = {}) {
  const ref = React.useRef<T>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once]);

  return { ref, visible };
}
