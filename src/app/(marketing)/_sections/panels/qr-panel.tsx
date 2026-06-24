"use client";

import * as React from "react";

import { DisplayHeading } from "@/components/atoms/display-heading";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { Highlight } from "@/components/atoms/highlight";
import { Reveal } from "@/components/atoms/reveal";
import { Panel } from "@/components/organisms/panel";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import shared from "../shared.module.css";
import styles from "./qr-panel.module.css";

/**
 * Panel 2 — the QR scan scene: a printed sign is scanned, a dot travels the
 * dashed link, and the branded phone boots its modules in. The `play` class
 * replays the loop while on screen; reduced motion shows the resolved end
 * state. Bespoke art, route-local.
 */
function QrPanel() {
  const reduced = usePrefersReducedMotion();
  const [play, setPlay] = React.useState(false);
  const sceneRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (reduced) {
      setPlay(true);
      return;
    }
    let loop: number | undefined;
    const replay = () => {
      setPlay(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setPlay(true)));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            replay();
            window.clearInterval(loop);
            loop = window.setInterval(replay, 7000);
          } else {
            window.clearInterval(loop);
          }
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(scene);
    return () => {
      observer.disconnect();
      window.clearInterval(loop);
    };
  }, [reduced]);

  const text = (
    <Reveal>
      <Eyebrow color="orange" className={shared.eyebrowSpace}>
        // step 03–04
      </Eyebrow>
      <DisplayHeading size="panel" tone="light" className={shared.panelTitle}>
        HANG THE QR.
        <br />
        CUSTOMERS <Highlight variant="purple">STAY.</Highlight>
      </DisplayHeading>
      <p className={cn(shared.panelDesc, shared.panelDescLight)}>
        We send a print-ready QR sign. Place it where customers wait — they
        scan, land on your branded page, and stay engaged with live queue
        status, games, menu, and rewards.
      </p>
      <a href="#brand" className={cn(shared.panelCta, shared.panelCtaLime)}>
        See the experience ↗
      </a>
    </Reveal>
  );

  const visual = (
    <Reveal variant="scale">
      <div
        ref={sceneRef}
        className={cn(styles.scene, play && styles.play)}
        aria-hidden="true"
      >
        <div className={styles.sign}>
          <div className={styles.signTitle}>
            Scan while
            <br />
            you wait
          </div>
          <svg className={styles.qr} viewBox="0 0 21 21">
            <rect width="21" height="21" fill="#FFFDF6" />
            <g fill="#0A0A0A">
              <path d="M0 0h7v7H0zM2 2h3v3H2z" fillRule="evenodd" />
              <path d="M14 0h7v7h-7zM16 2h3v3h-3z" fillRule="evenodd" />
              <path d="M0 14h7v7H0zM2 16h3v3H2z" fillRule="evenodd" />
              <rect x="9" y="0" width="1" height="1" />
              <rect x="11" y="1" width="1" height="1" />
              <rect x="9" y="2" width="2" height="1" />
              <rect x="12" y="3" width="1" height="1" />
              <rect x="9" y="4" width="1" height="2" />
              <rect x="11" y="5" width="2" height="1" />
              <rect x="0" y="9" width="2" height="1" />
              <rect x="3" y="9" width="1" height="2" />
              <rect x="5" y="10" width="2" height="1" />
              <rect x="1" y="11" width="1" height="1" />
              <rect x="4" y="12" width="2" height="1" />
              <rect x="0" y="12" width="1" height="1" />
              <rect x="9" y="9" width="3" height="3" />
              <rect x="13" y="9" width="1" height="1" />
              <rect x="15" y="10" width="2" height="1" />
              <rect x="18" y="9" width="1" height="2" />
              <rect x="20" y="11" width="1" height="1" />
              <rect x="13" y="12" width="2" height="2" />
              <rect x="16" y="13" width="1" height="1" />
              <rect x="19" y="13" width="2" height="1" />
              <rect x="9" y="14" width="1" height="2" />
              <rect x="11" y="15" width="2" height="1" />
              <rect x="14" y="16" width="2" height="2" />
              <rect x="17" y="15" width="1" height="1" />
              <rect x="19" y="16" width="1" height="2" />
              <rect x="9" y="18" width="2" height="1" />
              <rect x="12" y="19" width="1" height="1" />
              <rect x="15" y="19" width="3" height="1" />
              <rect x="9" y="20" width="1" height="1" />
              <rect x="19" y="19" width="2" height="2" />
            </g>
          </svg>
          <div className={styles.signSub}>freshcutz.qeep.app</div>
          <div className={styles.beam} />
        </div>

        <div className={styles.link}>
          <div className={styles.dot} />
        </div>

        <div className={styles.phone}>
          <div className={styles.phoneScreen}>
            <div className={cn(styles.block, styles.b1)}>
              <div className={styles.name}>Fresh Cutz ✂️</div>
              <div className={styles.sub}>Your chair is coming up</div>
            </div>
            <div className={cn(styles.block, styles.b2, styles.queue)}>
              <div className={styles.qLabel}>Queue position</div>
              <div className={styles.qNum}>2</div>
              <div className={styles.qWait}>~15 min wait</div>
            </div>
            <div className={cn(styles.block, styles.b3, styles.feat)}>
              🎮 Trivia — win an upgrade
            </div>
            <div className={cn(styles.block, styles.b4, styles.loy)}>
              ⬛⬛⬜⬜ 2 cuts to a free trim
            </div>
          </div>
        </div>
      </div>
      <div className={styles.floatSq} aria-hidden="true" />
    </Reveal>
  );

  return <Panel tone="dark" flip text={text} visual={visual} />;
}

export { QrPanel };
