import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "./Stepper.js";

const steps = [
  { label: "Scaffold", description: "Done" },
  { label: "Color engine", description: "Done" },
  { label: "Theme runtime", description: "In progress" },
  { label: "Components", description: "Next" },
];

const meta: Meta<typeof Stepper> = {
  title: "Components/Stepper",
  component: Stepper,
  args: { steps, current: 2, orientation: "horizontal" },
  argTypes: { current: { control: { type: "range", min: 0, max: 4 } }, orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
};
export default meta;
type Story = StoryObj<typeof Stepper>;

export const Default: Story = {};
export const Vertical: Story = { args: { orientation: "vertical" } };
export const AllDone: Story = { args: { current: steps.length } };
