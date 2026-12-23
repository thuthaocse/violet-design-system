import { CalendarDate } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Calendar } from "./Calendar.js";

const meta: Meta = { title: "Components/Calendar", component: Calendar };
export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Calendar aria-label="Release date" defaultValue={new CalendarDate(2026, 12, 29)} /> };

export const WithMinimum: Story = {
  render: () => <Calendar aria-label="Release date" defaultValue={new CalendarDate(2026, 12, 29)} minValue={new CalendarDate(2026, 12, 22)} />,
};

export const UnavailableWeekends: Story = {
  render: () => (
    <Calendar aria-label="Release date" defaultFocusedValue={new CalendarDate(2026, 12, 22)}
      isDateUnavailable={(date) => [0, 6].includes(date.toDate("UTC").getUTCDay())} />
  ),
};
