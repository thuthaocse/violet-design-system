import type { ReactNode } from "react";
import {
  Label,
  Slider as AriaSlider,
  SliderOutput,
  SliderThumb,
  SliderTrack,
  type SliderProps as AriaSliderProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";

export interface SliderProps extends Omit<AriaSliderProps<number>, "children" | "className"> {
  label: ReactNode;
  className?: string;
}

/** Pick a number in a range. The value is always shown as text; `formatOptions` sets units. */
export function Slider({ label, className, ...rest }: SliderProps) {
  return (
    <AriaSlider {...rest} className={cx("vds-slider", className)}>
      <div className="vds-slider__head">
        <Label className="vds-field__label">{label}</Label>
        <SliderOutput className="vds-slider__output" />
      </div>
      <SliderTrack className="vds-slider__track">
        {({ state }) => (
          <>
            <span className="vds-slider__fill" style={{ inlineSize: `${state.getThumbPercent(0) * 100}%` }} />
            <SliderThumb className="vds-slider__thumb" />
          </>
        )}
      </SliderTrack>
    </AriaSlider>
  );
}
