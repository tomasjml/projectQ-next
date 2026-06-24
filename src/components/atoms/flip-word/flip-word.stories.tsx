import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FlipWord } from "./flip-word";

const meta = {
  title: "Atoms/FlipWord",
  component: FlipWord,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The hero's WAIT⇄STAY block: a clipped color word that flips on hover, focus, click/Enter/Space, and on a gentle idle loop. Operable as a real button — keyboard handlers back the role.",
      },
    },
  },
  argTypes: {
    interval: {
      control: "number",
      description: "Seconds between auto-flips when idle. 0 disables the loop.",
    },
  },
  args: { front: "WAIT", back: "STAY", interval: 5.4 },
  decorators: [
    (Story) => (
      <div
        style={{
          fontSize: 56,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: -2,
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FlipWord>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoIdleLoop: Story = {
  args: { interval: 0 },
  parameters: {
    docs: {
      description: {
        story: "Flips only on hover, focus, click, or Enter/Space.",
      },
    },
  },
};
