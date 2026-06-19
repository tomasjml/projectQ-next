import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Label } from "./label";
import { Input } from "../input";

const meta = {
  title: "Atoms/Label",
  component: Label,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Form label in bold grotesk. Pair with an input via `htmlFor`/`id` for an accessible field.",
      },
    },
  },
  args: { children: "Email address" },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithInput: Story = {
  parameters: {
    docs: { description: { story: "Label wired to an input with `htmlFor`." } },
  },
  render: () => (
    <div style={{ display: "grid", gap: 8, width: 280 }}>
      <Label htmlFor="email">Email address</Label>
      <Input id="email" type="email" placeholder="ex: owner@yourbiz.com" />
    </div>
  ),
};
