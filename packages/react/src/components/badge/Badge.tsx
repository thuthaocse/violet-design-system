import type { HTMLAttributes } from "react";
import type { Intent } from "../button/Button.js";
import { cx } from "../../utils/cx.js";

/** Button intents plus `warning`, for status. */
export type StatusIntent = Intent | "warning";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  intent?: StatusIntent;
  /** `subtle` (default) tints the background; `solid` fills with the intent gradient, for counts that need attention. */
  variant?: "subtle" | "solid";
  /** Leading dot on subtle badges. Defaults to `true`; turn off for plain counts such as "14 files". */
  dot?: boolean;
}

/** Short status or count. The words carry the meaning; color only reinforces it. */
export function Badge({ intent = "primary", variant = "subtle", dot = true, className, ...rest }: BadgeProps) {
  return (
    <span
      {...rest}
      className={cx("vds-badge", className)}
      data-intent={intent}
      data-variant={variant}
      data-dot={dot && variant === "subtle" ? "" : undefined}
    />
  );
}
