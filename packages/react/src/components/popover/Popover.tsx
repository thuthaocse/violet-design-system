import type { ReactNode } from "react";
import {
  Dialog,
  DialogTrigger,
  Heading,
  OverlayArrow,
  Popover as AriaPopover,
  type DialogTriggerProps,
  type PopoverProps as AriaPopoverProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";

export interface PopoverProps extends Omit<AriaPopoverProps, "className" | "children"> {
  /** Heading; it also names the popover. Without it, set `aria-label`. */
  title?: ReactNode;
  "aria-label"?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Non-modal detail next to its trigger, inside `<DialogTrigger>`. Focus moves in; Escape or a click
 * outside closes it and focus returns to the trigger.
 */
export function Popover({ title, children, placement = "bottom start", "aria-label": ariaLabel, className, ...rest }: PopoverProps) {
  return (
    <AriaPopover {...rest} placement={placement} offset={10} className={cx("vds-popover", "vds-popover--dialog", className)}>
      <OverlayArrow className="vds-popover__arrow">
        <svg width={12} height={8} viewBox="0 0 12 8" aria-hidden="true">
          <path d="M0 0 6 8 12 0" />
        </svg>
      </OverlayArrow>
      <Dialog className="vds-popover__dialog" {...(ariaLabel === undefined ? {} : { "aria-label": ariaLabel })}>
        {title && <Heading slot="title" className="vds-popover__title">{title}</Heading>}
        {children}
      </Dialog>
    </AriaPopover>
  );
}

export { DialogTrigger, type DialogTriggerProps };
