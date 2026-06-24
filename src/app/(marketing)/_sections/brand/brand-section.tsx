"use client";

import * as React from "react";

import { CycleWord } from "@/components/atoms/cycle-word";
import { DisplayHeading } from "@/components/atoms/display-heading";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { Highlight } from "@/components/atoms/highlight";
import { Reveal } from "@/components/atoms/reveal";
import { Tabs } from "@/components/molecules/tabs";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./brand-section.module.css";

interface Theme {
  cls: string;
  word: string;
  time: string;
  name: string;
  sub: string;
  qlabel: string;
  q: number;
  wait: string;
  feats: string[];
  menu: Array<[string, string]>;
}

const THEMES: Theme[] = [
  {
    cls: styles.coffee,
    word: "COFFEE",
    time: "9:14 AM",
    name: "Provisions Coffee ☕",
    sub: "Welcome — you're almost up",
    qlabel: "Your position",
    q: 4,
    wait: "~8 min wait",
    feats: ["☕ Guess the roast — win a shot", "🎵 Vote on the café playlist"],
    menu: [
      ["Flat white", "$4.50"],
      ["Almond croissant", "$3.75"],
    ],
  },
  {
    cls: styles.barber,
    word: "BARBER",
    time: "2:32 PM",
    name: "Fresh Cutz ✂️",
    sub: "Your chair is coming up",
    qlabel: "Queue position",
    q: 2,
    wait: "~15 min wait",
    feats: ["🎮 Trivia — win an upgrade", "💈 Rate your last cut"],
    menu: [
      ["Skin fade", "$28"],
      ["Beard trim", "$14"],
    ],
  },
  {
    cls: styles.resto,
    word: "DINER",
    time: "12:18 PM",
    name: "Fuego Kitchen 🌶",
    sub: "Table being prepped",
    qlabel: "Ahead of you",
    q: 6,
    wait: "~20 min wait",
    feats: ["🌀 Spin for a free appetizer", "🌶 Today: 2-for-1 tacos"],
    menu: [
      ["Carnitas bowl", "$12"],
      ["Horchata", "$4"],
    ],
  },
  {
    cls: styles.spa,
    word: "SPA",
    time: "11:05 AM",
    name: "Serenity 🌿",
    sub: "Your practitioner is ready soon",
    qlabel: "Estimated wait",
    q: 12,
    wait: "minutes left",
    feats: ["🧘 Guided breathing exercise", "🌿 Add hot stones +$15"],
    menu: [
      ["Deep tissue 60′", "$95"],
      ["Facial refresh", "$70"],
    ],
  },
];

const TAB_VALUES = ["coffee", "barber", "resto", "spa"] as const;

type EditTarget = "queue" | "feat" | "menu" | null;

/**
 * Brand showcase — one phone, every identity. The template tabs, headline
 * cycle word, and themed phone stay in sync; the phone flips on switch and
 * auto-cycles while on screen, with periodic "editable component" flashes to
 * show what Qeep maintains for you. A client island (interactive + timers).
 */
