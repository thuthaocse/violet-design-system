import type { ReactNode } from "react";
import {
  Button as AriaButton,
  ListBox,
  ListBoxItem,
  Popover,
  Select as AriaSelect,
  SelectValue,
  type ListBoxItemProps,
  type SelectProps as AriaSelectProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { FieldParts, type FieldProps } from "../field/Field.js";

export interface SelectProps<T extends object> extends FieldProps, Omit<AriaSelectProps<T>, "children" | "className"> {
  /** `SelectItem`s, or a render function when you pass `items`. */
  children: ReactNode | ((item: T) => ReactNode);
  items?: Iterable<T>;
  className?: string;
}

/** Pick one option from a list. Closed it looks like a field; open it lists options on a raised surface. */
export function Select<T extends object>({ label, description, errorMessage, children, items, className, ...rest }: SelectProps<T>) {
  return (
    <AriaSelect {...rest} className={cx("vds-field", "vds-select", className)}>
      <FieldParts label={label} description={description} errorMessage={errorMessage}>
        <AriaButton className="vds-control vds-select__trigger">
          <SelectValue className="vds-select__value" />
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </AriaButton>
      </FieldParts>
      <Popover className="vds-popover vds-select__popover" offset={6}>
        <ListBox className="vds-listbox" {...(items === undefined ? {} : { items })}>
          {children}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}

export type SelectItemProps = Omit<ListBoxItemProps, "className" | "children"> & { children: ReactNode };

/** One option. The selected option shows a check. */
export function SelectItem({ children, textValue, ...rest }: SelectItemProps) {
  // Typeahead and the closed trigger need plain text; string children provide it.
  const text = textValue ?? (typeof children === "string" ? children : undefined);
  return (
    <ListBoxItem {...rest} {...(text === undefined ? {} : { textValue: text })} className="vds-listbox__item">
      {({ isSelected }) => (
        <>
          <span className="vds-listbox__label">{children}</span>
          {isSelected && (
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </>
      )}
    </ListBoxItem>
  );
}
