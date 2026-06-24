import type { Metadata } from "next";

import { Marquee } from "@/components/atoms/marquee";
import { ScrollProgress } from "@/components/atoms/scroll-progress";
import { Tear } from "@/components/atoms/tear";
import { SiteFooter } from "@/components/organisms/site-footer";
import { SiteHeader } from "@/components/organisms/site-header";
import {
  BrandSection,
  BuilderPanel,
  CostSection,
  CtaSection,
  FaqSection,
  FeaturesSection,
  HeroSection,
  PosterWall,
  PricingSection,
  QrPanel,
} from "./_sections";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Qeep — Keep Every Customer",
  description:
    "Turn the wait into the reason customers stay. Qeep builds you a branded, no-download web app with live queue status, games, menu, and rewards — live in 48 hours.",
};

const NAV_LINKS = [
  { label: "How", href: "#how" },
  { label: "Templates", href: "#brand" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const ANNOUNCEMENTS = [
  "Early access is live",
  "We set it all up",
  "Live in 48 hours",
  "Zero app downloads",
  "Scan · Engage · Stay",
];

export default function MarketingHomePage() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader links={NAV_LINKS} ctaHref="#cta" />

      <main className={styles.main}>
        <HeroSection />

        <Marquee items={ANNOUNCEMENTS} />

        <CostSection />

        <BuilderPanel />
        <Tear tone="paper" />
        <QrPanel />
        <Tear tone="dark" />

        <BrandSection />
        <Tear tone="dark" />

        <FeaturesSection />
        <PosterWall />

        <PricingSection />
        <FaqSection />
        <CtaSection />
      </main>

      <SiteFooter
        note="© 2026 Qeep — Keep every customer."
        link={{ label: "Keep every customer ↗", href: "#cta" }}
      />
    </>
  );
}
