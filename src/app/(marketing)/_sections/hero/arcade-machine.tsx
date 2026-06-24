"use client";

import * as React from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./arcade-machine.module.css";

/**
 * Procedural CSS-3D arcade cabinet (route-local bespoke art — single use, so
 * not promoted to a component library). It plays itself: the "now serving"
 * number ticks, the joystick flicks and the buttons press on a loop, and the
 * cabinet yaws toward the cursor. All motion is gated on reduced-motion.
 */
function ArcadeMachine() {
  const reduced = usePrefersReducedMotion();
  const cabRef = React.useRef<HTMLDivElement>(null);
  const numRef = React.useRef<HTMLDivElement>(null);
  const fillRef = React.useRef<HTMLDivElement>(null);
  const b1Ref = React.useRef<HTMLDivElement>(null);
  const b2Ref = React.useRef<HTMLDivElement>(null);
  const joyRef = React.useRef<HTMLDivElement>(null);

  // Cursor yaw.
  React.useEffect(() => {
    if (reduced || !window.matchMedia("(pointer:fine)").matches) return;
    const cab = cabRef.current;
    if (!cab) return;
    let target = -20;
    let current = -20;
    let raf: number | null = null;
    const step = () => {
      current += (target - current) * 0.07;
      cab.style.setProperty("--ry", `${current.toFixed(2)}deg`);
      raf =
        Math.abs(target - current) > 0.05 ? requestAnimationFrame(step) : null;
    };
    const onMove = (e: MouseEvent) => {
      target = -20 + (e.clientX / window.innerWidth - 0.5) * 24;
      if (!raf) raf = requestAnimationFrame(step);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  // Self-playing loop.
  React.useEffect(() => {
    if (reduced) return;
    let v = 4;
    const id = window.setInterval(() => {
      v = v <= 1 ? 4 : v - 1;
      if (numRef.current) numRef.current.textContent = `0${v}`;
      if (fillRef.current)
        fillRef.current.style.width = `${100 - (v / 4) * 60}%`;
      const btn = Math.random() < 0.5 ? b1Ref.current : b2Ref.current;
      if (btn) {
        btn.classList.add(styles.press);
        window.setTimeout(() => btn.classList.remove(styles.press), 200);
      }
      if (joyRef.current) {
        joyRef.current.style.transform = `rotate(${Math.random() < 0.5 ? -14 : 14}deg)`;
        window.setTimeout(() => {
          if (joyRef.current) joyRef.current.style.transform = "";
        }, 430);
      }
    }, 1900);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className={styles.scene} data-depth="14" aria-hidden="true">
      <div className={styles.float}>
        <div ref={cabRef} className={styles.cab}>
          <div className={`${styles.face} ${styles.right}`} />
          <div className={`${styles.face} ${styles.top}`} />
          <div className={`${styles.face} ${styles.front}`}>
            <div className={styles.marq}>
              <span className={styles.blink} />
              qeep<span className={styles.marqArrow}>↗</span>
            </div>
            <div className={styles.bezel}>
              <div className={styles.screen}>
                <div className={styles.ns}>Now serving</div>
                <div ref={numRef} className={styles.num}>
                  04
                </div>
                <div className={styles.sub}>↑ your spot is safe</div>
                <div className={styles.bar}>
                  <div ref={fillRef} className={styles.fill} />
                </div>
              </div>
            </div>
            <div className={styles.deck}>
              <div ref={joyRef} className={styles.joy}>
                <div className={styles.shaft} />
                <div className={styles.knob} />
              </div>
              <div className={styles.btns}>
                <div ref={b1Ref} className={`${styles.btn} ${styles.b1}`} />
                <div ref={b2Ref} className={`${styles.btn} ${styles.b2}`} />
              </div>
            </div>
            <div className={styles.coin}>
              <div className={styles.slot} />
              <div className={styles.ic}>No coin needed</div>
            </div>
          </div>
        </div>
        <div className={styles.shadow} />
      </div>
    </div>
  );
}

export { ArcadeMachine };
