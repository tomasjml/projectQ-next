import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Highlight } from "./highlight";

const meta = {
  title: "Atoms/Highlight",
  component: Highlight,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Wraps exactly one word in a headline in a clipped color block — the focal anchor. Convention: orange = problem/urgency, purple = brand action, lime = payoff. Each headline gets one highlight only.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["orange", "purple", "lime"] },
  },
  args: { children: "STAY.", variant: "lime" },
} satisfies Meta<typeof Highlight>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lime: Story = {};
export const Orange: Story = { args: { variant: "orange", children: "WAIT." } };
export const Purple: Story = { args: { variant: "purple", children: "KEEP" } };

export const InHeadline: Story = {
  parameters: {
    docs: { description: { story: "Used inline with display type." } },
  },
  render: () => (
    <h2
      style={{
        fontFamily: "var(--font-space-grotesk), sans-serif",
        fontSize: 48,
        fontWeight: 700,
        letterSpacing: "-2px",
        lineHeight: 0.95,
        textTransform: "uppercase",
        maxWidth: 420,
      }}
    >
      Everything to make customers <Highlight variant="lime">stay.</Highlight>
    </h2>
  ),
};
