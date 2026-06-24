import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Marquee } from "./marquee";

const meta = {
  title: "Atoms/Marquee",
  component: Marquee,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Black announcement ticker — mono caps scrolling right→left, paused on hover. Pure CSS animation (a Server Component), with the track duplicated so the loop never shows a seam.",
      },
    },
  },
  argTypes: {
    speed: { control: "number", description: "Seconds for one full loop." },
    bullets: {
      control: "boolean",
      description: "Show the vermilion square before each item.",
    },
  },
  args: {
    items: [
      "Skip the wait",
      "Scan & queue",
      "No app needed",
      "Live position updates",
    ],
    speed: 20,
    bullets: true,
  },
} satisfies Meta<typeof Marquee>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoBullets: Story = { args: { bullets: false } };
export const Fast: Story = {
  args: { speed: 6 },
  parameters: {
    docs: { description: { story: "A short loop for a snappier ticker." } },
  },
};
