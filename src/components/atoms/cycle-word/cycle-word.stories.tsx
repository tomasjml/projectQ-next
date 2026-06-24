import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CycleWord } from "./cycle-word";

const meta = {
  title: "Atoms/CycleWord",
  component: CycleWord,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Swaps a single inline word with a short cross-fade — the brand headline's \"INFINITE → COFFEE → BARBER …\" cycler. Controlled (synced to template tabs) via `index`, or self-cycling on `interval` when uncontrolled. Reserves min-width so the headline doesn't reflow.",
      },
    },
  },
  argTypes: {
    index: {
      control: "number",
      description: "Controlled index. Omit to auto-advance.",
    },
    interval: { control: "number" },
  },
  args: { words: ["COFFEE", "BARBER", "CLINIC", "SALON"], interval: 2.6 },
  decorators: [
    (Story) => (
      <span
        style={{
          fontSize: 40,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: -1,
        }}
      >
        <Story />
      </span>
    ),
  ],
} satisfies Meta<typeof CycleWord>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AutoCycling: Story = {};
export const ControlledFirst: Story = { args: { index: 0 } };
export const ControlledSecond: Story = { args: { index: 1 } };
