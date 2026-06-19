import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Badge } from "./badge";

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Clipped mono tag that reads like a printed ticket label. Variants cover ink, the four brand accents, and outlined treatments.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "destructive",
        "outline",
        "accent",
        "purple",
        "blue",
      ],
    },
  },
  args: { children: "Now serving", variant: "default" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Secondary: Story = { args: { variant: "secondary" } };
export const Destructive: Story = {
  args: { variant: "destructive", children: "Sold out" },
};
export const Outline: Story = { args: { variant: "outline" } };
export const Accent: Story = { args: { variant: "accent", children: "Live" } };
export const Purple: Story = { args: { variant: "purple", children: "Beta" } };
export const Blue: Story = { args: { variant: "blue", children: "New" } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Badge>Now serving</Badge>
      <Badge variant="secondary">Queue</Badge>
      <Badge variant="accent">Live</Badge>
      <Badge variant="purple">Beta</Badge>
      <Badge variant="blue">New</Badge>
      <Badge variant="destructive">Sold out</Badge>
      <Badge variant="outline">Draft</Badge>
    </div>
  ),
};
