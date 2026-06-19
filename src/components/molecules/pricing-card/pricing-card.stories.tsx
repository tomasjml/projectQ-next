import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PricingCard } from "./pricing-card";

const meta = {
  title: "Molecules/PricingCard",
  component: PricingCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Pricing card that lifts onto a hard offset shadow on hover (drop-shadow respects the clipped corner). Composes the Eyebrow, Badge and Button atoms. The featured tier inverts to a black card with a purple shadow.",
      },
    },
  },
  argTypes: { featured: { control: "boolean" } },
  args: {
    tier: "Starter",
    price: "$0",
    period: "/mo",
    ctaLabel: "Start free",
    features: ["Live queue", "1 location", "Email support"],
  },
} satisfies Meta<typeof PricingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Starter: Story = {};

export const Featured: Story = {
  args: {
    tier: "Growth",
    price: "$49",
    period: "/mo",
    ctaLabel: "Reserve my spot ↗",
    badge: "Popular",
    featured: true,
    features: [
      "Everything in Starter",
      "Unlimited locations",
      "Loyalty + upsell",
    ],
  },
};

export const Trio: Story = {
  parameters: {
    docs: { description: { story: "A typical three-tier pricing row." } },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: 16,
        flexWrap: "wrap",
        alignItems: "stretch",
      }}
    >
      <PricingCard
        tier="Starter"
        price="$0"
        period="/mo"
        ctaLabel="Start free"
        features={["Live queue", "1 location"]}
      />
      <PricingCard
        tier="Growth"
        price="$49"
        period="/mo"
        ctaLabel="Reserve ↗"
        badge="Popular"
        featured
        features={["Unlimited locations", "Loyalty + upsell"]}
      />
      <PricingCard
        tier="Scale"
        price="Custom"
        ctaLabel="Talk to us"
        features={["SSO", "Dedicated support"]}
      />
    </div>
  ),
};
