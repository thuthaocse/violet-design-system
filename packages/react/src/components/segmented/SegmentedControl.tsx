import { useState, type ReactNode } from "react";
import {
  ToggleButton,
  type Key,
  ToggleButtonGroup,
  type ToggleButtonGroupProps,
  type ToggleButtonProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { GlidingIndicator } from "../../utils/GlidingIndicator.js";

export interface SegmentedControlProps
  extends Omit<ToggleButtonGroupProps, "className" | "selectionMode" | "selectedKeys" | "defaultSelectedKeys" | "onSelectionChange" | "disallowEmptySelection"> {
  /** The selected item's `id` (controlled). */
  value?: Key;
  defaultValue?: Key;
  onChange?: (value: Key) => void;
  /** Names the group, e.g. "Theme". */
  "aria-label"?: string;
  children: ReactNode;
  className?: string;
}

/** Two to four exclusive options that switch a view at once. Exactly one is always selected. */
export function SegmentedControl({ value, defaultValue, onChange, className, ...rest }: SegmentedControlProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const selected = value ?? uncontrolled;
  return (
    <ToggleButtonGroup
      {...rest}
      selectedKeys={selected === undefined ? [] : [selected]}
      selectionMode="single"
      disallowEmptySelection
      onSelectionChange={(keys) => {
        // React Aria also reports a press on the already-selected item; only real changes count.
        const [next] = keys;
        if (next === undefined || next === selected) return;
        setUncontrolled(next);
        onChange?.(next);
      }}
      className={cx("vds-segmented", className)}
    />
  );
}

export interface SegmentedItemProps extends Omit<ToggleButtonProps, "className" | "children" | "id"> {
  id: Key;
  children: ReactNode;
  className?: string;
}

export function SegmentedItem({ children, className, ...rest }: SegmentedItemProps) {
  return (
    <ToggleButton {...rest} className={cx("vds-segmented__item", className)}>
      {({ isSelected }) => (
        <>
          <GlidingIndicator isSelected={isSelected} className="vds-segmented__indicator" />
          {children}
        </>
      )}
    </ToggleButton>
  );
}
