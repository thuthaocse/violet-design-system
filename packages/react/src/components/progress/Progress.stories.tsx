import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Progress } from "./Progress.js";

const meta: Meta<typeof Progress> = {
  title: "Components/Progress",
  component: Progress,
  args: { label: "Uploading theme.css", value: 64, description: "1.2 MB of 1.9 MB", intent: "primary" },
  decorators: [(Story) => <div style={{ maxInlineSize: 420 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap={6}>
      <Progress label="Checks" value={12} maxValue={12} intent="success" valueLabel="12 of 12" description="All checks passed" />
      <Progress label="Storybook build" value={40} intent="danger" description="Stopped: 2 stories failed to render" />
      <Progress label="Packing tarballs" isIndeterminate />
    </Stack>
  ),
};
