import type { ReactNode } from "react";
import { Checkbox as AriaCheckbox, type CheckboxProps as AriaCheckboxProps } from "react-aria-components";
import { cx } from "../../utils/cx.js";

export interface CheckboxProps extends Omit<AriaCheckboxProps, "children" | "className"> {
  /** The label; the whole row is the target. Omit only where the context names it (table selection). */
  children?: ReactNode;
  className?: string;
}

/** A yes/no choice. Checked and indeterminate marks use the primary gradient. */
export function Checkbox({ children, className, ...rest }: CheckboxProps) {
  return (
    <AriaCheckbox {...rest} className={cx("vds-check", className)}>
      {({ isIndeterminate }) => (
        <>
          <span className="vds-check__box" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d={isIndeterminate ? "M6 12h12" : "M20 6 9 17l-5-5"} />
            </svg>
          </span>
          {children !== undefined && <span className="vds-check__label">{children}</span>}
        </>
      )}
    </AriaCheckbox>
  );
}
