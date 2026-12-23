import { CalendarDate } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { DatePicker } from "./Calendar.js";

const meta: Meta = {
  title: "Components/DatePicker",
  component: DatePicker,
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => <DatePicker label="Release date" description="Today or later." defaultValue={new CalendarDate(2026, 12, 29)} minValue={new CalendarDate(2026, 12, 22)} />,
};

export const States: Story = {
  render: () => (
    <Stack gap={6}>
      <DatePicker label="Release date" />
      <DatePicker label="Release date" defaultValue={new CalendarDate(2026, 12, 1)} isInvalid errorMessage="Pick today or later." />
      <DatePicker label="Published" defaultValue={new CalendarDate(2026, 12, 19)} isDisabled />
    </Stack>
  ),
};
