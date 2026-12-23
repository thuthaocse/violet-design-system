import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Badge } from "./Badge.js";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Running", intent: "info", variant: "subtle", dot: true },
  argTypes: {
    intent: { control: "inline-radio", options: ["primary", "info", "success", "warning", "danger", "secondary"] },
    variant: { control: "inline-radio", options: ["subtle", "solid"] },
  },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Status: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap align="center">
      <Badge>Beta</Badge>
      <Badge intent="info">Running</Badge>
      <Badge intent="success">Passed</Badge>
      <Badge intent="warning">Waiting for review</Badge>
      <Badge intent="danger">Failed</Badge>
      <Badge intent="secondary">Queued</Badge>
    </Stack>
  ),
};

export const Counts: Story = {
  render: () => (
    <Stack direction="row" gap={3} align="center">
      <Badge variant="solid" aria-label="12 unread">12</Badge>
      <Badge variant="solid" intent="danger">3 failed</Badge>
      <Badge intent="secondary" dot={false}>14 files</Badge>
    </Stack>
  ),
};
