import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SiteHeader } from "./site-header";

const links = [
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Arcade", href: "#arcade", arcade: true },
];

const meta = {
  title: "Organisms/SiteHeader",
  component: SiteHeader,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          'Fixed floating nav: wordmark, anchor links, the meta "in line" ticket that counts you down to "you\'re up" as you scroll, a waitlist CTA, and a burger for the mobile menu. The logo\'s accent square hops through the queue on a loop (paused under reduced motion).',
      },
    },
  },
  args: { links, ctaHref: "#cta", ctaLabel: "Join waitlist ↗" },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ height: 220 }}>
      <SiteHeader {...args} />
    </div>
  ),
};

export const CustomCta: Story = {
  args: { ctaLabel: "Reserve my spot ↗" },
  render: Default.render,
};
