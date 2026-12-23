import { CalendarDate } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";
import { Badge, type StatusIntent } from "../badge/Badge.js";
import { Button } from "../button/Button.js";
import { Calendar, DatePicker } from "../calendar/Calendar.js";
import { Stack } from "../stack/Stack.js";
import { Text } from "../text/Text.js";
import { ThemeMatrix } from "../../stories/ThemeMatrix.js";
import { Cell, Column, Row, Table, TableBody, TableHeader } from "./Table.js";

const meta: Meta = { title: "Data/Overview" };
export default meta;
type Story = StoryObj;

const sessions: Array<{ id: string; name: string; branch: string; agent: string; status: [StatusIntent, string]; files: number; updated: string }> = [
  { id: "1", name: "Recolor buttons from one base color", branch: "feat/recolor-buttons", agent: "Frontend agent", status: ["info", "Running"], files: 14, updated: "22 Dec, 10:42" },
  { id: "2", name: "Add a contrast solver so gray and teal brands keep 4.5:1 on every gradient stop", branch: "feat/contrast-solver", agent: "Planner", status: ["success", "Passed"], files: 6, updated: "21 Dec, 18:05" },
  { id: "3", name: "Theme script stops the first-paint flash", branch: "fix/theme-flash", agent: "Frontend agent", status: ["danger", "Failed"], files: 3, updated: "21 Dec, 14:30" },
  { id: "4", name: "Storybook theme toolbar", branch: "feat/storybook-toolbar", agent: "Frontend agent", status: ["warning", "Waiting for review"], files: 9, updated: "20 Dec, 09:12" },
  { id: "5", name: "Publish 0.1.0-beta with provenance", branch: "chore/release-beta", agent: "Release agent", status: ["secondary", "Queued"], files: 2, updated: "19 Dec, 16:48" },
];

export const SessionsTable: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<Selection>(new Set(["1", "3"]));
    const [sort, setSort] = useState<SortDescriptor>({ column: "files", direction: "descending" });
    const rows = [...sessions].sort((a, b) => (sort.direction === "ascending" ? a.files - b.files : b.files - a.files));
    const count = selected === "all" ? sessions.length : selected.size;
    return (
      <Stack gap={3}>
        {count > 0 && (
          <Stack direction="row" gap={2} align="center" justify="between">
            <Text weight="semibold">{count} selected</Text>
            <Stack direction="row" gap={2}>
              <Button intent="secondary" size="sm">Archive</Button>
              <Button intent="danger" variant="outlined" size="sm">Delete…</Button>
            </Stack>
          </Stack>
        )}
        <Table aria-label="Recent sessions" selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected} sortDescriptor={sort} onSortChange={setSort}>
          <TableHeader>
            <Column id="name" isRowHeader>Session</Column>
            <Column id="agent">Agent</Column>
            <Column id="status">Status</Column>
            <Column id="files" allowsSorting align="end">Files</Column>
            <Column id="updated">Updated</Column>
          </TableHeader>
          <TableBody items={rows}>
            {(row) => (
              <Row id={row.id}>
                <Cell>
                  <Stack gap={0}>
                    <Text size="sm" weight="semibold">{row.name}</Text>
                    <Text size="xs" tone="muted" mono>{row.branch}</Text>
                  </Stack>
                </Cell>
                <Cell>{row.agent}</Cell>
                <Cell><Badge intent={row.status[0]}>{row.status[1]}</Badge></Cell>
                <Cell align="end">{row.files}</Cell>
                <Cell><Text size="sm" tone="muted">{row.updated}</Text></Cell>
              </Row>
            )}
          </TableBody>
        </Table>
      </Stack>
    );
  },
};

export const EmptyTable: Story = {
  render: () => (
    <Table aria-label="Sessions">
      <TableHeader><Column isRowHeader>Session</Column><Column>Status</Column></TableHeader>
      <TableBody renderEmptyState={() => "No sessions yet. Start one from the sidebar."}>{[]}</TableBody>
    </Table>
  ),
};

export const Dates: Story = {
  render: () => (
    <Stack direction="row" gap={8} wrap align="start">
      <div style={{ inlineSize: 320 }}>
        <DatePicker label="Release date" description="Today or later." defaultValue={new CalendarDate(2026, 12, 29)} minValue={new CalendarDate(2026, 12, 22)} />
      </div>
      <Calendar aria-label="Release date" defaultValue={new CalendarDate(2026, 12, 29)} minValue={new CalendarDate(2026, 12, 22)} />
    </Stack>
  ),
};

export const Matrix: Story = {
  render: () => (
    <ThemeMatrix>
      <Calendar aria-label="Release date" defaultValue={new CalendarDate(2026, 12, 29)} minValue={new CalendarDate(2026, 12, 22)} />
    </ThemeMatrix>
  ),
};
