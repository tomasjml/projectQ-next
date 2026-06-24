"use client";

import * as React from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./queue-lane.module.css";

/**
 * The live "walkaway lane" — customers shuffle toward the counter; some are
 * served (hop up, lime), others lose patience mid-queue and drop out (orange,
 * with a "–$" tag). The problem, animated. Route-local bespoke art; runs only
 * while on screen and only when motion is allowed. DOM nodes are managed
 * imperatively for cheap per-frame movement, matching the source prototype.
 */
function QueueLane() {
  const reduced = usePrefersReducedMotion();
  const laneRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const lane = laneRef.current;
    if (!lane || reduced) return;

    let custs: Array<HTMLDivElement & { _x: number }> = [];
    let active = false;
    let timers: number[] = [];
    let raf = 0;
    const counterGap = 98;
    const spacing = 38;
    const speed = 1.5;

    const spawn = () => {
      if (custs.length >= 16) return;
      const d = document.createElement("div") as HTMLDivElement & {
        _x: number;
      };
      d.className = styles.cust;
      d._x = -22;
      d.style.left = "-22px";
      lane.appendChild(d);
      custs.push(d);
    };
    const serve = () => {
      const front = custs[0];
      if (!front) return;
      const target = lane.clientWidth - counterGap;
      if (front._x < target - 6) return;
      custs.shift();
      front.classList.add(styles.served);
      window.setTimeout(() => front.remove(), 600);
    };
    const walkAway = () => {
      if (custs.length < 5) return;
      const i = 2 + Math.floor(Math.random() * (custs.length - 4));
      const c = custs[i];
      custs.splice(i, 1);
      c.classList.add(styles.leaving);
      const tag = document.createElement("div");
      tag.className = styles.tag;
      tag.textContent = `walked away · –$${8 + Math.floor(Math.random() * 16)}`;
      tag.style.left = `${Math.max(0, c._x - 30)}px`;
      lane.appendChild(tag);
      window.setTimeout(() => tag.remove(), 1300);
      window.setTimeout(() => {
        c.classList.remove(styles.leaving);
        c.classList.add(styles.gone);
        window.setTimeout(() => c.remove(), 650);
      }, 460);
    };
    const tick = () => {
      if (active) {
        const target0 = lane.clientWidth - counterGap;
        custs.forEach((c, i) => {
          const target = target0 - i * spacing;
          if (c._x < target) c._x = Math.min(c._x + speed, target);
          c.style.left = `${c._x}px`;
        });
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          active = entry.isIntersecting;
          if (active && !timers.length) {
            timers.push(
              window.setInterval(spawn, 950),
              window.setInterval(serve, 1800),
              window.setInterval(walkAway, 5200),
            );
          } else if (!active) {
            timers.forEach((t) => window.clearInterval(t));
            timers = [];
          }
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(lane);

    for (let k = 0; k < 6; k++) spawn();
    custs.forEach((c, i) => {
      c._x = lane.clientWidth - counterGap - i * spacing - 60;
      c.style.left = `${c._x}px`;
    });
    raf = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearInterval(t));
      cancelAnimationFrame(raf);
      custs.forEach((c) => c.remove());
      custs = [];
    };
  }, [reduced]);

  return (
    <div ref={laneRef} className={styles.lane} aria-hidden="true">
      <div className={styles.label}>// every queue, right now</div>
      <div className={`${styles.label} ${styles.labelR}`}>
        ↓ qeep fixes this
      </div>
      <div className={styles.counter}>Counter ✓</div>
    </div>
  );
}

export { QueueLane };
