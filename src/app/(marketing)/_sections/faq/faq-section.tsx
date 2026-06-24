import * as React from "react";

import { DisplayHeading } from "@/components/atoms/display-heading";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { Highlight } from "@/components/atoms/highlight";
import { Reveal } from "@/components/atoms/reveal";
import { Faq } from "@/components/molecules/faq";
import styles from "./faq-section.module.css";

const ITEMS = [
  {
    id: "app",
    question: "Do customers need to download an app?",
    answer:
      "No. Customers scan a QR code and land directly on your engagement page in their browser. No app store, no account, no friction.",
  },
  {
    id: "work",
    question: "How much technical work do I need to do?",
    answer:
      "None. Qeep builds, configures, and maintains everything. You receive a print-ready QR sign, hang it up, and that's it.",
  },
  {
    id: "pos",
    question: "How does queue position work without a POS?",
    answer:
      "Your staff updates the queue counter through a simple interface — 5 seconds per update, no POS required.",
  },
  {
    id: "contract",
    question: "Is there a long-term contract?",
    answer:
      "No contracts. Month-to-month, cancel anytime. We also offer 2 months free on annual plans.",
  },
  {
    id: "speed",
    question: "How fast can I get started?",
    answer:
      "Most businesses are live within 48 hours. One short onboarding call, a few emails, your brand assets — Qeep handles the rest.",
  },
];

/**
 * FAQ — the shared Faq accordion (single-open, accessible) under a section
 * head. A Server Component; the accordion itself is the client island.
 */
function FaqSection() {
  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <Eyebrow color="orange" className={styles.eyebrow}>
            // faq
          </Eyebrow>
          <DisplayHeading size="section">
            QUESTIONS WE
            <br />
            <Highlight variant="purple">ALWAYS</Highlight> GET.
          </DisplayHeading>
        </Reveal>
        <Faq items={ITEMS} />
      </div>
    </section>
  );
}

export { FaqSection };
