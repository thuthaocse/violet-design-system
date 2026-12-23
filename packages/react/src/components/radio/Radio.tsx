import type { ReactNode } from "react";
import {
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
  type RadioProps as AriaRadioProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { FieldParts, type FieldProps } from "../field/Field.js";

export interface RadioGroupProps extends FieldProps, Omit<AriaRadioGroupProps, "children" | "className"> {
  children: ReactNode;
  /** `cards` draws each option as a bordered row; the selected one gets a tinted surface. */
  appearance?: "default" | "cards";
  className?: string;
}

/** One choice out of a few visible options. Arrow keys move between options. */
export function RadioGroup({ label, description, errorMessage, appearance = "default", children, className, ...rest }: RadioGroupProps) {
  return (
    <AriaRadioGroup {...rest} className={cx("lds-field", "lds-radio-group", className)} data-appearance={appearance}>
      <FieldParts label={label} description={description} errorMessage={errorMessage}>
        <div className="lds-radio-group__options">{children}</div>
      </FieldParts>
    </AriaRadioGroup>
  );
}

export interface RadioProps extends Omit<AriaRadioProps, "children" | "className"> {
  children: ReactNode;
  className?: string;
}

export function Radio({ children, className, ...rest }: RadioProps) {
  return (
    <AriaRadio {...rest} className={cx("lds-check", className)} data-type="radio">
      <span className="lds-check__box" aria-hidden="true" />
      <span className="lds-check__label">{children}</span>
    </AriaRadio>
  );
}
