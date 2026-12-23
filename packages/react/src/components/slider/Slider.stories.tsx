import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Slider } from "./Slider.js";

const meta: Meta<typeof Slider> = {
  title: "Components/Slider",
  component: Slider,
  args: { label: "Neutral tint", minValue: 0, maxValue: 20, defaultValue: 8, formatOptions: { style: "unit", unit: "percent" } },
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap={4}>
      <Slider label="Corner radius" minValue={0} maxValue={16} defaultValue={10} formatOptions={{ style: "unit", unit: "pixel" }} />
      <Slider label="Gradient spread" minValue={0} maxValue={30} defaultValue={15} isDisabled />
    </Stack>
  ),
};