function BrandSection() {
  const reduced = usePrefersReducedMotion();
  const [cur, setCur] = React.useState(0);
  const [started, setStarted] = React.useState(false);
  const [featIdx, setFeatIdx] = React.useState(0);
  const [qNum, setQNum] = React.useState(THEMES[0].q);
  const [edit, setEdit] = React.useState<EditTarget>(null);
  const [flip, setFlip] = React.useState<{
    transform: string;
    transition: string;
  }>({ transform: "rotateY(0deg)", transition: "none" });
  const spinning = React.useRef(false);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const inView = React.useRef(false);

  const theme = THEMES[cur];

  const applyTheme = React.useCallback((i: number) => {
    setCur(i);
    setFeatIdx(0);
    setQNum(THEMES[i].q);
  }, []);

  const spinTo = React.useCallback(
    (i: number) => {
      if (i === cur || spinning.current) return;
      setStarted(true);
      if (reduced) {
        applyTheme(i);
        return;
      }
      spinning.current = true;
      setFlip({
        transform: "rotateY(90deg)",
        transition: "transform .38s cubic-bezier(.5,0,.85,.4)",
      });
      window.setTimeout(() => {
        applyTheme(i);
        setFlip({ transform: "rotateY(-90deg)", transition: "none" });
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setFlip({
              transform: "rotateY(0deg)",
              transition: "transform .5s cubic-bezier(.2,.9,.3,1.08)",
            });
            window.setTimeout(() => {
              spinning.current = false;
            }, 520);
          }),
        );
      }, 390);
    },
    [cur, reduced, applyTheme],
  );

  // Auto-cycle while on screen.
  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            window.clearInterval(timer);
            timer = window.setInterval(
              () => spinTo((cur + 1) % THEMES.length),
              4200,
            );
          } else {
            window.clearInterval(timer);
          }
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(stage);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [reduced, spinTo, cur]);

  // Editable-component flashes.
  React.useEffect(() => {
    if (reduced) return;
    const targets: EditTarget[] = ["queue", "feat", "menu"];
    let ti = 0;
    const id = window.setInterval(() => {
      if (spinning.current) return;
      const target = targets[ti % targets.length];
      ti += 1;
      setEdit(target);
      if (target === "feat") {
        window.setTimeout(() => setFeatIdx((f) => 1 - f), 300);
      } else if (target === "queue") {
        window.setTimeout(() => setQNum((n) => Math.max(1, n - 1)), 300);
      }
      window.setTimeout(() => setEdit(null), 1100);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <section id="brand" className={styles.brand}>
      <div className={styles.gridBg} aria-hidden="true" />

      <Reveal className={styles.head}>
        <Eyebrow color="lime" className={styles.eyebrow}>
          // your brand · your customers
        </Eyebrow>
        <DisplayHeading size="brand" tone="light">
          ONE PLATFORM.
          <br />
          <Highlight variant="lime">
            <CycleWord
              words={["INFINITE", "COFFEE", "BARBER", "DINER", "SPA"]}
              index={started ? cur + 1 : 0}
            />
          </Highlight>{" "}
          IDENTITIES.
        </DisplayHeading>
        <p className={styles.statement}>
          Qeep is the engine under the hood.{" "}
          <strong>What your customers see is entirely yours.</strong> A coffee
          shop feels nothing like a barbershop — that&apos;s the point.
        </p>
      </Reveal>

      <Reveal variant="scale" className={styles.stage}>
        <div
          ref={stageRef}
          className={styles.phoneWrap}
          role="tabpanel"
          id={`tabpanel-${TAB_VALUES[cur]}`}
          aria-labelledby={`tab-${TAB_VALUES[cur]}`}
        >
          <div className={cn(styles.orbit, styles.orbitL, styles.ot1)}>
            component: swappable
          </div>
          <div className={cn(styles.orbit, styles.orbitR, styles.ot2)}>
            colors: your brand
          </div>
          <div className={cn(styles.orbit, styles.orbitL, styles.ot3)}>
            content: we update it
          </div>

          <div
            className={cn(styles.phone, theme.cls)}
            style={{ transform: flip.transform, transition: flip.transition }}
            aria-hidden="true"
          >
            <div className={styles.device}>
              <div className={styles.screen}>
                <div className={styles.status}>
                  <div className={styles.dot} />
                  <div className={styles.time}>{theme.time}</div>
                </div>
                <div className={styles.welcome}>{theme.name}</div>
                <div className={styles.sub}>{theme.sub}</div>
                <div
                  className={cn(
                    styles.queueBox,
                    edit === "queue" && styles.editing,
                  )}
                >
                  <div className={styles.qLabel}>{theme.qlabel}</div>
                  <div className={styles.qNum}>{qNum}</div>
                  <div className={styles.qWait}>{theme.wait}</div>
                </div>
                <div
                  className={cn(
                    styles.feature,
                    edit === "feat" && styles.editing,
                  )}
                >
                  {theme.feats[featIdx]}
                </div>
                <div
                  className={cn(styles.menu, edit === "menu" && styles.editing)}
                >
                  {theme.menu.map(([item, price]) => (
                    <div key={item} className={styles.mi}>
                      <span>{item}</span>
                      <span>{price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs
          label="Template industries"
          items={[
            { value: TAB_VALUES[0], label: "Coffee" },
            { value: TAB_VALUES[1], label: "Barbershop" },
            { value: TAB_VALUES[2], label: "Restaurant" },
            { value: TAB_VALUES[3], label: "Med Spa" },
          ]}
          value={cur}
          onValueChange={spinTo}
        />
      </Reveal>
    </section>
  );
}

export { BrandSection };
