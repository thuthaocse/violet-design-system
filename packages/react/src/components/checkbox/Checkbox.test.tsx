import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "../../../test/axe.js";
import { Radio, RadioGroup } from "../radio/Radio.js";
import { Slider } from "../slider/Slider.js";
import { Switch } from "../switch/Switch.js";
import { Checkbox } from "./Checkbox.js";

describe("Checkbox", () => {
  it("toggles with Space and reports the new value", async () => {
    const onChange = vi.fn();
    render(<Checkbox onChange={onChange}>Contrast matrix</Checkbox>);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(onChange).toHaveBeenLastCalledWith(true);
    expect((screen.getByLabelText("Contrast matrix") as HTMLInputElement).checked).toBe(true);
  });

  it("exposes the mixed state when indeterminate", () => {
    render(<Checkbox isIndeterminate>Select all sessions</Checkbox>);
    expect((screen.getByLabelText("Select all sessions") as HTMLInputElement).indeterminate).toBe(true);
  });
});

describe("RadioGroup", () => {
  it("moves selection with arrow keys and labels the group", async () => {
    const onChange = vi.fn();
    render(
      <RadioGroup label="Theme on first visit" defaultValue="system" onChange={onChange} appearance="cards">
        <Radio value="system">Follow the system</Radio>
        <Radio value="light">Always light</Radio>
        <Radio value="dark">Always dark</Radio>
      </RadioGroup>,
    );
    expect(screen.getByRole("radiogroup", { name: "Theme on first visit" })).toBeTruthy();
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(onChange).toHaveBeenLastCalledWith("light");
  });
});

describe("Switch", () => {
  it("is a switch that toggles with Space", async () => {
    render(<Switch>Sync theme across tabs</Switch>);
    const control = screen.getByRole("switch", { name: "Sync theme across tabs" }) as HTMLInputElement;
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(control.checked).toBe(true);
  });
});

describe("Slider", () => {
  it("steps with arrow keys and shows the formatted value as text", async () => {
    render(<Slider label="Neutral tint" minValue={0} maxValue={20} defaultValue={8} formatOptions={{ style: "unit", unit: "percent" }} />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect((screen.getByRole("slider") as HTMLInputElement).value).toBe("9");
    expect(screen.getByText("9%")).toBeTruthy();
  });
});

it("selection controls have no axe violations", async () => {
  const { container } = render(
    <>
      <Checkbox defaultSelected>Contrast matrix</Checkbox>
      <Checkbox isInvalid>I added a changeset</Checkbox>
      <RadioGroup label="Theme" defaultValue="a">
        <Radio value="a">System</Radio>
        <Radio value="b" isDisabled>High contrast</Radio>
      </RadioGroup>
      <Switch isDisabled defaultSelected>Provenance</Switch>
      <Slider label="Corner radius" minValue={0} maxValue={16} defaultValue={10} />
    </>,
  );
  await expectNoAxeViolations(container);
});
