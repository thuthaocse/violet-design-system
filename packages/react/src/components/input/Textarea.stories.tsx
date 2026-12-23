import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Textarea } from "./Input.js";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",
  component: Textarea,
  args: { label: "Release note", maxLength: 280, defaultValue: "Buttons, fields and surfaces now take their gradients from one primary color." },
  decorators: [(Story) => <div style={{ maxInlineSize: 420 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap={6}>
      <Textarea label="Release note" placeholder="What changed for people using the package?" />
      <Textarea label="Release note" maxLength={280} isInvalid errorMessage="Add a release note so the changelog says what changed." />
      <Textarea label="Release note" defaultValue="Locked after publishing." isDisabled />
    </Stack>
  ),
};
