import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx.js";
import type { StatusIntent } from "../badge/Badge.js";
import { IconButton } from "../button/Button.js";
import { CloseIcon, StatusIcon } from "../icon/StatusIcon.js";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Defaults to `info`. `danger` alerts are announced at once (`role="alert"`); others politely. */
  intent?: StatusIntent;
  /** What happened, in a few words. */
  title: ReactNode;
  /** What to do about it. */
  children?: ReactNode;
  /** Buttons for the next step, e.g. `<Button size="sm">Open config</Button>`. */
  actions?: ReactNode;
  /** Shows a Dismiss button. */
  onDismiss?: () => void;
}

/** An inline message tied to the page. */
export function Alert({ intent = "info", title, children, actions, onDismiss, className, ...rest }: AlertProps) {
  return (
    <div {...rest} role={intent === "danger" ? "alert" : "status"} className={cx("vds-alert", className)} data-intent={intent}>
      <StatusIcon intent={intent} />
      <div className="vds-alert__body">
        <p className="vds-alert__title">{title}</p>
        {children && <div className="vds-alert__text">{children}</div>}
        {actions && <div className="vds-alert__actions">{actions}</div>}
      </div>
      {onDismiss && (
        <IconButton aria-label="Dismiss" variant="plain" size="sm" onPress={onDismiss}>
          <CloseIcon />
        </IconButton>
      )}
    </div>
  );
}
