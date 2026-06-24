import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ScrollProgress } from "./scroll-progress";

const meta = {
  title: "Atoms/ScrollProgress",
  component: ScrollProgress,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Fixed vermilion bar across the top that fills with page scroll progress. Width is driven imperatively via a ref inside a single rAF-throttled scroll handler so it never re-renders on scroll. Scroll the canvas below to see it fill.",
      },
    },
  },
} satisfies Meta<typeof ScrollProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div>
      <ScrollProgress />
      <div
        style={{
          height: 1600,
          padding: 24,
          fontFamily: "var(--font-dm-mono), monospace",
          fontSize: 13,
          color: "var(--gray)",
        }}
      >
        Scroll this canvas — the bar at the very top fills with progress.
      </div>
    </div>
  ),
};
