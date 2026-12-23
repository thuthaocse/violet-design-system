import type { ReactNode } from "react";
import { FieldError, Label, Text } from "react-aria-components";

/** Props every labeled form control shares. */
export interface FieldProps {
  /** Visible label, tied to the control. */
  label: ReactNode;
  /** Help under the control; hidden while an error shows. */
  description?: ReactNode;
  /** Says what is wrong and how to fix it. Shown when the field is invalid. */
  errorMessage?: ReactNode;
}

/** Label, then the control, then description or error. Used inside a React Aria field root. */
export function FieldParts({ label, description, errorMessage, children }: FieldProps & { children: ReactNode }) {
  return (
    <>
      <Label className="vds-field__label">{label}</Label>
      {children}
      {description && (
        <Text slot="description" className="vds-field__description">
          {description}
        </Text>
      )}
      <FieldError className="vds-field__error">
        {({ validationErrors }) => (
          <>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="12" r="10" />
              <path d="m15 9-6 6M9 9l6 6" />
            </svg>
            {/* An explicit message wins; otherwise show what `validate` or native validation said. */}
            <span>{errorMessage ?? validationErrors.join(" ")}</span>
          </>
        )}
      </FieldError>
    </>
  );
}
