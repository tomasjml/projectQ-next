"use client";

import * as React from "react";

import { DisplayHeading } from "@/components/atoms/display-heading";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { Highlight } from "@/components/atoms/highlight";
import { EmailCapture } from "@/components/molecules/email-capture";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./cta-section.module.css";

const CONFETTI_COLORS = ["#CDFF2E", "#FF4D1C", "#3D8BFF", "#F2F0EA", "#0A0A0A"];

/**
 * The closing CTA poster — the meta payoff ("you're up"), the waitlist capture
 * (full-width, ghost field on purple), and a square-confetti burst on submit.
 * A client island for the confetti + success state.
 */
function CtaSection() {
  const reduced = usePrefersReducedMotion();

  function burst() {
    if (reduced) return;
    const x = window.innerWidth / 2;
    const y = window.innerHeight * 0.7;
    for (let i = 0; i < 28; i++) {
      const c = document.createElement("div");
      c.className = "cta-confetti";
      c.style.left = `${x}px`;
      c.style.top = `${y}px`;
      c.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      const ang = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 180;
      c.style.setProperty("--cx", `${Math.cos(ang) * dist}px`);
      c.style.setProperty("--cy", `${Math.sin(ang) * dist + 140}px`);
      c.style.setProperty("--cr", `${Math.random() * 540 - 270}deg`);
      document.body.appendChild(c);
      window.setTimeout(() => c.remove(), 1200);
    }
  }

  return (
    <section id="cta" className={styles.cta}>
      <div className={`${styles.sq} ${styles.cs1}`} aria-hidden="true" />
      <div className={`${styles.sq} ${styles.cs2}`} aria-hidden="true" />
      <div className={`${styles.sq} ${styles.cs3}`} aria-hidden="true" />
      <div className={`${styles.sq} ${styles.cs4}`} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.nowServing}>
          <span className={styles.nsL}>Now serving</span>
          <span className={styles.nsR}>Nº 07 — that&apos;s you ↗</span>
        </div>

        <DisplayHeading
          as="h2"
          size="cta"
          tone="light"
          className={styles.heading}
        >
          YOU&apos;RE UP.
          <br />
          TIME TO <Highlight variant="orange">STAY.</Highlight>
        </DisplayHeading>

        <p className={styles.lead}>
          You just experienced it — a wait that pulls you forward instead of
          pushing you away. Give your customers the same. First businesses get
          founder pricing and a dedicated setup call.
        </p>

        <div className={styles.form}>
          <EmailCapture
            layout="stacked"
            tone="ghost"
            name="email"
            placeholder="your@email.com"
            inputLabel="Your email"
            submitLabel="Reserve my spot"
            buttonLabel="Reserve my spot ↗"
            onSubmitEmail={burst}
            successMessage="→ you're in. expect a message within 48 hours."
          />
        </div>

        <div className={styles.trust}>
          <div className={styles.trustItem}>✓ no credit card</div>
          <div className={styles.trustItem}>✓ we handle setup</div>
          <div className={styles.trustItem}>✓ cancel anytime</div>
        </div>
      </div>
    </section>
  );
}

export { CtaSection };
