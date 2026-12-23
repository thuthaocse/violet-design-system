import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/Button.js";
import { Stack } from "../stack/Stack.js";
import { PaletteIcon, UploadIcon } from "../../stories/icons.js";
import { Icon } from "./Icon.js";

const meta: Meta<typeof Icon> = { title: "Components/Icon", component: Icon };
export default meta;
type Story = StoryObj<typeof Icon>;

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap={4} align="center" style={{ color: "var(--lds-primary-text)" }}>
      <Icon size="sm">{PaletteIcon}</Icon>
      <Icon size="md">{PaletteIcon}</Icon>
      <Icon size="lg">{PaletteIcon}</Icon>
    </Stack>
  ),
};

export const Meaningful: Story = {
  name: "With a label",
  render: () => <Icon label="Theme colors">{PaletteIcon}</Icon>,
};

export const InsideAButton: Story = {
  render: () => <Button startIcon={UploadIcon}>Publish</Button>,
};
