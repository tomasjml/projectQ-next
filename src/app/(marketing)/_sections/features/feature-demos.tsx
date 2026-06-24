"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./feature-demos.module.css";

/** Runs `setup` (returning a cleanup) only while the node is on screen. */
function useWhileVisible<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  setup: () => (() => void) | void,
  enabled: boolean,
) {
  const setupRef = React.useRef(setup);
  setupRef.current = setup;
  React.useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return;
    let cleanup: (() => void) | void;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !cleanup) {
            cleanup = setupRef.current();
          } else if (!entry.isIntersecting && cleanup) {
            cleanup();
            cleanup = undefined;
          }
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      if (cleanup) cleanup();
    };
  }, [ref, enabled]);
}

/* ── Live queue ── */
export function LiveQueueDemo() {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [serve, setServe] = React.useState("042");
  const [you, setYou] = React.useState("Nº 047");
  const [fill, setFill] = React.useState(20);

  useWhileVisible(
    ref,
    () => {
      let s = 42;
      const id = window.setInterval(() => {
        s = s >= 47 ? 42 : s + 1;
        setServe(`0${s}`);
        setYou(s >= 47 ? "YOU'RE UP" : "Nº 047");
        setFill(Math.min(((s - 41) / 6) * 100, 100));
      }, 1600);
      return () => window.clearInterval(id);
    },
    !reduced,
  );

  return (
    <div ref={ref} className={styles.qdemo}>
      <div>
        <div className={styles.qdLabel}>// now serving</div>
        <div className={styles.qdNum}>{serve}</div>
      </div>
      <div>
        <div className={styles.qdLabel}>you</div>
        <div className={styles.qdYou}>{you}</div>
        <div className={styles.qdBar}>
          <div className={styles.qdFill} style={{ width: `${fill}%` }} />
        </div>
      </div>
    </div>
  );
}

/* ── Spin wheel ── */
const PRIZES = [
  "🥐 free pastry",
  "☕ free shot",
  "🎟 10% off",
  "💈 free upgrade",
  "🌀 spin again",
  "🧋 free topping",
];
export function WheelDemo() {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [rot, setRot] = React.useState(0);
  const [prize, setPrize] = React.useState("tap the wheel ↑");
  const spinning = React.useRef(false);

  const spin = React.useCallback(() => {
    if (spinning.current || reduced) return;
    spinning.current = true;
    setRot((r) => r + 720 + Math.floor(Math.random() * 360));
    setPrize("spinning…");
    window.setTimeout(() => {
      setPrize(`→ ${PRIZES[Math.floor(Math.random() * PRIZES.length)]} ←`);
      spinning.current = false;
    }, 2150);
  }, [reduced]);

  useWhileVisible(
    ref,
    () => {
      const id = window.setInterval(spin, 5200);
      return () => window.clearInterval(id);
    },
    !reduced,
  );

  React.useEffect(() => {
    if (reduced) setPrize("→ 🥐 free pastry ←");
  }, [reduced]);

  return (
    <div ref={ref} className={styles.wheelDemo}>
      <button
        type="button"
        className={styles.wheelWrap}
        onClick={spin}
        aria-label="Spin the prize wheel"
      >
        <div className={styles.wheelPtr} />
        <div
          className={styles.wheel}
          style={{ transform: `rotate(${rot}deg)` }}
        />
        <div className={styles.wheelHub} />
      </button>
      <div className={styles.wheelPrize}>{prize}</div>
    </div>
  );
}

/* ── Loyalty stamps ── */
export function StampsDemo() {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [got, setGot] = React.useState(0);
  const [free, setFree] = React.useState(false);

  useWhileVisible(
    ref,
    () => {
      let si = 0;
      const id = window.setInterval(() => {
        if (si < 8) {
          si += 1;
          setGot(si);
        } else if (si === 8) {
          si += 1;
          setFree(true);
        } else {
          si = 0;
          setGot(0);
          setFree(false);
        }
      }, 520);
      return () => window.clearInterval(id);
    },
    !reduced,
  );

  return (
    <div ref={ref} className={styles.stampsDemo}>
      <div className={styles.stamps}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className={cn(styles.stamp, i < got && styles.stampGot)}>
            ✓
          </div>
        ))}
      </div>
      <div className={cn(styles.stampFree, free && styles.stampFreePop)}>
        FREE ONE ↗
      </div>
    </div>
  );
}

