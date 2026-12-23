import type { ReactNode } from "react";
import {
  Button as AriaButton,
  Label,
  Tag as AriaTag,
  TagGroup as AriaTagGroup,
  TagList,
  type TagGroupProps as AriaTagGroupProps,
  type TagProps as AriaTagProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { CloseIcon } from "../icon/StatusIcon.js";

export interface TagGroupProps<T extends object> extends Omit<AriaTagGroupProps, "children" | "className"> {
  /** Visible label. Without it, set `aria-label`. */
  label?: ReactNode;
  children: ReactNode | ((item: T) => ReactNode);
  items?: Iterable<T>;
  className?: string;
}

/** Labels that can be removed (pass `onRemove`) or navigated with arrow keys. */
export function TagGroup<T extends object>({ label, children, items, className, ...rest }: TagGroupProps<T>) {
  return (
    <AriaTagGroup {...rest} className={cx("vds-tag-group", className)}>
      {label && <Label className="vds-field__label">{label}</Label>}
      <TagList className="vds-tag-group__list" {...(items === undefined ? {} : { items })}>
        {children}
      </TagList>
    </AriaTagGroup>
  );
}

export interface TagProps extends Omit<AriaTagProps, "children" | "className"> {
  children: ReactNode;
  className?: string;
}

/** One tag. Long text is cut with an ellipsis; `textValue` names it for the remove button. */
export function Tag({ children, textValue, className, ...rest }: TagProps) {
  const text = textValue ?? (typeof children === "string" ? children : undefined);
  return (
    <AriaTag {...rest} {...(text === undefined ? {} : { textValue: text })} className={cx("vds-tag", className)}>
      {({ allowsRemoving }) => (
        <>
          <span className="vds-tag__label" title={text}>{children}</span>
          {allowsRemoving && (
            <AriaButton slot="remove" className="vds-tag__remove">
              <CloseIcon />
            </AriaButton>
          )}
        </>
      )}
    </AriaTag>
  );
}
