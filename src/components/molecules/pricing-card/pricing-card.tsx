import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import { Eyebrow } from "@/components/atoms/eyebrow";
import styles from "./pricing-card.module.css";

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tier: string;
  price: string;
  /** Suffix after the price, e.g. "/mo". */
  period?: string;
  features?: string[];
  ctaLabel: string;
  /** Render the CTA as a link when set. */
  ctaHref?: string;
  /** Featured "pop" tier: inverts to a black card with a purple shadow. */
  featured?: boolean;
  /** Optional corner badge, e.g. "Popular". */
  badge?: string;
}

/**
 * Pricing card — a clipped shell that lifts onto a hard offset shadow on hover.
 * Composes the Eyebrow, Badge and Button atoms. The featured tier inverts to a
 * black card and casts a purple shadow.
 */
function PricingCard({
  tier,
  price,
  period,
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
        {features && features.length > 0 ? (
          <ul className={styles.features}>
            {features.map((feature) => (
              <li key={feature} className={styles.feature}>
                {feature}
              </li>
            ))}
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
