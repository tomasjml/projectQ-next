import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Logo } from "./logo";

const meta = {
  title: "Atoms/Logo",
  component: Logo,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'The wordmark — a pixel-grotesk "qeep" with one vermilion accent square that doubles as a customer hopping through the queue (animated by the header). `currentColor` drives the glyph, so set `color` on the parent (ink on paper, paper on the dark footer).',
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Accessible name." },
  },
  args: { title: "qeep" },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ color: "var(--ink)", width: 120 }}>
      <Logo {...args} />
    </div>
  ),
};

export const OnDark: Story = {
  parameters: {
    docs: { description: { story: "Paper-colored on the dark footer." } },
  },
  render: (args) => (
    <div style={{ background: "var(--black)", padding: 24, width: 168 }}>
      <div style={{ color: "var(--paper)" }}>
        <Logo {...args} />
      </div>
    </div>
  ),
};
