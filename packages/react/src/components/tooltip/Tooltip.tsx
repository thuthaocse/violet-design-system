import type { ReactNode } from "react";
import {
  OverlayArrow,
  Tooltip as AriaTooltip,
  TooltipTrigger,
  type TooltipProps as AriaTooltipProps,
  type TooltipTriggerComponentProps,
} from "react-aria-components";

export interface TooltipProps extends Omit<TooltipTriggerComponentProps, "children"> {
  /** The words; for an icon button, the same as its `aria-label`. */
  content: ReactNode;
  /** One focusable React Aria element, e.g. `IconButton`. */
  children: ReactNode;
  placement?: AriaTooltipProps["placement"];
}

/** Names a control on hover and keyboard focus. Escape hides it. Never put the only copy of information here. */
export function Tooltip({ content, children, placement = "top", ...rest }: TooltipProps) {
  return (
    <TooltipTrigger {...rest}>
      {children}
      <AriaTooltip className="vds-tooltip" placement={placement} offset={8}>
        <OverlayArrow className="vds-tooltip__arrow">
          <svg width={10} height={6} viewBox="0 0 10 6" aria-hidden="true">
            <path d="M0 0 5 6 10 0z" />
          </svg>
        </OverlayArrow>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
