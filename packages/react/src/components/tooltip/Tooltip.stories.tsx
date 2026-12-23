import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "../button/Button.js";
import { Stack } from "../stack/Stack.js";
import { CopyIcon, TrashIcon } from "../../stories/icons.js";
import { Tooltip } from "./Tooltip.js";

const meta: Meta<typeof Tooltip> = { title: "Components/Tooltip", component: Tooltip };
export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  name: "Hover or focus the buttons",
  render: () => (
    <Stack direction="row" gap={4} style={{ paddingBlockStart: 48 }}>
      <Tooltip content="Copy hex"><IconButton aria-label="Copy hex">{CopyIcon}</IconButton></Tooltip>
      <Tooltip content="Delete session" placement="bottom"><IconButton aria-label="Delete session" intent="danger" variant="outlined">{TrashIcon}</IconButton></Tooltip>
    </Stack>
  ),
};

export const Open: Story = {
  render: () => (
    <div style={{ paddingBlockStart: 48 }}>
      <Tooltip content="Copy hex" defaultOpen><IconButton aria-label="Copy hex">{CopyIcon}</IconButton></Tooltip>
    </div>
  ),
};
