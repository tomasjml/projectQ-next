import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Ticket } from "./ticket";

const meta = {
  title: "Molecules/Ticket",
  component: Ticket,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The paper number ticket — warm stock, perforation notches, a tabular number with one vermilion accent digit, and a faux barcode. Decorative (aria-hidden). The system's signature queue artifact.",
      },
    },
  },
  argTypes: {
    accentIndex: { control: "number" },
    tilt: { control: "boolean" },
  },
  args: {
    label: "Now serving",
    number: "046",
    accentIndex: 1,
    caption: "Thank you for waiting",
  },
} satisfies Meta<typeof Ticket>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tilted: Story = {
  args: { tilt: true },
  parameters: {
    docs: { description: { story: "Pinned at a hand-placed tilt." } },
  },
};
export const NoCaption: Story = {
  args: { number: "07", accentIndex: undefined, caption: "" },
};
