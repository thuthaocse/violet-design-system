import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Checkbox } from "./Checkbox.js";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { children: "Contrast matrix passed", isDisabled: false, isInvalid: false, isIndeterminate: false },
};
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap={0}>
      <Checkbox defaultSelected>Contrast matrix, checked</Checkbox>
      <Checkbox>Visual diff, unchecked</Checkbox>
      <Checkbox isIndeterminate>Select all sessions, some selected</Checkbox>
      <Checkbox isDisabled defaultSelected>Lint, required</Checkbox>
      <Checkbox isInvalid>I added a changeset</Checkbox>
    </Stack>
  ),
};
