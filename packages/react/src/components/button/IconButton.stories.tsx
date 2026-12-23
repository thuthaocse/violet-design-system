import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { CopyIcon, MoreIcon, PencilIcon, PlusIcon, TrashIcon } from "../../stories/icons.js";
import { IconButton } from "./Button.js";

const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
  args: { "aria-label": "Add theme", children: PlusIcon, intent: "primary", variant: "solid-gradient", size: "md", shape: "square" },
  argTypes: {
    intent: { control: "inline-radio", options: ["primary", "info", "danger", "success", "secondary"] },
    variant: { control: "inline-radio", options: ["solid-gradient", "outlined", "plain"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    shape: { control: "inline-radio", options: ["square", "round"] },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack direction="row" gap={3} align="center" wrap>
      <IconButton aria-label="Add theme" intent="primary">{PlusIcon}</IconButton>
      <IconButton aria-label="Edit name" intent="primary" variant="outlined">{PencilIcon}</IconButton>
      <IconButton aria-label="More actions" variant="plain">{MoreIcon}</IconButton>
      <IconButton aria-label="Copy hex">{CopyIcon}</IconButton>
      <IconButton aria-label="Delete session" intent="danger" variant="outlined">{TrashIcon}</IconButton>
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack direction="row" gap={3} align="center" wrap>
      <IconButton aria-label="Add theme" intent="primary" isDisabled>{PlusIcon}</IconButton>
      <IconButton aria-label="Uploading" intent="primary" loading>{PlusIcon}</IconButton>
      <IconButton aria-label="Add theme" intent="primary" shape="round" size="sm">{PlusIcon}</IconButton>
      <IconButton aria-label="Add theme" intent="primary" shape="round" size="lg">{PlusIcon}</IconButton>
    </Stack>
  ),
};
