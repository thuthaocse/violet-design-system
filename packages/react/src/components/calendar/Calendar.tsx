import {
  Button as AriaButton,
  Calendar as AriaCalendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  DateInput,
  DatePicker as AriaDatePicker,
  DateSegment,
  Dialog,
  Group,
  Heading,
  Popover,
  type CalendarProps as AriaCalendarProps,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { FieldParts, type FieldProps } from "../field/Field.js";

const chevron = { previous: "m15 18-6-6 6-6", next: "m9 18 6-6-6-6" };

export interface CalendarProps<T extends DateValue> extends Omit<AriaCalendarProps<T>, "className"> {
  className?: string;
}

/**
 * A month grid. Today has a ring, the chosen day uses the primary gradient, and days outside
 * `minValue`/`maxValue` or marked by `isDateUnavailable` are crossed out. Arrow keys move by day,
 * Page Up/Down by month. Values are `@internationalized/date` objects.
 */
export function Calendar<T extends DateValue>({ className, ...rest }: CalendarProps<T>) {
  return (
    <AriaCalendar {...rest} className={cx("lds-calendar", className)}>
      <header className="lds-calendar__head">
        {(["previous", "next"] as const).map((slot) => (
          <AriaButton key={slot} slot={slot} className="lds-calendar__nav" style={{ order: slot === "next" ? 2 : 0 }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d={chevron[slot]} />
            </svg>
          </AriaButton>
        ))}
        <Heading className="lds-calendar__title" />
      </header>
      <CalendarGrid className="lds-calendar__grid">
        <CalendarGridHeader>{(day) => <CalendarHeaderCell className="lds-calendar__weekday">{day}</CalendarHeaderCell>}</CalendarGridHeader>
        <CalendarGridBody>{(date) => <CalendarCell date={date} className="lds-calendar__day" />}</CalendarGridBody>
      </CalendarGrid>
    </AriaCalendar>
  );
}

export interface DatePickerProps<T extends DateValue> extends FieldProps, Omit<AriaDatePickerProps<T>, "className" | "children"> {
  className?: string;
}

/** A date field you can type into segment by segment, with a calendar popover. */
export function DatePicker<T extends DateValue>({ label, description, errorMessage, className, ...rest }: DatePickerProps<T>) {
  return (
    <AriaDatePicker {...rest} className={cx("lds-field", "lds-date-picker", className)}>
      <FieldParts label={label} description={description} errorMessage={errorMessage}>
        <Group className="lds-control lds-date-picker__group">
          <DateInput className="lds-date-picker__input">
            {(segment) => <DateSegment segment={segment} className="lds-date-picker__segment" />}
          </DateInput>
          <AriaButton className="lds-button" data-icon-only="" data-intent="secondary" data-variant="plain" data-size="sm">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </AriaButton>
        </Group>
      </FieldParts>
      <Popover className="lds-popover" offset={6} placement="bottom start">
        <Dialog className="lds-date-picker__dialog">
          <Calendar />
        </Dialog>
      </Popover>
    </AriaDatePicker>
  );
}
