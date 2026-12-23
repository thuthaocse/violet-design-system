import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Text } from "../text/Text.js";
import { ArrowIcon, PlusIcon, UploadIcon } from "../../stories/icons.js";
import { Button } from "./Button.js";

const intents = ["primary", "info", "danger", "success", "secondary"] as const;
const variants = ["solid-gradient", "outlined", "plain"] as const;
const labels = { primary: "Publish", info: "Details", danger: "Delete", success: "Approve", secondary: "Cancel" };

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  args: { children: "Publish", intent: "primary", variant: "solid-gradient", size: "md", loading: false, isDisabled: false },
  argTypes: {
    intent: { control: "inline-radio", options: intents },
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {};

export const IntentsAndVariants: Story = {
  render: () => (
    <Stack gap={3}>
      {intents.map((intent) => (
        <Stack key={intent} direction="row" gap={3} wrap align="center">
          <Text size="sm" tone="muted" mono style={{ inlineSize: 96 }}>{intent}</Text>
          {variants.map((variant) => <Button key={variant} intent={intent} variant={variant}>{labels[intent]}</Button>)}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap={3} align="center" wrap>
      <Button size="sm" startIcon={PlusIcon}>New theme</Button>
      <Button size="md" startIcon={PlusIcon}>New theme</Button>
      <Button size="lg" startIcon={PlusIcon}>New theme</Button>
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack direction="row" gap={3} align="center" wrap>
      <Button>Publish</Button>
      <Button isDisabled>Publish</Button>
      <Button loading>Publishing…</Button>
      <Button intent="danger" loading>Deleting…</Button>
      <Button intent="secondary" isDisabled>Cancel</Button>
    </Stack>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap>
      <Button startIcon={UploadIcon}>Publish</Button>
      <Button intent="secondary" endIcon={ArrowIcon}>Next step</Button>
    </Stack>
  ),
};
