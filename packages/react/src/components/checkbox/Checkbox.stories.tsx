import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radio, RadioGroup } from "../radio/Radio.js";
import { Slider } from "../slider/Slider.js";
import { Stack } from "../stack/Stack.js";
import { Switch } from "../switch/Switch.js";
import { ThemeMatrix } from "../../stories/ThemeMatrix.js";
import { Checkbox } from "./Checkbox.js";

const meta: Meta<typeof Checkbox> = {
  title: "Inputs/Selection",
  component: Checkbox,
  args: { children: "Contrast matrix" },
};
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Stack direction="row" gap={10} wrap align="start">
      <Stack gap={0}>
        <Checkbox defaultSelected>Contrast matrix</Checkbox>
        <Checkbox>Visual diff</Checkbox>
        <Checkbox isIndeterminate>Select all sessions</Checkbox>
        <Checkbox isDisabled defaultSelected>Lint, required</Checkbox>
        <Checkbox isInvalid>I added a changeset</Checkbox>
      </Stack>
      <RadioGroup label="Theme on first visit" defaultValue="system" appearance="cards">
        <Radio value="system">Follow the system</Radio>
        <Radio value="light">Always light</Radio>
        <Radio value="dark">Always dark</Radio>
        <Radio value="hc" isDisabled>High contrast, coming later</Radio>
      </RadioGroup>
      <Stack gap={0}>
        <Switch defaultSelected>Sync theme across tabs</Switch>
        <Switch>Reduce motion</Switch>
        <Switch isDisabled defaultSelected>Provenance, required</Switch>
      </Stack>
      <Stack gap={4} style={{ inlineSize: 280 }}>
        <Slider label="Neutral tint" minValue={0} maxValue={20} defaultValue={8} formatOptions={{ style: "unit", unit: "percent" }} />
        <Slider label="Gradient spread" minValue={0} maxValue={30} defaultValue={15} isDisabled />
      </Stack>
    </Stack>
  ),
};

export const Matrix: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack gap={0}>
        <Checkbox defaultSelected>Contrast matrix</Checkbox>
        <Switch defaultSelected>Sync theme</Switch>
        <Slider label="Neutral tint" minValue={0} maxValue={20} defaultValue={8} />
      </Stack>
    </ThemeMatrix>
  ),
};
