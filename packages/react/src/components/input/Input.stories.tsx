import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "../button/Button.js";
import { Stack } from "../stack/Stack.js";
import { CloseIcon, SearchIcon } from "../../stories/icons.js";
import { Input } from "./Input.js";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  args: { label: "Primary color", description: "One hex color. Every other color comes from it.", placeholder: "#6B49E9" },
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap={6}>
      <Input label="Primary color" defaultValue="#6B49E9" description="Filled." />
      <Input label="Primary color" defaultValue="#6B49E" isInvalid errorMessage="Use 6 hex digits, like #6B49E9." />
      <Input label="Package name" defaultValue="violet-kit" isDisabled description="Set when the package was first published." />
      <Input label="Package name" defaultValue="violet-kit" isReadOnly description="Read only." />
    </Stack>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Input label="Search components" type="search" defaultValue="date picker" startIcon={SearchIcon}
      endSlot={<IconButton aria-label="Clear search" variant="plain" size="sm">{CloseIcon}</IconButton>} />
  ),
};

export const ValidatesAsYouType: Story = {
  render: () => (
    <Input label="Primary color" description="Type a hex color." validationBehavior="aria"
      validate={(value) => (value === "" || /^#[0-9a-f]{6}$/i.test(value) ? null : "Use 6 hex digits, like #6B49E9.")} />
  ),
};
