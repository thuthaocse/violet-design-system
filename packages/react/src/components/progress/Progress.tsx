import type { ReactNode } from "react";
import { Label, ProgressBar as AriaProgressBar, type ProgressBarProps as AriaProgressBarProps } from "react-aria-components";
import { cx } from "../../utils/cx.js";
import type { StatusIntent } from "../badge/Badge.js";

export interface ProgressProps extends Omit<AriaProgressBarProps, "children" | "className"> {
  label: ReactNode;
  /** Defaults to `primary`; use `success` when done and `danger` when stopped. */
  intent?: StatusIntent;
  /** Detail under the bar, e.g. "1.2 MB of 1.9 MB" or why it stopped. */
  description?: ReactNode;
  className?: string;
}

/** Progress of one task, with the value always shown as text. */
export function Progress({ label, intent = "primary", description, className, ...rest }: ProgressProps) {
  return (
    <AriaProgressBar {...rest} className={cx("lds-progress", className)} data-intent={intent}>
      {({ percentage, valueText, isIndeterminate }) => (
        <>
          <div className="lds-progress__head">
            <Label>{label}</Label>
            {!isIndeterminate && <span className="lds-progress__value">{valueText}</span>}
          </div>
          <div className="lds-progress__track">
            <div className="lds-progress__fill" style={isIndeterminate ? undefined : { inlineSize: `${percentage ?? 0}%` }} />
          </div>
          {description && <p className="lds-progress__description">{description}</p>}
        </>
      )}
    </AriaProgressBar>
  );
}
