"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./scroll-progress.module.css";

export type ScrollProgressProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Fixed vermilion bar across the top that fills with page scroll progress.
 * Width is driven imperatively via a ref inside a single rAF-throttled scroll
 * handler to avoid re-rendering on every scroll event.
 */
function ScrollProgress({ className, ...props }: ScrollProgressProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      if (ref.current) ref.current.style.width = `${pct}%`;
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={ref}
      className={cn(styles.bar, className)}
      aria-hidden="true"
      {...props}
    />
  );
}

export { ScrollProgress };
