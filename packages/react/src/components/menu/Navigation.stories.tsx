import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Accordion, Collapse } from "../accordion/Accordion.js";
import { Breadcrumb, Breadcrumbs } from "../breadcrumbs/Breadcrumbs.js";
import { Button } from "../button/Button.js";
import { Dialog } from "../dialog/Dialog.js";
import { Drawer } from "../drawer/Drawer.js";
import { Input } from "../input/Input.js";
import { Pagination } from "../pagination/Pagination.js";
import { DialogTrigger, Popover } from "../popover/Popover.js";
import { SegmentedControl, SegmentedItem } from "../segmented/SegmentedControl.js";
import { Stack } from "../stack/Stack.js";
import { Stepper } from "../stepper/Stepper.js";
import { Switch } from "../switch/Switch.js";
import { Tab, TabList, TabPanel, Tabs } from "../tabs/Tabs.js";
import { ThemeMatrix } from "../../stories/ThemeMatrix.js";
import { Menu, MenuItem, MenuSeparator, MenuTrigger } from "./Menu.js";

const meta: Meta = { title: "Navigation and overlays/Overview" };
export default meta;
type Story = StoryObj;

const steps = [
  { label: "Scaffold", description: "Done" },
  { label: "Color engine", description: "Done" },
  { label: "Theme runtime", description: "In progress" },
  { label: "Components", description: "Next" },
];

export const Navigation: Story = {
  render: function Render() {
    const [page, setPage] = useState(2);
    return (
      <Stack gap={8}>
        <Tabs>
          <TabList aria-label="Button docs">
            <Tab id="overview">Overview</Tab>
            <Tab id="props">Props</Tab>
            <Tab id="tokens">Tokens</Tab>
            <Tab id="history" isDisabled>History</Tab>
          </TabList>
          <TabPanel id="overview">Intent sets the color; variant sets the weight.</TabPanel>
          <TabPanel id="props">intent, variant, size, loading, startIcon, endIcon.</TabPanel>
          <TabPanel id="tokens">--lds-gradient-primary and friends.</TabPanel>
          <TabPanel id="history">—</TabPanel>
        </Tabs>
        <SegmentedControl aria-label="Theme" defaultValue="dark">
          <SegmentedItem id="light">Light</SegmentedItem>
          <SegmentedItem id="dark">Dark</SegmentedItem>
          <SegmentedItem id="system">System</SegmentedItem>
        </SegmentedControl>
        <Breadcrumbs>
          <Breadcrumb href="#workspace">Workspace</Breadcrumb>
          <Breadcrumb href="#repo">lilac-design-system</Breadcrumb>
          <Breadcrumb href="#components">Components</Breadcrumb>
          <Breadcrumb>Button</Breadcrumb>
        </Breadcrumbs>
        <Pagination page={page} pageCount={12} onPageChange={setPage} summary={`Page ${page} of 12, sessions ${page * 20 - 19} to ${page * 20} of 236`} />
        <Stepper current={2} steps={steps} />
      </Stack>
    );
  },
};

export const Overlays: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap>
      <MenuTrigger>
        <Button intent="secondary" variant="outlined">Session actions</Button>
        <Menu onAction={() => {}}>
          <MenuItem id="rename" shortcut="R">Rename…</MenuItem>
          <MenuItem id="duplicate" shortcut="⌘D">Duplicate</MenuItem>
          <MenuItem id="link">Copy link</MenuItem>
          <MenuSeparator />
          <MenuItem id="archive" isDisabled>Archive, once it stops</MenuItem>
          <MenuItem id="delete" intent="danger">Delete session…</MenuItem>
        </Menu>
      </MenuTrigger>
      <DialogTrigger>
        <Button intent="secondary">Brand color</Button>
        <Popover title="Brand color">Your exact input stays in --lds-brand for logos and illustrations. Buttons use --lds-primary.</Popover>
      </DialogTrigger>
      <DialogTrigger>
        <Button intent="danger" variant="outlined">Delete session…</Button>
        <Dialog
          role="alertdialog"
          title="Delete this session?"
          footer={({ close }) => (
            <>
              <Button intent="secondary" onPress={close} autoFocus>Keep session</Button>
              <Button intent="danger" onPress={close}>Delete session</Button>
            </>
          )}
        >
          <p>"Recolor buttons from one base color" and its 14 changed files will be deleted. You can't undo this.</p>
        </Dialog>
      </DialogTrigger>
      <DialogTrigger>
        <Button>Theme settings</Button>
        <Drawer
          title="Theme settings"
          footer={({ close }) => (
            <>
              <Button intent="secondary" variant="plain" onPress={close}>Reset to Lilac</Button>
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
      </DialogTrigger>
    </Stack>
  ),
};

export const OpenDialog: Story = {
  render: () => (
    <Dialog isOpen title="Delete this session?" role="alertdialog" footer={<><Button intent="secondary">Keep session</Button><Button intent="danger">Delete session</Button></>}>
      <p>"Recolor buttons from one base color" and its 14 changed files will be deleted. You can't undo this.</p>
    </Dialog>
  ),
};

export const AccordionStory: Story = {
  name: "Accordion",
  render: () => (
    <Accordion defaultExpandedKeys={["why"]}>
      <Collapse id="why" title="Why did my primary color change?">
        When the button text can't reach 4.5:1 on every gradient stop, the stops that miss move lighter or darker until it does.
      </Collapse>
      <Collapse id="font" title="Can I use my own font?">Yes. Set --lds-font-sans; it defaults to the system font stack.</Collapse>
      <Collapse id="react" title="Does it work without React?">The tokens CSS works anywhere. Components are React only for now.</Collapse>
    </Accordion>
  ),
};

export const Matrix: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack gap={4}>
        <SegmentedControl aria-label="Theme" defaultValue="dark">
          <SegmentedItem id="light">Light</SegmentedItem>
          <SegmentedItem id="dark">Dark</SegmentedItem>
        </SegmentedControl>
        <Pagination page={2} pageCount={5} />
        <Stepper current={1} steps={steps.slice(0, 3)} orientation="vertical" />
      </Stack>
    </ThemeMatrix>
  ),
};
