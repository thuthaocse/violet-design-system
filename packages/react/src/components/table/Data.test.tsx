import { CalendarDate } from "@internationalized/date";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "../../../test/axe.js";
import { Calendar, DatePicker } from "../calendar/Calendar.js";
import { Cell, Column, Row, Table, TableBody, TableHeader } from "./Table.js";

const sessions = [
  { id: "a", name: "Recolor buttons", files: 14 },
  { id: "b", name: "Contrast solver", files: 6 },
  { id: "c", name: "Theme flash", files: 3 },
];

function Sessions({ onSelectionChange }: { onSelectionChange?: (keys: Selection) => void }) {
  const [sort, setSort] = useState<SortDescriptor>({ column: "files", direction: "descending" });
  const rows = [...sessions].sort((x, y) => (sort.direction === "ascending" ? x.files - y.files : y.files - x.files));
  return (
    <Table aria-label="Recent sessions" selectionMode="multiple" sortDescriptor={sort} onSortChange={setSort} {...(onSelectionChange ? { onSelectionChange } : {})}>
      <TableHeader>
        <Column id="name" isRowHeader>Session</Column>
        <Column id="files" allowsSorting align="end">Files</Column>
      </TableHeader>
      <TableBody items={rows}>
        {(row) => (
          <Row id={row.id}>
            <Cell>{row.name}</Cell>
            <Cell align="end">{row.files}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  );
}

const rowNames = () => screen.getAllByRole("rowheader").map((cell) => cell.textContent);

describe("Table", () => {
  it("sorts when the sortable column header is pressed", async () => {
    render(<Sessions />);
    expect(rowNames()).toEqual(["Recolor buttons", "Contrast solver", "Theme flash"]);
    const header = screen.getByRole("columnheader", { name: /Files/ });
    expect(header.getAttribute("aria-sort")).toBe("descending");
    await userEvent.click(header);
    expect(rowNames()).toEqual(["Theme flash", "Contrast solver", "Recolor buttons"]);
  });

  it("selects rows with their checkboxes and all rows with the header checkbox", async () => {
    const onSelectionChange = vi.fn();
    render(<Sessions onSelectionChange={onSelectionChange} />);
    const row = screen.getByRole("row", { name: /Contrast solver/ });
    await userEvent.click(within(row).getByRole("checkbox"));
    expect(row.getAttribute("aria-selected")).toBe("true");
    expect([...(onSelectionChange.mock.lastCall?.[0] as Set<string>)]).toEqual(["b"]);
    await userEvent.click(within(screen.getAllByRole("row")[0] as HTMLElement).getByRole("checkbox"));
    expect(onSelectionChange.mock.lastCall?.[0]).toBe("all");
  });

  it("shows the empty state", () => {
    render(
      <Table aria-label="Sessions">
        <TableHeader><Column isRowHeader>Session</Column></TableHeader>
        <TableBody renderEmptyState={() => "No sessions yet. Start one from the sidebar."}>{[]}</TableBody>
      </Table>,
    );
    expect(screen.getByText("No sessions yet. Start one from the sidebar.")).toBeTruthy();
  });
});

describe("Calendar", () => {
  it("moves by day with arrow keys and selects with Enter", async () => {
    const onChange = vi.fn();
    render(<Calendar aria-label="Release date" defaultFocusedValue={new CalendarDate(2026, 12, 22)} onChange={onChange} />);
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement?.textContent).toBe("22");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onChange.mock.lastCall?.[0].toString()).toBe("2026-12-29");
  });

  it("refuses days before minValue", async () => {
    const onChange = vi.fn();
    render(<Calendar aria-label="Release date" defaultFocusedValue={new CalendarDate(2026, 12, 22)} minValue={new CalendarDate(2026, 12, 22)} onChange={onChange} />);
    await userEvent.click(screen.getByText("21"));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByText("21").getAttribute("aria-disabled")).toBe("true");
  });
});

describe("DatePicker", () => {
  it("opens the calendar from its button and fills the field with the picked day", async () => {
    render(<DatePicker label="Release date" defaultValue={new CalendarDate(2026, 12, 22)} />);
    const group = screen.getByRole("group", { name: "Release date" });
    await userEvent.click(within(group).getByRole("button"));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: /December 29, 2026/ }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(within(group).getByRole("spinbutton", { name: /day/i }).getAttribute("aria-valuenow")).toBe("29");
  });

  it("shows its error message when invalid", () => {
    render(<DatePicker label="Release date" isInvalid errorMessage="Pick today or later." defaultValue={new CalendarDate(2026, 12, 1)} />);
    expect(screen.getByText("Pick today or later.")).toBeTruthy();
  });
});

it("data components have no axe violations", async () => {
  const { container } = render(
    <main>
      <Sessions />
      <DatePicker label="Release date" description="Today or later." defaultValue={new CalendarDate(2026, 12, 29)} />
      <Calendar aria-label="Release date" defaultValue={new CalendarDate(2026, 12, 29)} />
    </main>,
  );
  await expectNoAxeViolations(container);
});
