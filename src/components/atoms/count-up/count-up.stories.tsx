import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CountUp } from "./count-up";

const meta = {
  title: "Atoms/CountUp",
  component: CountUp,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Counts from zero to `to` when scrolled into view, cubic-eased. Honors reduced motion (snaps to the final value). Tabular figures so the width doesn't jitter while ticking.",
      },
    },
  },
  argTypes: {
    to: { control: "number" },
    prefix: { control: "text" },
    suffix: { control: "text" },
    duration: { control: "number" },
  },
  args: { to: 2400, suffix: "+", duration: 900 },
  decorators: [
    (Story) => (
      <span style={{ fontSize: 48, fontWeight: 700 }}>
        <Story />
      </span>
    ),
  ],
} satisfies Meta<typeof CountUp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithPrefix: Story = { args: { to: 42, prefix: "-", suffix: "%" } };
export const Currency: Story = {
  args: { to: 49, prefix: "$", suffix: "/mo" },
};
