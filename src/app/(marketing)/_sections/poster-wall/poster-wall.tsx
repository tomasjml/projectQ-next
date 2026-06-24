"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./poster-wall.module.css";

/**
 * Kinetic poster wall — three tilted word rows that drift on their own and
 * react to scroll velocity (speed + skew), plus a spinning rubber-stamp badge
 * and a live "now serving" counter. Bespoke route-local art; the scroll loop is
 * disabled under reduced motion, leaving a static poster.
 */
function PosterWall() {
  const reduced = usePrefersReducedMotion();
  const wallRef = React.useRef<HTMLDivElement>(null);
  const trackRefs = [
    React.useRef<HTMLDivElement>(null),
    React.useRef<HTMLDivElement>(null),
    React.useRef<HTMLDivElement>(null),
  ];
  const rowRefs = [
    React.useRef<HTMLDivElement>(null),
    React.useRef<HTMLDivElement>(null),
    React.useRef<HTMLDivElement>(null),
  ];
  const [ns, setNs] = React.useState(42);

  // Live "now serving" counter.
  React.useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setNs((n) => (n >= 59 ? 42 : n + 1));
    }, 1500);
    return () => window.clearInterval(id);
  }, [reduced]);

  // Scroll-reactive drift.
  React.useEffect(() => {
    if (reduced) return;
    const wall = wallRef.current;
    if (!wall) return;
    const config = [
      { dir: 1, speed: 0.65, k: 6 },
      { dir: -1, speed: 0.5, k: 8 },
      { dir: 1, speed: 0.85, k: 5 },
    ];
    const rows = config.map((c, i) => ({
      ...c,
      el: trackRefs[i].current,
      off: 0,
      seg: 1,
    }));
    if (rows.some((r) => !r.el)) return;

    const measure = () => {
      rows.forEach((r) => {
        r.seg = r.el!.scrollWidth / 2 || 1;
      });
    };
    measure();
    window.addEventListener("resize", measure);

    let active = false;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (active = e.isIntersecting)),
      { threshold: 0 },
    );
    io.observe(wall);

    let lastY = window.scrollY;
    let vel = 0;
    let raf = 0;
    const loop = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      vel += (dy - vel) * 0.12;
      if (active) {
        const skew = Math.max(-9, Math.min(9, -vel * 0.4));
        rowRefs.forEach((r) =>
          r.current?.style.setProperty("--skew", `${skew.toFixed(2)}deg`),
        );
        rows.forEach((r) => {
          r.off += (r.speed + vel * r.k * 0.1) * r.dir;
          r.off = ((r.off % r.seg) + r.seg) % r.seg;
          r.el!.style.transform = `translateX(${(-r.off).toFixed(1)}px)`;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", measure);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const row1 = (
    <>
      <span className={cn(styles.word, styles.twOrange)}>KEEP</span>
      <span className={cn(styles.word, styles.ow, styles.owWhite)}>EVERY</span>
      <span className={cn(styles.word, styles.boxed)}>CUSTOMER</span>
      <span className={cn(styles.mark, styles.twOrange)} />
      <span className={cn(styles.word, styles.ow, styles.owOrange)}>KEEP</span>
      <span className={cn(styles.word, styles.twWhite)}>EVERY</span>
      <span className={cn(styles.word, styles.twOrange)}>CUSTOMER</span>
      <span className={cn(styles.mark, styles.twLime)} />
    </>
  );
  const row2 = (
    <>
      <span className={cn(styles.word, styles.ow, styles.owPurple)}>
        MAKE THE
      </span>
      <span className={cn(styles.word, styles.boxedOrange)}>WAIT</span>
      <span className={cn(styles.word, styles.twPurple)}>WORTH IT</span>
      <span className={cn(styles.mark, styles.twBlue)} />
      <span className={cn(styles.word, styles.twBlue)}>MAKE THE</span>
      <span className={cn(styles.word, styles.ow, styles.owWhite)}>WAIT</span>
      <span className={cn(styles.word, styles.boxed)}>WORTH IT</span>
      <span className={cn(styles.mark, styles.twPurple)} />
    </>
  );
  const row3 = (
    <>
      <span className={styles.word}>
        NOW SERVING<span className={styles.nsNum}>Nº 0{ns}</span>
      </span>
      <span className={styles.word}>✕</span>
      <span className={styles.word}>ZERO WALKAWAYS</span>
      <span className={styles.word}>✕</span>
      <span className={styles.word}>SCAN · ENGAGE · STAY</span>
      <span className={styles.word}>✕</span>
      <span className={styles.word}>
        NOW SERVING<span className={styles.nsNum}>Nº 0{ns}</span>
      </span>
      <span className={styles.word}>✕</span>
      <span className={styles.word}>LIVE IN 48 HOURS</span>
      <span className={styles.word}>✕</span>
    </>
  );

  return (
    <div ref={wallRef} className={styles.wall} aria-hidden="true">
      <div className={styles.stamp}>
        <div className={styles.disc}>
          <svg viewBox="0 0 160 160" width="160" height="160">
            <circle
              cx="80"
              cy="80"
              r="78"
              fill="#0A0A0A"
              stroke="#CDFF2E"
              strokeWidth="2.5"
            />
            <defs>
              <path
                id="stampCircle"
                d="M 80,80 m -58,0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
              />
            </defs>
            <text
              fill="#CDFF2E"
              fontFamily="var(--font-dm-mono), monospace"
              fontSize="12.5"
              letterSpacing="3.4"
            >
              <textPath href="#stampCircle">
                MAKE THE WAIT WORTH IT • KEEP EVERY CUSTOMER •
              </textPath>
            </text>
          </svg>
        </div>
        <div className={styles.core}>↗</div>
      </div>

      <div ref={rowRefs[0]} className={cn(styles.row, styles.r1)}>
        <div ref={trackRefs[0]} className={styles.track}>
          {row1}
          {row1}
        </div>
      </div>
      <div ref={rowRefs[1]} className={cn(styles.row, styles.r2)}>
        <div ref={trackRefs[1]} className={styles.track}>
          {row2}
          {row2}
        </div>
      </div>
      <div
        ref={rowRefs[2]}
        className={cn(styles.row, styles.r3, styles.rowMono)}
      >
        <div ref={trackRefs[2]} className={styles.track}>
          {row3}
          {row3}
        </div>
      </div>
    </div>
  );
}

export { PosterWall };
