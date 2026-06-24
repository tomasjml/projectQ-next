import * as React from "react";

import { Eyebrow } from "@/components/atoms/eyebrow";
import { FlipWord } from "@/components/atoms/flip-word";
import { Ticket } from "@/components/molecules/ticket";
import { EmailCapture } from "@/components/molecules/email-capture";
import { cn } from "@/lib/utils";
import styles from "./hero.module.css";
import { ArcadeMachine } from "./arcade-machine";
import { HeroDepthParallax } from "./hero-depth-parallax";

/**
 * Hero — the line-masked headline with the WAIT⇄STAY flip word, the waitlist
 * capture, two floating paper tickets, scattered decor, and the self-playing
 * arcade cabinet. A Server Component; only the flip word, email capture, and
 * cabinet are client islands.
 */
function HeroSection() {
  return (
    <section id="top" className={cn(styles.hero, "grid-bg")}>
      {/* Client island: wires cursor-depth parallax to every [data-depth] element in this section */}
      <HeroDepthParallax />

      <div className={styles.decor} aria-hidden="true">
        {/* data-depth values match the reference design (FinalQeepLandingandStyle.html) */}
        <div className={cn(styles.ghost, styles.gb1)} data-depth="6" />
        <div className={cn(styles.ghost, styles.gb2)} data-depth="6" />
        <div className={cn(styles.sq, styles.sq1)} data-depth="11" />
        <div className={cn(styles.sq, styles.sq2)} data-depth="9" />
        <div className={cn(styles.sq, styles.sq3)} data-depth="13" />
        <div className={cn(styles.sq, styles.sq4)} data-depth="8" />
        <div className={cn(styles.sq, styles.sq5)} data-depth="12" />
        <div className={cn(styles.nameTag, styles.nt1)} data-depth="17">
          coffee@qeep
        </div>
        <div className={cn(styles.nameTag, styles.nt2)} data-depth="15">
          restaurant@qeep
        </div>
      </div>

      <Ticket
        className={styles.ticketA}
        label="Now serving"
        number="046"
        accentIndex={1}
        caption="Thank you for waiting"
        tilt
        data-depth="26"
      />
      <Ticket
        className={styles.ticketB}
        label="Your number"
        number="047"
        accentIndex={0}
        caption="You're almost up"
        tilt
        data-depth="22"
      />

      <div className={styles.content}>
        <div>
          <Eyebrow color="gray" className={styles.eyebrow}>
            ↓ Scan. Engage. Stay. ↓
          </Eyebrow>
          <h1 className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineIn}>STOP LOSING</span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineIn}>CUSTOMERS TO</span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineIn}>
                THE <FlipWord front="WAIT." back="STAY." />
              </span>
            </span>
          </h1>

          <div className={styles.row}>
            <EmailCapture
              name="email"
              inputLabel="Your work email"
              submitLabel="Join the waitlist"
              placeholder="ex: owner@yourbiz.com"
              note="↓ free to join · no credit card · we handle setup"
              successMessage="→ you're on the list. we'll be in touch soon."
            />
          </div>
        </div>

        <ArcadeMachine />
      </div>
    </section>
  );
}

export { HeroSection };
