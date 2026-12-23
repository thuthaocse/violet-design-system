import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/Button.js";
import { Stack } from "../stack/Stack.js";
import { Alert } from "./Alert.js";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  args: { intent: "info", title: "The theme follows your system", children: "Choose Light or Dark to keep one theme after reload." },
  argTypes: { intent: { control: "inline-radio", options: ["primary", "info", "success", "warning", "danger", "secondary"] } },
};
export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {};

export const Intents: Story = {
  render: () => (
    <Stack gap={4}>
      <Alert intent="info" title="The theme follows your system" actions={<Button size="sm" intent="info" variant="outlined">Choose theme</Button>}>
        Choose Light or Dark to keep one theme after reload.
      </Alert>
      <Alert intent="success" title="violet-kit 0.1.0-beta.0 is on npm" onDismiss={() => {}}>Published from CI with provenance.</Alert>
      <Alert intent="warning" title="Part of your button gradient moved lighter">
        With primary #808080 the darker end was too dark for black text, so it moved lighter to keep 4.5:1.
      </Alert>
      <Alert intent="danger" title="Couldn't generate theme.css" actions={<Button size="sm" intent="danger">Open config</Button>}>
        "#6B49E" in violet.config.json is not a hex color. Use 6 digits, like #6B49E9.
      </Alert>
    </Stack>
  ),
};
