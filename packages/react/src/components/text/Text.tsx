import { cx } from "../../utils/cx.js";
import type { ElementType, HTMLAttributes, ReactNode } from "react";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Element to render: `p`, `span`, `h1`–`h6`, `label`… Defaults to `p`. */
  as?: ElementType;
  /** Type scale step; each sets size and line height. Defaults to `md`. */
  size?: TextSize;
  /** `muted` for secondary text. Text is always a solid color. */
  tone?: "default" | "muted";
  weight?: "regular" | "medium" | "semibold" | "bold";
  mono?: boolean;
  children?: ReactNode;
}

/** Typography on the Violet type scale. Headings: `<Text as="h2" size="xl">`. */
export function Text({ as: Component = "p", size = "md", tone = "default", weight, mono, className, ...rest }: TextProps) {
  return (
    <Component
      {...rest}
      className={cx("vds-text", className)}
      data-size={size}
      data-tone={tone}
      data-weight={weight}
      data-mono={mono || undefined}
    />
  );
}
