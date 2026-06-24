import * as React from "react";

import { DisplayHeading } from "@/components/atoms/display-heading";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { Highlight } from "@/components/atoms/highlight";
import { Reveal } from "@/components/atoms/reveal";
import { FeatureCard } from "@/components/molecules/feature-card";
import styles from "./features-section.module.css";
import {
  ChatDemo,
  FreshDemo,
  LiveQueueDemo,
  StampsDemo,
  TypeDemo,
  WheelDemo,
} from "./feature-demos";

/**
 * Features bento rail. A Server Component composing FeatureCard molecules; each
 * card's live demo is its own small client island, so the section stays static
 * and only the leaves hydrate.
 */
function FeaturesSection() {
  return (
    <section id="features" className={`${styles.features} grid-bg`}>
      <Reveal className={styles.head}>
        <Eyebrow color="orange" className={styles.eyebrow}>
          // what&apos;s inside
        </Eyebrow>
        <DisplayHeading size="section">
          EVERYTHING TO MAKE
          <br />
          CUSTOMERS <Highlight variant="purple">STAY.</Highlight>
        </DisplayHeading>
      </Reveal>

      <div className={styles.rail}>
        <FeatureCard
          tone="lime"
          span={2}
          index="A1"
          title="Live Queue"
          tag="// retention"
          description="Real-time position. Uncertainty gone — so is the urge to leave."
        >
          <LiveQueueDemo />
        </FeatureCard>

        <FeatureCard
          tone="blue"
          span={2}
          index="B2"
          title="Games That Hook"
          tag="// engagement"
          description="Trivia, spin-the-wheel, scratch cards. Waiting becomes the fun part."
        >
          <WheelDemo />
        </FeatureCard>

        <FeatureCard
          tone="purple"
          span={2}
          index="C3"
          title="Rewards & Loyalty"
          tag="// loyalty"
          description="Points, stamps, surprise drops. Patience becomes a reason to return."
        >
          <StampsDemo />
        </FeatureCard>

        <FeatureCard
          tone="orange"
          span={3}
          index="D4"
          title="Menu & Upsell"
          tag="// revenue"
          description="Smart add-on prompts land before the counter does. Average ticket goes up while they wait."
        >
          <ChatDemo />
        </FeatureCard>

        <FeatureCard
          tone="dark"
          span={3}
          index="E5"
          title="Your Story"
          tag="// brand"
          description="Founder story, staff spotlights, the why behind the counter. Connection before the first word."
        >
          <TypeDemo />
        </FeatureCard>

        <FeatureCard
          tone="off"
          span={6}
          index="F6"
          row
          title="Always Fresh"
          tag="// managed"
          description="Seasonal games, new prompts, refreshed content — all managed by Qeep, forever."
        >
          <FreshDemo />
        </FeatureCard>
      </div>
    </section>
  );
}

export { FeaturesSection };
