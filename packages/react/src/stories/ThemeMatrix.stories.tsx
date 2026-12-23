import { CalendarDate } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "../components/alert/Alert.js";
import { Badge } from "../components/badge/Badge.js";
import { Button, IconButton } from "../components/button/Button.js";
import { Calendar } from "../components/calendar/Calendar.js";
import { Checkbox } from "../components/checkbox/Checkbox.js";
import { Input } from "../components/input/Input.js";
import { Pagination } from "../components/pagination/Pagination.js";
import { Progress } from "../components/progress/Progress.js";
import { Radio, RadioGroup } from "../components/radio/Radio.js";
import { SegmentedControl, SegmentedItem } from "../components/segmented/SegmentedControl.js";
import { Slider } from "../components/slider/Slider.js";
import { Stack } from "../components/stack/Stack.js";
import { Stepper } from "../components/stepper/Stepper.js";
import { Switch } from "../components/switch/Switch.js";
import { Tab, TabList, TabPanel, Tabs } from "../components/tabs/Tabs.js";
import { Text } from "../components/text/Text.js";
import { PlusIcon } from "./icons.js";
import { ThemeMatrix } from "./ThemeMatrix.js";

const meta: Meta = {
  title: "Use cases/Theme matrix",
  parameters: { docs: { description: { component: "Each panel sets its own data-theme and data-primary, so one view shows dark and light × Violet, Orchid and Blue." } } },
};
export default meta;
type Story = StoryObj;

export const Actions: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack direction="row" gap={2} wrap>
        <Button size="sm">Publish</Button>
        <Button size="sm" variant="outlined">Preview</Button>
        <Button size="sm" intent="secondary">Cancel</Button>
        <Button size="sm" isDisabled>Publish</Button>
        <IconButton aria-label="Add theme" size="sm" intent="primary">{PlusIcon}</IconButton>
      </Stack>
    </ThemeMatrix>
  ),
};

export const Inputs: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack gap={3}>
        <Input label="Primary color" placeholder="#6B49E9" />
        <Input label="Primary color" defaultValue="#6B49E" isInvalid errorMessage="Use 6 hex digits, like #6B49E9." />
        <Checkbox defaultSelected>Contrast matrix passed</Checkbox>
        <RadioGroup label="Theme" orientation="horizontal" defaultValue="dark">
          <Radio value="light">Light</Radio>
          <Radio value="dark">Dark</Radio>
        </RadioGroup>
        <Switch defaultSelected>Sync theme</Switch>
        <Slider label="Neutral tint" minValue={0} maxValue={20} defaultValue={8} />
      </Stack>
    </ThemeMatrix>
  ),
};

export const Feedback: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack gap={3}>
        <Stack direction="row" gap={2} wrap>
          <Badge intent="info">Running</Badge>
          <Badge intent="success">Passed</Badge>
          <Badge intent="warning">Review</Badge>
          <Badge variant="solid">12</Badge>
        </Stack>
        <Alert intent="danger" title="Couldn't generate theme.css">Use 6 hex digits.</Alert>
        <Progress label="Upload" value={64} />
      </Stack>
    </ThemeMatrix>
  ),
};

export const Navigation: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack gap={4}>
        <Tabs>
          <TabList aria-label="Docs"><Tab id="a">Overview</Tab><Tab id="b">Props</Tab></TabList>
          <TabPanel id="a"><Text size="sm" tone="muted">Overview</Text></TabPanel>
          <TabPanel id="b"><Text size="sm" tone="muted">Props</Text></TabPanel>
        </Tabs>
        <SegmentedControl aria-label="Theme" defaultValue="dark">
          <SegmentedItem id="light">Light</SegmentedItem>
          <SegmentedItem id="dark">Dark</SegmentedItem>
        </SegmentedControl>
        <Pagination page={2} pageCount={5} />
        <Stepper current={1} orientation="vertical" steps={[{ label: "Scaffold" }, { label: "Color engine" }, { label: "Components" }]} />
      </Stack>
    </ThemeMatrix>
  ),
};

export const Data: Story = {
  render: () => (
    <ThemeMatrix>
      <Calendar aria-label="Release date" defaultValue={new CalendarDate(2026, 12, 29)} minValue={new CalendarDate(2026, 12, 22)} />
    </ThemeMatrix>
  ),
};
