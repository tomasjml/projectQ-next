/**
 * Page-local marketing sections for the home route. These are organism-level
 * compositions specific to this page (per the ADR in docs/decisions), so they
 * live beside the route rather than in the shared component library. Bespoke,
 * single-use art is colocated inside each section folder.
 */
export { HeroSection } from "./hero/hero";
export { CostSection } from "./cost/cost-section";
export { BuilderPanel } from "./panels/builder-panel";
export { QrPanel } from "./panels/qr-panel";
export { BrandSection } from "./brand/brand-section";
export { FeaturesSection } from "./features/features-section";
export { PosterWall } from "./poster-wall/poster-wall";
export { PricingSection } from "./pricing/pricing-section";
export { FaqSection } from "./faq/faq-section";
export { CtaSection } from "./cta/cta-section";
