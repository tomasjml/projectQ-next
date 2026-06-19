import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card";
import { Button } from "../button";

const meta = {
  title: "Atoms/Card",
  component: Card,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Flat surface with an ink stroke and clipped corner. Compose with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`. Pass `interactive` for a hover lift.",
      },
    },
  },
  argTypes: { interactive: { control: "boolean" } },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Live Queue</CardTitle>
        <CardDescription>// real-time waitlist</CardDescription>
      </CardHeader>
      <CardContent>
        Customers scan a code, take their place in line, and stay engaged while
        they wait.
      </CardContent>
      <CardFooter>
        <Button>Enable</Button>
        <Button variant="ghost">Learn more</Button>
      </CardFooter>
    </Card>
  ),
};

export const Interactive: Story = {
  args: { interactive: true },
  render: Default.render,
  parameters: {
    docs: { description: { story: "Hover to lift the card." } },
  },
};
