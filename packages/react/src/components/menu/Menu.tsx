import type { ReactNode } from "react";
import {
  Keyboard,
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  MenuTrigger,
  Popover,
  Separator,
  type MenuItemProps as AriaMenuItemProps,
  type MenuProps as AriaMenuProps,
  type MenuTriggerProps,
  type PopoverProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";

export interface MenuProps<T extends object> extends Omit<AriaMenuProps<T>, "className"> {
  placement?: PopoverProps["placement"];
  className?: string;
}

/**
 * Actions for one item, opened by the button before it inside `<MenuTrigger>`. Arrow keys move,
 * typing jumps to an item, Escape closes and returns focus to the button.
 */
export function Menu<T extends object>({ placement = "bottom start", className, ...rest }: MenuProps<T>) {
  return (
    <Popover className="vds-popover" placement={placement} offset={6}>
      <AriaMenu {...rest} className={cx("vds-menu", className)} />
    </Popover>
  );
}

export interface MenuItemProps extends Omit<AriaMenuItemProps, "className" | "children"> {
  children: ReactNode;
  /** Leading icon. */
  icon?: ReactNode;
  /** Shortcut shown at the end, e.g. "⌘D". Display only; wire the key yourself. */
  shortcut?: string;
  /** `danger` for destructive items; put them last and end their label with "…" when they confirm. */
  intent?: "danger";
}

export function MenuItem({ children, icon, shortcut, intent, textValue, ...rest }: MenuItemProps) {
  const text = textValue ?? (typeof children === "string" ? children : undefined);
  return (
    <AriaMenuItem {...rest} {...(text === undefined ? {} : { textValue: text })} className="vds-menu__item" data-intent={intent}>
      {icon}
      <span className="vds-menu__label">{children}</span>
      {shortcut && <Keyboard className="vds-menu__shortcut">{shortcut}</Keyboard>}
    </AriaMenuItem>
  );
}

export function MenuSeparator() {
  return <Separator className="vds-menu__separator" />;
}

export { MenuTrigger, type MenuTriggerProps };
