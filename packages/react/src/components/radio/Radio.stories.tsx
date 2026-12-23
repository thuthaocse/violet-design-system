import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radio, RadioGroup } from "./Radio.js";

const meta: Meta<typeof RadioGroup> = {
  title: "Components/Radio",
  component: RadioGroup,
};
export default meta;
type Story = StoryObj<typeof RadioGroup>;

const options = (
  <>
    <Radio value="system">Follow the system</Radio>
    <Radio value="light">Always light</Radio>
    <Radio value="dark">Always dark</Radio>
    <Radio value="hc" isDisabled>High contrast, coming later</Radio>
  </>
);

export const Default: Story = {
  render: () => <RadioGroup label="Theme on first visit" defaultValue="system">{options}</RadioGroup>,
};

export const Cards: Story = {
  render: () => <div style={{ maxInlineSize: 360 }}><RadioGroup label="Theme on first visit" defaultValue="system" appearance="cards">{options}</RadioGroup></div>,
};

export const Horizontal: Story = {
  render: () => (
    <RadioGroup label="Theme" orientation="horizontal" defaultValue="dark">
      <Radio value="light">Light</Radio>
      <Radio value="dark">Dark</Radio>
      <Radio value="system">System</Radio>
    </RadioGroup>
  ),
};

export const Invalid: Story = {
  render: () => (
    <RadioGroup label="License" isInvalid errorMessage="Pick a license before you publish.">
      <Radio value="mit">MIT</Radio>
      <Radio value="apache">Apache 2.0</Radio>
    </RadioGroup>
  ),
};
