import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Switch } from "./Switch.js";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  args: { children: "Sync theme across tabs", defaultSelected: true, isDisabled: false },
};
export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap={0}>
      <Switch defaultSelected>Sync theme across tabs</Switch>
      <Switch>Reduce motion</Switch>
      <Switch isDisabled defaultSelected>Provenance, required</Switch>
      <Switch isDisabled>Beta channel, not available</Switch>
    </Stack>
  ),
};
