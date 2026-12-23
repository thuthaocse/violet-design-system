import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";
import { Badge } from "../badge/Badge.js";
import { Stack } from "../stack/Stack.js";
import { Text } from "../text/Text.js";
import { SESSIONS } from "../../stories/data.js";
import { Cell, Column, Row, Table, TableBody, TableHeader } from "./Table.js";

const meta: Meta = { title: "Components/Table", component: Table };
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Table aria-label="Recent sessions">
      <TableHeader>
        <Column isRowHeader>Session</Column>
        <Column>Agent</Column>
        <Column align="end">Files</Column>
      </TableHeader>
      <TableBody items={SESSIONS}>
        {(row) => (
          <Row id={row.id}>
            <Cell>{row.name}</Cell>
            <Cell>{row.agent}</Cell>
            <Cell align="end">{row.files}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  ),
};

export const SortAndSelect: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<Selection>(new Set(["1", "3"]));
    const [sort, setSort] = useState<SortDescriptor>({ column: "files", direction: "descending" });
    const rows = [...SESSIONS].sort((a, b) => (sort.direction === "ascending" ? a.files - b.files : b.files - a.files));
    return (
      <Table aria-label="Recent sessions" selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected} sortDescriptor={sort} onSortChange={setSort}>
        <TableHeader>
          <Column id="name" isRowHeader>Session</Column>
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
              <Cell><Badge intent={row.status}>{row.statusLabel}</Badge></Cell>
              <Cell align="end">{row.files}</Cell>
              <Cell><Text size="sm" tone="muted">{row.updated}</Text></Cell>
            </Row>
          )}
        </TableBody>
      </Table>
    );
  },
};

export const Empty: Story = {
  render: () => (
    <Table aria-label="Sessions">
      <TableHeader><Column isRowHeader>Session</Column><Column>Status</Column></TableHeader>
      <TableBody renderEmptyState={() => "No sessions yet. Start one from the sidebar."}>{[]}</TableBody>
    </Table>
  ),
};