/* ── Upsell chat ── */
const CHATS: Array<[string, string, string]> = [
  [
    "Pairs well: almond croissant — add for $3?",
    "Add it ✓",
    "Done — ready with your order.",
  ],
  ["Make it a double shot for $1?", "Yes please ✓", "Upgraded. Nice choice."],
  [
    "New: iced horchata latte — try it?",
    "Add it ✓",
    "Added — first sip on us.",
  ],
];
export function ChatDemo() {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [msg, setMsg] = React.useState(CHATS[0]);
  const [shown, setShown] = React.useState<boolean[]>([true, true, true]);

  useWhileVisible(
    ref,
    () => {
      let ci = 0;
      const timeouts: number[] = [];
      const cycle = () => {
        setShown([false, false, false]);
        timeouts.push(
          window.setTimeout(() => {
            setMsg(CHATS[ci % CHATS.length]);
            ci += 1;
            setShown([true, false, false]);
            timeouts.push(
              window.setTimeout(() => setShown([true, true, false]), 900),
            );
            timeouts.push(
              window.setTimeout(() => setShown([true, true, true]), 1800),
            );
          }, 400),
        );
      };
      cycle();
      const id = window.setInterval(cycle, 6200);
      return () => {
        window.clearInterval(id);
        timeouts.forEach((t) => window.clearTimeout(t));
      };
    },
    !reduced,
  );

  return (
    <div ref={ref} className={styles.chat}>
      <div
        className={cn(
          styles.bubble,
          styles.bubBot,
          shown[0] && styles.bubbleIn,
        )}
      >
        {msg[0]}
      </div>
      <div
        className={cn(
          styles.bubble,
          styles.bubYou,
          shown[1] && styles.bubbleIn,
        )}
      >
        {msg[1]}
      </div>
      <div
        className={cn(
          styles.bubble,
          styles.bubBot,
          shown[2] && styles.bubbleIn,
        )}
      >
        {msg[2]}
      </div>
    </div>
  );
}

/* ── Typewriter story ── */
const LINES = [
  '"We opened in 2019 with one espresso machine and a folding table."',
  '"Meet Dana — pulling shots here since day one."',
  '"Every bean roasted four blocks away. Ask us about it."',
];
export function TypeDemo() {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [text, setText] = React.useState("");

  useWhileVisible(
    ref,
    () => {
      let li = 0;
      let chi = 0;
      let deleting = false;
      const id = window.setInterval(() => {
        const full = LINES[li % LINES.length];
        if (!deleting) {
          chi += 1;
          setText(full.slice(0, chi));
          if (chi >= full.length) {
            deleting = true;
            chi = full.length + 28;
          }
        } else {
          chi -= 1;
          if (chi <= full.length) setText(full.slice(0, Math.max(0, chi)));
          if (chi <= 0) {
            deleting = false;
            li += 1;
          }
        }
      }, 42);
      return () => window.clearInterval(id);
    },
    !reduced,
  );

  React.useEffect(() => {
    if (reduced) setText(LINES[0]);
  }, [reduced]);

  return (
    <div ref={ref} className={styles.typeDemo}>
      <div className={styles.typeLine}>
        <span>{text}</span>
        <span className={styles.typeCaret} />
      </div>
    </div>
  );
}

/* ── Always fresh ── */
const CHIPS = [
  "OCT → PUMPKIN SPICE TRIVIA",
  "DEC → GIFT-CARD SPIN WHEEL",
  "FEB → VALENTINE 2-FOR-1",
  "JUN → ICED SEASON SCRATCHER",
];
export function FreshDemo() {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [i, setI] = React.useState(0);
  const [visible, setVisible] = React.useState(true);

  useWhileVisible(
    ref,
    () => {
      const id = window.setInterval(() => {
        setVisible(false);
        window.setTimeout(() => {
          setI((prev) => (prev + 1) % CHIPS.length);
          setVisible(true);
        }, 180);
      }, 2600);
      return () => window.clearInterval(id);
    },
    !reduced,
  );

  return (
    <div ref={ref} className={styles.freshDemo}>
      <div className={styles.freshChip} style={{ opacity: visible ? 1 : 0 }}>
        {CHIPS[i]}
      </div>
      <div className={styles.freshNote}>
        rotated by qeep — zero work for you
      </div>
    </div>
  );
}
