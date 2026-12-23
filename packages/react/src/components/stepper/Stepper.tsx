import type { ReactNode } from "react";
import { cx } from "../../utils/cx.js";

export interface StepperStep {
  label: ReactNode;
  description?: ReactNode;
}

export interface StepperProps {
  steps: StepperStep[];
  /** Index of the current step, from 0. Steps before it are complete. Use `steps.length` when all are done. */
  current: number;
  /** Names the list. Defaults to "Progress". */
  label?: string;
  /** `horizontal` (default) stacks vertically below 600 px anyway. */
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/** Progress through a fixed sequence. Display only; it does not navigate. */
export function Stepper({ steps, current, label = "Progress", orientation = "horizontal", className }: StepperProps) {
  return (
    <ol aria-label={label} className={cx("lds-stepper", className)} data-orientation={orientation}>
      {steps.map((step, index) => {
        const state = index < current ? "complete" : index === current ? "current" : "upcoming";
        return (
          <li key={index} className="lds-stepper__step" data-state={state} {...(state === "current" ? { "aria-current": "step" as const } : {})}>
            <span className="lds-stepper__marker" aria-hidden="true">
              {state === "complete" ? (
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                index + 1
              )}
            </span>
            <span className="lds-stepper__text">
              <span className="lds-stepper__label">
                {step.label}
                {state === "complete" && <span className="lds-visually-hidden">, done</span>}
              </span>
              {step.description && <span className="lds-stepper__description">{step.description}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
