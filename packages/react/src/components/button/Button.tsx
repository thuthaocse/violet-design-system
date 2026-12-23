import type { ReactNode } from "react";
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { Spinner } from "../icon/Spinner.js";

export type Intent = "primary" | "info" | "danger" | "success" | "secondary";
export type Variant = "solid-gradient" | "outlined" | "plain";
export type Size = "sm" | "md" | "lg";

interface BaseButtonProps extends Omit<AriaButtonProps, "children" | "className" | "isPending"> {
  /** Color: `primary` (default), `info`, `danger`, `success`, `secondary` (neutral). */
  intent?: Intent;
  /** Weight: `solid-gradient` (default) fills with the intent gradient and glows; `outlined`; `plain`. */
  variant?: Variant;
  /** Height 44 / 48 / 56 px. Defaults to `md`. */
  size?: Size;
  /** Shows a spinner, keeps the label, announces progress and ignores presses. */
  loading?: boolean;
  className?: string;
}

export interface ButtonProps extends BaseButtonProps {
  children: ReactNode;
  /** Icon before the label; replaced by the spinner while `loading`. */
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

/** A button that acts. Use a link for navigation. */
export function Button({
  intent = "primary",
  variant = "solid-gradient",
  size = "md",
  loading = false,
  startIcon,
  endIcon,
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <AriaButton
      {...rest}
      isPending={loading}
      className={cx("vds-button", className)}
      data-intent={intent}
      data-variant={variant}
      data-size={size}
    >
      {loading ? <Spinner /> : startIcon}
      <span className="vds-button__label">{children}</span>
      {endIcon}
    </AriaButton>
  );
}

export interface IconButtonProps extends BaseButtonProps {
  /** Accessible name; required because the button has no visible text. */
  "aria-label": string;
  /** The icon. */
  children: ReactNode;
  shape?: "square" | "round";
}

/** A square or round button holding one icon. Defaults to the neutral `secondary` intent. */
export function IconButton({
  intent = "secondary",
  variant = "solid-gradient",
  size = "md",
  shape = "square",
  loading = false,
  children,
  className,
  ...rest
}: IconButtonProps) {
  return (
    <AriaButton
      {...rest}
      isPending={loading}
      className={cx("vds-button", className)}
      data-icon-only=""
      data-intent={intent}
      data-variant={variant}
      data-size={size}
      data-shape={shape}
    >
      {loading ? <Spinner /> : children}
    </AriaButton>
  );
}
