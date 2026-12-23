import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Key } from "react-aria-components";
import { Stack } from "../stack/Stack.js";
import { Text } from "../text/Text.js";
import { MoonIcon, SunIcon } from "../../stories/icons.js";
import { SegmentedControl, SegmentedItem } from "./SegmentedControl.js";

const meta: Meta = { title: "Components/SegmentedControl", component: SegmentedControl };
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: function Render() {
    const [value, setValue] = useState<Key>("dark");
    return (
      <Stack gap={3}>
        <SegmentedControl aria-label="Theme" value={value} onChange={setValue}>
          <SegmentedItem id="light">{SunIcon}Light</SegmentedItem>
          <SegmentedItem id="dark">{MoonIcon}Dark</SegmentedItem>
          <SegmentedItem id="system">System</SegmentedItem>
        </SegmentedControl>
        <Text size="sm" tone="muted">Selected: {String(value)}</Text>
      </Stack>
    );
  },
};

export const WithDisabledItem: Story = {
  render: () => (
    <SegmentedControl aria-label="View" defaultValue="list">
      <SegmentedItem id="list">List</SegmentedItem>
      <SegmentedItem id="board">Board</SegmentedItem>
      <SegmentedItem id="timeline" isDisabled>Timeline</SegmentedItem>
    </SegmentedControl>
  ),
};
