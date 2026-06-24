import * as React from "react";

import { CountUp } from "@/components/atoms/count-up";
import { DisplayHeading } from "@/components/atoms/display-heading";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { Highlight } from "@/components/atoms/highlight";
import { Reveal } from "@/components/atoms/reveal";
import { StatCard } from "@/components/molecules/stat-card";
import styles from "./cost-section.module.css";
import { QueueLane } from "./queue-lane";

/**
 * "The Cost" — a dark stats poster quantifying walkaways, with count-up megas
 * and the live walkaway lane underneath. Server Component; only the count-ups
 * and the lane are client islands.
 */
function CostSection() {
  return (
    <section id="cost" className={styles.cost}>
      <Reveal className={styles.head}>
        <Eyebrow color="lime" className={styles.eyebrow}>
          // the math of the wait
        </Eyebrow>
        <DisplayHeading size="cost" tone="light">
          WALKING AWAY IS
          <br />
          <Highlight variant="orange">EXPENSIVE.</Highlight>
        </DisplayHeading>
      </Reveal>

      <Reveal className={styles.grid}>
        <StatCard
          index="/01"
          accent="orange"
          label="daily walkaways, per location"
        >
          <CountUp to={20} prefix="10–" />
          <em>×</em>
        </StatCard>
        <StatCard index="/02" accent="purple" label="avg annual revenue lost">
          $
          <em>
            <CountUp to={85} suffix="K" />
          </em>
        </StatCard>
        <StatCard index="/03" accent="lime" label="until qeep pays for itself">
          <em>1</em> WK
        </StatCard>
      </Reveal>

      <Reveal className={styles.quote}>
        Customers don&apos;t leave because they&apos;re impatient. They leave
        because <span>no one signals progress.</span>
        <span className={styles.caret} />
      </Reveal>

      <QueueLane />
    </section>
  );
}

export { CostSection };
