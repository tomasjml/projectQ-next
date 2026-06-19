import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Tear } from "./tear";

const meta = {
  title: "Atoms/Tear",
  component: Tear,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Perforated ticket-tear divider — a row of half-circle punches reading as a rip line between sections. Decorative (aria-hidden). Comes in dark and paper tones to bridge alternating bands.",
      },
    },
  },
  argTypes: { tone: { control: "inline-radio", options: ["dark", "paper"] } },
} satisfies Meta<typeof Tear>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: Story = { args: { tone: "dark" } };
export const Paper: Story = { args: { tone: "paper" } };

export const BetweenBands: Story = {
  parameters: {
    docs: {
      description: { story: "Bridging a paper band into an ink poster." },
    },
  },
  render: () => (
    <div>
      <div style={{ background: "var(--paper)", padding: 32 }}>Paper band</div>
      <Tear tone="dark" />
      <div
        style={{
          background: "var(--black)",
          color: "var(--paper)",
          padding: 32,
        }}
      >
        Ink poster
      </div>
    </div>
  ),
};
