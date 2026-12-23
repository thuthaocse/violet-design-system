import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Select, SelectItem } from "./Select.js";

const meta: Meta = {
  title: "Components/Select",
  component: Select,
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj;

const options = (
  <>
    <SelectItem id="vite">Vite</SelectItem>
    <SelectItem id="next14">Next.js 14</SelectItem>
    <SelectItem id="next15">Next.js 15</SelectItem>
    <SelectItem id="remix" isDisabled>Remix, not tested yet</SelectItem>
  </>
);

export const Default: Story = {
  render: () => <Select label="Framework" placeholder="Choose a framework" description="Pick the app you install into.">{options}</Select>,
};

export const States: Story = {
  render: () => (
    <Stack gap={6}>
      <Select label="Framework" defaultSelectedKey="next15">{options}</Select>
      <Select label="Framework" isInvalid errorMessage="Choose a framework to see its setup steps.">{options}</Select>
      <Select label="Color space" defaultSelectedKey="oklch" isDisabled>
        <SelectItem id="oklch">OKLCH</SelectItem>
      </Select>
    </Stack>
  ),
};
