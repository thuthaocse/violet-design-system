import type { ElementType, HTMLAttributes } from "react";
import { cx } from "../../utils/cx.js";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Defaults to `a` when `href` is set, else `div`. */
  as?: ElementType;
  /** `raised` adds a shadow, for cards that float over other content. */
  elevation?: "flat" | "raised";
  /** Makes the whole card a link; it shows a border on hover and a focus ring. */
  href?: string;
}

/** A surface on the gradient that groups related content. */
export function Card({ as, elevation = "flat", href, className, ...rest }: CardProps) {
  const Component = as ?? (href ? "a" : "div");
  return (
    <Component
      {...rest}
      href={href}
      className={cx("vds-card", className)}
      data-elevation={elevation}
      data-interactive={href ? "" : undefined}
    />
  );
}
