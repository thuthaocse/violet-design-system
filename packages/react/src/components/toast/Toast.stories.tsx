import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/Button.js";
import { Stack } from "../stack/Stack.js";
import { Toaster, toast } from "./Toast.js";

const meta: Meta = { title: "Components/Toast", component: Toaster };
export default meta;
type Story = StoryObj;

export const Default: Story = {
  name: "Press a button",
  render: () => (
    <Stack direction="row" gap={3} wrap>
      <Button onPress={() => toast({ title: "Theme saved", description: "Light theme stays after reload.", intent: "success" })}>Success</Button>
      <Button intent="secondary" onPress={() => toast({ title: "2 sessions archived", action: { label: "Undo", onAction: () => {} } })}>With Undo</Button>
      <Button intent="danger" variant="outlined" onPress={() => toast({ title: "Couldn't publish 0.1.0-beta.2", description: "Check the release workflow log, then try again.", intent: "danger" })}>Error</Button>
      <Toaster />
    </Stack>
  ),
};
