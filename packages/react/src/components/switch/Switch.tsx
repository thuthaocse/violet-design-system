import type { ReactNode } from "react";
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from "react-aria-components";
import { cx } from "../../utils/cx.js";

export interface SwitchProps extends Omit<AriaSwitchProps, "children" | "className"> {
  /** Says what is on, e.g. "Sync theme across tabs". */
  children: ReactNode;
  className?: string;
}

/** For a setting that applies at once. */
export function Switch({ children, className, ...rest }: SwitchProps) {
  return (
    <AriaSwitch {...rest} className={cx("lds-switch", className)}>
      <span className="lds-switch__track" aria-hidden="true" />
      <span className="lds-switch__label">{children}</span>
    </AriaSwitch>
  );
}
