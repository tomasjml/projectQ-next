import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import { Eyebrow } from "@/components/atoms/eyebrow";
import styles from "./pricing-card.module.css";

export interface PricingFeature {
  text: string;
  /** Excluded features render dimmed with a dash. Defaults to included. */
  included?: boolean;
}

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tier: string;
  price: string;
  /** Suffix after the price, e.g. "/mo". */
  period?: string;
  /** Fine print under the price, e.g. "+ $149 setup · per location". */
  setup?: string;
  /** Plain strings (all included) or objects to mark some as excluded. */
  features?: Array<string | PricingFeature>;
  ctaLabel: string;
  /** Render the CTA as a link when set. */
  ctaHref?: string;
  /** Featured "pop" tier: inverts to a black card with a purple shadow. */
  featured?: boolean;
  /** Optional corner badge, e.g. "Popular". */
  badge?: string;
}

function normalize(feature: string | PricingFeature): PricingFeature {
  return typeof feature === "string"
    ? { text: feature, included: true }
    : feature;
}

/**
 * Pricing card — a clipped shell that lifts onto a hard offset shadow on hover.
 * Composes the Eyebrow, Badge and Button atoms. Features can be marked excluded
 * (dimmed dash). The featured tier inverts to a black card with a purple shadow.
 */
function PricingCard({
  tier,
  price,
  period,
  setup,
  features,
  ctaLabel,
  ctaHref,
  featured = false,
  badge,
  className,
  ...props
}: PricingCardProps) {
  return (
    <div
      className={cn(styles.holder, featured && styles.featured, className)}
      {...props}
    >
      <div className={styles.card}>
        {badge ? (
          <Badge
            variant={featured ? "accent" : "purple"}
            className={styles.badge}
          >
            {badge}
          </Badge>
        ) : null}
        <Eyebrow color={featured ? "lime" : "gray"}>{tier}</Eyebrow>
        <div className={styles.price}>
          {price}
          {period ? <span className={styles.period}>{period}</span> : null}
        </div>
        {setup ? <div className={styles.setup}>{setup}</div> : null}
        {features && features.length > 0 ? (
          <ul className={styles.features}>
            {features.map((raw) => {
              const feature = normalize(raw);
              const excluded = feature.included === false;
              return (
                <li
                  key={feature.text}
                  className={cn(styles.feature, excluded && styles.excluded)}
                >
                  <span className={styles.mark} aria-hidden="true">
                    {excluded ? "–" : "✓"}
                  </span>
                  {feature.text}
                </li>
              );
            })}
          </ul>
        ) : null}
        <Button
          asChild={Boolean(ctaHref)}
          variant={featured ? "accent" : "outline"}
          className={styles.cta}
        >
          {ctaHref ? <a href={ctaHref}>{ctaLabel}</a> : <span>{ctaLabel}</span>}
        </Button>
      </div>
    </div>
  );
}

export { PricingCard };
