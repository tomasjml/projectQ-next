import * as React from "react";

import { DisplayHeading } from "@/components/atoms/display-heading";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { Highlight } from "@/components/atoms/highlight";
import { Reveal } from "@/components/atoms/reveal";
import { PricingCard } from "@/components/molecules/pricing-card";
import styles from "./pricing-section.module.css";

const TIERS = [
  {
    tier: "Starter",
    price: "$59",
    period: "/mo",
    setup: "+ $149 setup · per location",
    features: [
      "Branded welcome screen",
      "Live queue position",
      "Countdown timer",
      "Daily quote & fun facts",
      "1 content feature",
      "Printed QR sign",
      { text: "Games", included: false },
    ],
  },
  {
    tier: "Growth",
    price: "$99",
    period: "/mo",
    setup: "+ $199 setup · per location",
    featured: true,
    badge: "Most popular",
    features: [
      "Everything in Starter",
      "2 games (trivia + spin)",
      "First-time visitor discount",
      "3 content features",
      "Tip / note for staff",
      "Menu & daily special",
      "Monthly content refresh",
    ],
  },
  {
    tier: "Pro",
    price: "$179",
    period: "/mo",
    setup: "+ $299 setup · per location",
    features: [
      "Everything in Growth",
      "Full game suite (5 games)",
      "Loyalty points & stamps",
      "Upsell & add-on prompts",
      "TV display mode",
      "Custom domain (wait.yourbiz.com)",
      "Engagement analytics",
    ],
  },
] as const;

/**
 * Pricing — three plans on the off-white band, the middle one featured. A
 * Server Component composing the PricingCard molecule.
 */
function PricingSection() {
  return (
    <section id="pricing" className={`${styles.pricing} grid-bg`}>
      <Reveal className={styles.head}>
        <Eyebrow color="orange" className={styles.eyebrow}>
          // pricing
        </Eyebrow>
        <DisplayHeading size="section">
          SIMPLE PLANS.
          <br />
          NO <Highlight variant="orange">SURPRISES.</Highlight>
        </DisplayHeading>
      </Reveal>

      <div className={styles.grid}>
        {TIERS.map((tier) => (
          <PricingCard
            key={tier.tier}
            tier={tier.tier}
            price={tier.price}
            period={tier.period}
            setup={tier.setup}
            features={[...tier.features]}
            featured={"featured" in tier ? tier.featured : false}
            badge={"badge" in tier ? tier.badge : undefined}
            ctaLabel="Join waitlist"
            ctaHref="#cta"
          />
        ))}
      </div>
    </section>
  );
}

export { PricingSection };
