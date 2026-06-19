import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Toggle } from "./toggle";

const meta = {
  title: "Atoms/Toggle",
  component: Toggle,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'Hard-edged switch with `role="switch"`. The ink knob slides into a purple track when on. Works controlled (`checked` + `onCheckedChange`) or uncontrolled (`defaultChecked`).',
      },
    },
  },
  argTypes: {
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
    onCheckedChange: { action: "checkedChange" },
  },
  args: { children: "Queue" },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = { args: { defaultChecked: false } };
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
};

export const Controlled: Story = {
  parameters: {
    docs: { description: { story: "State owned by the parent." } },
  },
  render: function ControlledToggle() {
    const [on, setOn] = React.useState(true);
    return (
      <Toggle checked={on} onCheckedChange={setOn}>
        {on ? "On" : "Off"}
      </Toggle>
    );
  },
};

export const Group: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <Toggle defaultChecked>Queue</Toggle>
      <Toggle>Loyalty</Toggle>
      <Toggle>Upsell</Toggle>
    </div>
  ),
};
