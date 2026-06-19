import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Pill } from "./pill";

const meta = {
  title: "Atoms/Pill",
  component: Pill,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Queue status pill — an ink mono label welded to a value cell. Set `highlight` to paint the value lime when it's the active / now-serving number.",
      },
    },
  },
  argTypes: { highlight: { control: "boolean" } },
  args: { label: "In line", value: "Nº 07" },
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InLine: Story = {};
export const NowServing: Story = {
  args: { label: "Now serving", value: "Nº 046", highlight: true },
};

export const Stack: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Pill label="In line" value="Nº 07" />
      <Pill label="Now serving" value="Nº 046" highlight />
    </div>
  ),
};
