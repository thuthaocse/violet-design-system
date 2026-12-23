import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "../../../test/axe.js";
import { Button, IconButton } from "./Button.js";

const plus = <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>;

describe("Button", () => {
  it("activates with Enter and Space from the keyboard", async () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>Publish</Button>);
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Publish" })).toBe(document.activeElement);
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it("while loading keeps its label, stays focusable and ignores presses", async () => {
    const onPress = vi.fn();
    render(<Button loading onPress={onPress}>Publishing…</Button>);
    const button = screen.getByRole("button", { name: /Publishing/ });
    await userEvent.tab();
    expect(button).toBe(document.activeElement);
    await userEvent.keyboard("{Enter}");
    await userEvent.click(button);
    expect(onPress).not.toHaveBeenCalled();
    expect(button.getAttribute("data-pending")).toBe("true");
  });

  it("disabled buttons cannot be pressed or focused", async () => {
    const onPress = vi.fn();
    render(<Button isDisabled onPress={onPress}>Delete</Button>);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.tab();
    expect(onPress).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(document.body);
  });

  it("exposes intent, variant and size as data attributes for styling", () => {
    render(<Button intent="danger" variant="outlined" size="sm">Delete</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("vds-button");
    expect([button.dataset.intent, button.dataset.variant, button.dataset.size]).toEqual(["danger", "outlined", "sm"]);
  });

  it("has no axe violations with icons", async () => {
    const { container } = render(
      <>
        <Button startIcon={plus}>New theme</Button>
        <IconButton aria-label="Add theme">{plus}</IconButton>
      </>,
    );
    await expectNoAxeViolations(container);
  });
});

describe("IconButton", () => {
  it("is named by aria-label", () => {
    render(<IconButton aria-label="Copy hex">{plus}</IconButton>);
    expect(screen.getByRole("button", { name: "Copy hex" })).toBeTruthy();
  });
});
