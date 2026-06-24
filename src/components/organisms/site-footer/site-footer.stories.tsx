import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SiteFooter } from "./site-footer";

const meta = {
  title: "Organisms/SiteFooter",
  component: SiteFooter,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Dark footer: the wordmark in paper, an optional accent link, and a mono copyright line. Pure presentation — a Server Component.",
      },
    },
  },
  args: { note: "© 2026 Qeep. All rights reserved." },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithLink: Story = {
  args: { link: { label: "🕹 Arcade ↗", href: "#arcade" } },
};
