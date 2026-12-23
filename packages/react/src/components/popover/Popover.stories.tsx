import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, IconButton } from "../button/Button.js";
import { InfoIcon } from "../../stories/icons.js";
import { DialogTrigger, Popover } from "./Popover.js";

const meta: Meta = { title: "Components/Popover", component: Popover };
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <DialogTrigger>
      <IconButton aria-label="Brand color details">{InfoIcon}</IconButton>
      <Popover title="Brand color">
        Your exact input stays in --vds-brand for logos and illustrations. Text never sits on it; buttons use --vds-primary.
        <div><Button size="sm" variant="plain">Copy hex</Button></div>
      </Popover>
    </DialogTrigger>
  ),
};
