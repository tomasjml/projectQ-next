import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Tabs } from "./tabs";

const items = [
  { value: "coffee", label: "Coffee shop" },
  { value: "barber", label: "Barber" },
  { value: "clinic", label: "Clinic" },
  { value: "salon", label: "Salon" },
];

const meta = {
  title: "Molecules/Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'Hard-edged tablist with a real `role="tablist"` and roving arrow-key focus — the accessible version of the prototype\'s plain buttons. Presentational only; the owner renders the corresponding panel and tracks the active index.',
      },
    },
  },
  argTypes: {
    onValueChange: { action: "valueChange" },
  },
  args: { items, label: "Business type" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { value: 0 },
};

export const Controlled: Story = {
  parameters: {
    docs: {
      description: {
        story: "State owned by the parent — arrow keys, Home/End all work.",
      },
    },
  },
  render: function ControlledTabs(args) {
    const [value, setValue] = React.useState(0);
    return <Tabs {...args} value={value} onValueChange={setValue} />;
  },
};

export const ThirdActive: Story = { args: { value: 2 } };
