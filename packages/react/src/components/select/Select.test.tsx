import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "../../../test/axe.js";
import { Select, SelectItem } from "./Select.js";

function Framework(props: { onSelectionChange?: (key: unknown) => void; isDisabled?: boolean }) {
  return (
    <Select label="Framework" placeholder="Choose a framework" {...props}>
      <SelectItem id="vite">Vite</SelectItem>
      <SelectItem id="next14">Next.js 14</SelectItem>
      <SelectItem id="next15">Next.js 15</SelectItem>
      <SelectItem id="remix" isDisabled>Remix, not tested yet</SelectItem>
    </Select>
  );
}

describe("Select", () => {
  it("opens from the keyboard, skips disabled options and picks with Enter", async () => {
    const onSelectionChange = vi.fn();
    render(<Framework onSelectionChange={onSelectionChange} />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("listbox")).toBeTruthy();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{Enter}");
    expect(onSelectionChange).toHaveBeenLastCalledWith("next15");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(screen.getByRole("button", { name: /Next.js 15/ })).toBeTruthy();
  });

  it("closes on Escape without changing the value", async () => {
    const onSelectionChange = vi.fn();
    render(<Framework onSelectionChange={onSelectionChange} />);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(onSelectionChange).not.toHaveBeenCalled();
  });

  it("has no axe violations open", async () => {
    const { baseElement } = render(<Framework />);
    await userEvent.click(screen.getByRole("button"));
    await expectNoAxeViolations(baseElement);
  });
});
