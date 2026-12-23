import { cloneElement, isValidElement, type ReactElement, type SVGProps } from "react";
import { cx } from "../../utils/cx.js";

export type IconSize = "sm" | "md" | "lg";

export interface IconProps {
  /** Any SVG element (from any icon set). It inherits `currentColor`. */
  children: ReactElement<SVGProps<SVGSVGElement>>;
  /** 16 / 20 / 24 px. Inside a component the component sets the size. Defaults to `md`. */
  size?: IconSize;
  /** Accessible name. Without it the icon is decorative and hidden from assistive tech. */
  label?: string;
  className?: string;
}

/** Icon slot: sizes and colors any SVG the same way inside buttons, fields and menus. */
export function Icon({ children, size = "md", label, className }: IconProps) {
  if (!isValidElement(children)) return null;
  const props: Record<string, unknown> = {
    className: cx("vds-icon", children.props.className, className),
    "data-size": size,
    focusable: "false",
    ...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true }),
  };
  return cloneElement(children, props);
}
