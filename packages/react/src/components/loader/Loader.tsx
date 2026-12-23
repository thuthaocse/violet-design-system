import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx.js";
import { Spinner } from "../icon/Spinner.js";

export interface LoaderProps {
  /** Announced to assistive tech and shown beside the spinner. */
  label?: string;
  /** Keeps the label for assistive tech only. */
  hideLabel?: boolean;
  className?: string;
}

/** Spinner with a status message, for short waits whose layout is unknown. */
export function Loader({ label = "Loading…", hideLabel = false, className }: LoaderProps) {
  return (
    <span role="status" className={cx("lds-loader", className)}>
      <Spinner />
      <span className={hideLabel ? "lds-visually-hidden" : "lds-loader__label"}>{label}</span>
    </span>
  );
}

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** CSS length or px number. Defaults to 100%. */
  width?: CSSProperties["inlineSize"];
  /** CSS length or px number. Defaults to one line of text. */
  height?: CSSProperties["blockSize"];
  shape?: "rect" | "pill" | "circle";
}

/**
 * Placeholder in the final layout's shape, so nothing jumps when content arrives. Decorative:
 * mark the region that is loading with `aria-busy="true"`.
 */
export function Skeleton({ width, height, shape = "rect", className, style, ...rest }: SkeletonProps) {
  return (
    <span
      {...rest}
      aria-hidden="true"
      className={cx("lds-skeleton", className)}
      data-shape={shape}
      style={{ inlineSize: width, blockSize: height, ...style }}
    />
  );
}
