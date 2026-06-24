import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { StatCard } from "./stat-card";

const meta = {
  title: "Molecules/StatCard",
  component: StatCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'A mega statistic cell for the dark "Cost" poster: oversized figure, mono index, caption, and a lime wipe that flips the cell on hover. Borders are owned by the surrounding grid, so the cell itself carries none here.',
      },
    },
  },
  argTypes: {
    accent: {
      control: "inline-radio",
      options: ["orange", "purple", "lime"],
    },
    index: { control: "text" },
  },
  args: { index: "/01", label: "Avg. wait reduced", accent: "orange" },
  decorators: [
    (Story) => (
      <div style={{ background: "var(--black)", padding: 24, width: 240 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "-42%" },
};
export const Purple: Story = {
  args: { accent: "purple", label: "Repeat visits", children: "3.1×" },
};
export const Lime: Story = {
  args: { accent: "lime", label: "Setup time", children: "0 min" },
};

export const Row: Story = {
  parameters: {
    docs: { description: { story: "Three cells sharing a poster grid." } },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          background: "var(--black)",
          padding: 24,
          display: "flex",
          gap: 1,
        }}
      >
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <StatCard index="/01" label="Avg. wait reduced" accent="orange">
        -42%
      </StatCard>
      <StatCard index="/02" label="Repeat visits" accent="purple">
        3.1×
      </StatCard>
      <StatCard index="/03" label="Setup time" accent="lime">
        0 min
      </StatCard>
    </>
  ),
};
