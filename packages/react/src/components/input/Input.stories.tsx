import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "../button/Button.js";
import { Select, SelectItem } from "../select/Select.js";
import { Stack } from "../stack/Stack.js";
import { ThemeMatrix } from "../../stories/ThemeMatrix.js";
import { Input, Textarea } from "./Input.js";

const search = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>;
const close = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>;

const meta: Meta<typeof Input> = {
  title: "Inputs/Fields",
  component: Input,
  args: { label: "Primary color", description: "One hex color. Every other color comes from it.", placeholder: "#6B49E9" },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap={6} style={{ maxInlineSize: 360 }}>
      <Input label="Primary color" description="One hex color. Every other color comes from it." placeholder="#6B49E9" />
      <Input label="Primary color" defaultValue="#6B49E" isInvalid errorMessage="Use 6 hex digits, like #6B49E9." />
      <Input label="Package name" defaultValue="@lilac/ui" isDisabled description="Set when the package was first published." />
      <Input label="Search components" type="search" defaultValue="date picker" startIcon={search}
        endSlot={<IconButton aria-label="Clear search" variant="plain" size="sm">{close}</IconButton>} />
      <Textarea label="Release note" maxLength={280} defaultValue="Buttons, fields and surfaces now take their gradients from one primary color." />
      <Select label="Framework" defaultSelectedKey="next15">
        <SelectItem id="vite">Vite</SelectItem>
        <SelectItem id="next14">Next.js 14</SelectItem>
        <SelectItem id="next15">Next.js 15</SelectItem>
        <SelectItem id="remix" isDisabled>Remix, not tested yet</SelectItem>
      </Select>
    </Stack>
  ),
};

export const Matrix: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack gap={4}>
        <Input label="Primary color" placeholder="#6B49E9" />
        <Input label="Primary color" defaultValue="#6B49E" isInvalid errorMessage="Use 6 hex digits, like #6B49E9." />
      </Stack>
    </ThemeMatrix>
  ),
};
