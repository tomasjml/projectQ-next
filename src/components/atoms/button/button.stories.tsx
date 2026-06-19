import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "./button";

const meta = {
  title: "Atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Qeep button — one clipped skeleton with several fills. The default interaction is a color flip on hover (no motion). Add `tactile` for the hard-press variant that depresses into a 5px offset shadow. Variants map to brand roles: `default` (vermilion primary action), `secondary` (ink), `accent` (lime / playful), `outline` & `ghost` (tertiary), `destructive` (urgency), `link`.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "accent",
        "destructive",
        "outline",
        "ghost",
        "link",
      ],
      description: "Visual role of the button.",
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
      description: "Control size. `icon` is square.",
    },
    tactile: {
      control: "boolean",
      description:
        "Hard-press variant — rests on an offset shadow and depresses.",
    },
    disabled: { control: "boolean" },
  },
  args: { children: "Join waitlist ↗", variant: "default", size: "default" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Secondary: Story = {
  args: { variant: "secondary", children: "See how it works →" },
};
export const Accent: Story = {
  args: { variant: "accent", children: "🕹 Arcade ↗" },
};
export const Destructive: Story = {
  args: { variant: "destructive", children: "Delete account" },
};
export const Outline: Story = {
  args: { variant: "outline", children: "Pricing" },
};
export const Ghost: Story = { args: { variant: "ghost", children: "Pricing" } };
export const Link: Story = {
  args: { variant: "link", children: "Learn more" },
};

export const Small: Story = { args: { size: "sm" } };
export const Large: Story = {
  args: { size: "lg", children: "Reserve my spot ↗" },
};
export const Icon: Story = {
  args: { size: "icon", children: "↗", "aria-label": "Submit" },
};

export const Tactile: Story = {
  args: { tactile: true, children: "Press down ↓" },
  parameters: {
    docs: {
      description: {
        story: "Hover nudges it 2px toward the shadow; active slams it flat.",
      },
    },
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: {
    docs: { description: { story: "Every fill at a glance." } },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: 12,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button tactile>Tactile</Button>
    </div>
  ),
};
