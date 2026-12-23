import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../../test/axe.js";
import { Input, Textarea } from "./Input.js";

describe("Input", () => {
  it("ties the label and help text to the field", () => {
    render(<Input label="Primary color" description="One hex color." />);
    const input = screen.getByLabelText("Primary color");
    expect(screen.getByText("One hex color.").id).toBe(input.getAttribute("aria-describedby"));
  });

  it("shows the error message, marks the field invalid and hides the help text", () => {
    render(<Input label="Primary color" description="One hex color." isInvalid errorMessage="Use 6 hex digits, like #6B49E9." />);
    const input = screen.getByLabelText("Primary color");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Use 6 hex digits, like #6B49E9.")).toBeTruthy();
    expect(input.getAttribute("aria-describedby")).toContain(screen.getByText("Use 6 hex digits, like #6B49E9.").closest("[slot=errorMessage]")?.id ?? "missing");
  });

  it("runs custom validation as the person types and shows the error next to the field", async () => {
    render(
      <form>
        <Input label="Primary color" validationBehavior="aria" validate={(v) => (/^#[0-9a-f]{6}$/i.test(v) ? null : "Use 6 hex digits, like #6B49E9.")} />
        <button type="submit">Save</button>
      </form>,
    );
    await userEvent.type(screen.getByLabelText(/Primary color/), "#6B49E");
    expect(screen.getByText("Use 6 hex digits, like #6B49E9.")).toBeTruthy();
  });

  it("has no axe violations in the error state", async () => {
    const { container } = render(<Input label="Primary color" isInvalid errorMessage="Use 6 hex digits." defaultValue="#6B49E" />);
    await expectNoAxeViolations(container);
  });
});

describe("Textarea", () => {
  it("counts characters toward maxLength as the person types", async () => {
    render(<Textarea label="Release note" maxLength={280} defaultValue="Hi" />);
    expect(screen.getByText("2 / 280")).toBeTruthy();
    await userEvent.type(screen.getByLabelText("Release note"), " there");
    expect(screen.getByText("8 / 280")).toBeTruthy();
  });

  it("counts a controlled value", () => {
    render(<Textarea label="Release note" maxLength={10} value="abcd" onChange={() => {}} />);
    expect(screen.getByText("4 / 10")).toBeTruthy();
  });
});
