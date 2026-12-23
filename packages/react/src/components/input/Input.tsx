import { useState, type ReactNode } from "react";
import {
  Input as AriaInput,
  TextArea as AriaTextArea,
  TextField,
  type TextFieldProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { FieldParts, type FieldProps } from "../field/Field.js";

interface TextFieldBaseProps extends FieldProps, Omit<TextFieldProps, "children" | "className"> {
  className?: string;
  placeholder?: string;
}

export interface InputProps extends TextFieldBaseProps {
  /** Icon at the start of the box, e.g. a search glass. */
  startIcon?: ReactNode;
  /** Element at the end of the box, e.g. a clear `IconButton` with `size="sm"`. */
  endSlot?: ReactNode;
}

/** Single-line text field with a visible label, help text and an error that says how to fix it. */
export function Input({ label, description, errorMessage, startIcon, endSlot, placeholder, className, ...rest }: InputProps) {
  return (
    <TextField {...rest} className={cx("vds-field", className)}>
      <FieldParts label={label} description={description} errorMessage={errorMessage}>
        <div className="vds-control">
          {startIcon}
          <AriaInput className="vds-control__input" {...(placeholder === undefined ? {} : { placeholder })} />
          {endSlot}
        </div>
      </FieldParts>
    </TextField>
  );
}

export interface TextareaProps extends TextFieldBaseProps {
  rows?: number;
}

/** Multi-line text field. With `maxLength` it shows a live counter such as `112 / 280`. */
export function Textarea({ label, description, errorMessage, placeholder, rows = 3, className, onChange, ...rest }: TextareaProps) {
  const [uncontrolledLength, setUncontrolledLength] = useState((rest.defaultValue ?? "").length);
  const length = rest.value === undefined ? uncontrolledLength : rest.value.length;
  return (
    <TextField
      {...rest}
      onChange={(value) => {
        setUncontrolledLength(value.length);
        onChange?.(value);
      }}
      className={cx("vds-field", className)}
    >
      <FieldParts label={label} description={description} errorMessage={errorMessage}>
        <div className="vds-control" data-multiline="">
          <AriaTextArea className="vds-control__input" {...(placeholder === undefined ? {} : { placeholder })} rows={rows} />
          {rest.maxLength !== undefined && (
            <span className="vds-control__count">
              {length} / {rest.maxLength}
            </span>
          )}
        </div>
      </FieldParts>
    </TextField>
  );
}
