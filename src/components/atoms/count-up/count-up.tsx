"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./count-up.module.css";

export interface CountUpProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Target value to count to. */
  to: number;
  /** Text before the number, e.g. "10–". */
  prefix?: string;
  /** Text after the number, e.g. "K" or "×". */
  suffix?: string;
  /** Animation duration in ms. */
  duration?: number;
}

/**
 * Counts from zero to `to` when scrolled into view, cubic-eased. Honors reduced
 * motion (snaps to the final value) per the JS-motion rule. Tabular figures so
 * the width doesn't jitter while ticking.
 */
function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 900,
  className,
  ...props
}: CountUpProps) {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const [value, setValue] = React.useState(0);
  const started = React.useRef(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      if (reduced) {
        setValue(to);
        return;
      }
      const start = performance.now();
      const frame = (t: number) => {
        const p = Math.min((t - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            run();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [to, duration, reduced]);

  return (
    <span ref={ref} className={cn(styles.count, className)} {...props}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export { CountUp };
