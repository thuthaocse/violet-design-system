import { cx } from "../../utils/cx.js";
import type { ElementType, HTMLAttributes } from "react";

/** Steps of the 4 px spacing scale (`space-3` = 12 px). */
export type Space = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Padding on all sides. */
  padding?: Space;
  paddingInline?: Space;
  paddingBlock?: Space;
  /** Paints the gradient surface with its solid fallback, border and radius. */
  surface?: boolean;
}

/** A spacing container; `surface` turns it into a plain gradient panel. */
export function Box({ as: Component = "div", padding, paddingInline, paddingBlock, surface, className, ...rest }: BoxProps) {
  return (
    <Component
      {...rest}
      className={cx("lds-box", className)}
      data-p={padding}
      data-px={paddingInline}
      data-py={paddingBlock}
      data-surface={surface || undefined}
    />
  );
}

export interface StackProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Gap between children. Defaults to `3` (12 px). */
  gap?: Space;
  direction?: "column" | "row";
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between";
  wrap?: boolean;
}

/** Lays children out in a column or row with a gap from the spacing scale. */
export function Stack({ as: Component = "div", gap = 3, direction = "column", align, justify, wrap, className, ...rest }: StackProps) {
  return (
    <Component
      {...rest}
      className={cx("lds-stack", className)}
      data-gap={gap}
      data-direction={direction}
      data-align={align}
      data-justify={justify}
      data-wrap={wrap || undefined}
    />
  );
}
