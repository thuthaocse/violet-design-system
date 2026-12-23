import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/Button.js";
import { Input } from "../input/Input.js";
import { DialogTrigger } from "../popover/Popover.js";
import { SegmentedControl, SegmentedItem } from "../segmented/SegmentedControl.js";
import { Switch } from "../switch/Switch.js";
import { Drawer } from "./Drawer.js";

const meta: Meta = { title: "Components/Drawer", component: Drawer };
export default meta;
type Story = StoryObj;

const panel = (placement: "start" | "end") => (
  <Drawer
    title="Theme settings"
    placement={placement}
    footer={({ close }) => (
      <>
        <Button intent="secondary" variant="plain" onPress={close}>Reset to Violet</Button>
        <Button onPress={close}>Save theme</Button>
      </>
    )}
  >
    <Input label="Primary color" defaultValue="#6B49E9" description="One hex color. Scales, gradients and text colors follow it." />
    <SegmentedControl aria-label="Theme" defaultValue="system">
      <SegmentedItem id="light">Light</SegmentedItem>
      <SegmentedItem id="dark">Dark</SegmentedItem>
      <SegmentedItem id="system">System</SegmentedItem>
    </SegmentedControl>
    <Switch defaultSelected>Remember my choice</Switch>
  </Drawer>
);

export const End: Story = { render: () => <DialogTrigger><Button>Theme settings</Button>{panel("end")}</DialogTrigger> };
export const Start: Story = { render: () => <DialogTrigger><Button intent="secondary">Open from the start</Button>{panel("start")}</DialogTrigger> };
