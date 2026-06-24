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
import styles from "./builder-panel.module.css";

type ModuleId = "queue" | "game" | "menu" | "loyalty" | "story";

const MODULES: Array<{ id: ModuleId; label: string }> = [
  { id: "queue", label: "Live queue" },
  { id: "game", label: "Spin-to-win" },
  { id: "menu", label: "Menu + special" },
  { id: "loyalty", label: "Loyalty stamps" },
  { id: "story", label: "Your story" },
];

const BLOCK_CONTENT: Record<ModuleId, React.ReactNode> = {
  queue: (
    <div className={styles.blockIn}>
      <div>YOUR POSITION</div>
      <div className={styles.queueBig}>Nº 4 · ~8 min</div>
    </div>
  ),
  game: <div className={styles.blockIn}>🌀 Spin — win a freebie</div>,
  menu: (
    <div className={styles.blockIn}>
      <span>Today&apos;s special</span>
      <span>$4.50</span>
    </div>
  ),
  loyalty: <div className={styles.blockIn}>⬛⬛⬛⬜⬜ 3/5 stamps</div>,
  story: (
    <div className={styles.blockIn}>
      &quot;We opened in 2019 with one espresso machine…&quot;
    </div>
  ),
};

/**
 * Panel 1 — the interactive app builder. Flip a module and the branded phone
 * assembles it live; the toggles auto-assemble on first reveal unless the user
 * has already touched them. Honors reduced motion (assembles instantly).
 */
function BuilderPanel() {
  const reduced = usePrefersReducedMotion();
  const [on, setOn] = React.useState<Record<ModuleId, boolean>>({
    queue: false,
    game: false,
    menu: false,
    loyalty: false,
    story: false,
  });
  const touched = React.useRef(false);
  const shellRef = React.useRef<HTMLDivElement>(null);

  function toggle(id: ModuleId) {
    touched.current = true;
    setOn((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  React.useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          obs.unobserve(shell);
          if (reduced) {
            setOn({
              queue: true,
              game: true,
              menu: true,
              loyalty: true,
              story: true,
            });
            return;
          }
          MODULES.forEach((mod, i) => {
            window.setTimeout(
              () => {
                if (touched.current) return;
                setOn((prev) => ({ ...prev, [mod.id]: true }));
              },
              500 + i * 480,
            );
          });
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(shell);
    return () => observer.disconnect();
  }, [reduced]);

  const text = (
    <Reveal>
      <Eyebrow color="orange" className={shared.eyebrowSpace}>
        // step 01–02
      </Eyebrow>
      <DisplayHeading size="panel" className={shared.panelTitle}>
        PICK YOUR PLAN.
        <br />
        WE <Highlight variant="purple">BUILD IT.</Highlight>
      </DisplayHeading>
      <p className={shared.panelDesc}>
        Choose the features that fit your business. Qeep designs and launches a
        custom, branded web app — zero code, zero dashboards, zero effort from
        you.
      </p>
      <a href="#cta" className={cn(shared.panelCta, shared.panelCtaInk)}>
        Get started ↗
      </a>
    </Reveal>
  );

  const visual = (
    <Reveal variant="scale">
      <div ref={shellRef} className={styles.shell}>
        <div className={styles.hint}>
          // try it — flip a module, watch your app assemble
        </div>
        <div className={styles.builder}>
          <div className={styles.toggles}>
            {MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className={cn(styles.bt, on[mod.id] && styles.btOn)}
                aria-pressed={on[mod.id]}
                onClick={() => toggle(mod.id)}
              >
                <span className={styles.sw} aria-hidden="true" />
                {mod.label}
              </button>
            ))}
          </div>
          <div className={styles.phone} aria-hidden="true">
            <div className={styles.url}>yourbiz.qeep.app</div>
            <div className={styles.welcome}>Welcome to Yourbiz 👋</div>
            {MODULES.map((mod) => (
              <div
                key={mod.id}
                className={cn(
                  styles.block,
                  styles[mod.id],
                  on[mod.id] && styles.blockOn,
                )}
              >
                {BLOCK_CONTENT[mod.id]}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.floatSq} aria-hidden="true" />
    </Reveal>
  );

  return <Panel id="how" grid tone="light" text={text} visual={visual} />;
}

export { BuilderPanel };
