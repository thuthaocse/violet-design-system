import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { ThemeMatrix } from "../../stories/ThemeMatrix.js";
import { Button, IconButton } from "./Button.js";

const plus = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>;
const intents = ["primary", "info", "danger", "success", "secondary"] as const;
const variants = ["solid-gradient", "outlined", "plain"] as const;

const meta: Meta<typeof Button> = {
  title: "Actions/Button",
  component: Button,
  args: { children: "Publish", intent: "primary", variant: "solid-gradient", size: "md", loading: false },
  argTypes: { intent: { control: "inline-radio", options: intents }, variant: { control: "inline-radio", options: variants } },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const IntentsAndVariants: Story = {
  render: () => (
    <Stack gap={3}>
      {intents.map((intent) => (
        <Stack key={intent} direction="row" gap={3} wrap>
          {variants.map((variant) => (
            <Button key={variant} intent={intent} variant={variant}>
              {intent === "danger" ? "Delete" : intent === "secondary" ? "Cancel" : "Publish"}
            </Button>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap align="center">
      <Button>Publish</Button>
      <Button isDisabled>Publish</Button>
      <Button loading>Publishing…</Button>
      <Button intent="danger" loading>Deleting…</Button>
      <Button size="sm" startIcon={plus}>New theme</Button>
      <Button startIcon={plus}>New theme</Button>
      <Button size="lg" startIcon={plus}>New theme</Button>
      <IconButton aria-label="Add theme">{plus}</IconButton>
      <IconButton aria-label="Add theme" intent="primary" shape="round">{plus}</IconButton>
    </Stack>
  ),
};

export const Matrix: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack direction="row" gap={2} wrap>
        <Button size="sm">Publish</Button>
        <Button size="sm" variant="outlined">Preview</Button>
        <Button size="sm" intent="secondary">Cancel</Button>
        <Button size="sm" isDisabled>Publish</Button>
      </Stack>
    </ThemeMatrix>
  ),
};
