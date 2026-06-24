import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FeatureCard } from "./feature-card";

const meta = {
  title: "Molecules/FeatureCard",
  component: FeatureCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A bento tile on the features rail. Distinct anatomy from `Card` (color fill, watermark index, demo slot, grid span) — so it's its own molecule. Lifts on hover; the watermark drifts up with it.",
      },
    },
  },
  argTypes: {
    tone: {
      control: "select",
      options: ["lime", "blue", "purple", "orange", "dark", "off"],
    },
    span: {
      control: "inline-radio",
      options: [1, 2, 3, 6],
    },
    row: { control: "boolean" },
  },
  args: {
    title: "Live queue",
    tag: "// retention",
    description:
      "Customers scan a code, take their place in line, and stay engaged while they wait.",
    index: "A1",
    tone: "off",
    span: 1,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Lime: Story = { args: { tone: "lime" } };
export const Dark: Story = { args: { tone: "dark", index: "A2" } };

export const Wide: Story = {
  args: {
    row: true,
    span: 3,
    title: "Live position updates",
    tag: "// engagement",
    tone: "purple",
    description:
      "No app needed — customers track their place in line straight from the browser.",
  },
  decorators: [
    (Story) => (
      <div style={{ width: 560 }}>
        <Story />
      </div>
    ),
  ],
};

export const Rail: Story = {
  parameters: {
    docs: { description: { story: "Three cards on the 6-col bento rail." } },
  },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", gap: 1, width: 720 }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <FeatureCard title="Live queue" tag="// retention" tone="off" index="A1">
        Customers scan a code and take their place in line.
      </FeatureCard>
      <FeatureCard title="Loyalty" tag="// repeat" tone="lime" index="A2">
        Stamp cards built into the same flow.
      </FeatureCard>
      <FeatureCard title="Upsell" tag="// revenue" tone="orange" index="A3">
        Surface offers while customers wait.
      </FeatureCard>
    </>
  ),
};
