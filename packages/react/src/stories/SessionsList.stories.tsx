import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";
import { Badge } from "../components/badge/Badge.js";
import { Button, IconButton } from "../components/button/Button.js";
import { Dialog } from "../components/dialog/Dialog.js";
import { Menu, MenuItem, MenuSeparator, MenuTrigger } from "../components/menu/Menu.js";
import { Pagination } from "../components/pagination/Pagination.js";
import { DialogTrigger } from "../components/popover/Popover.js";
import { Stack } from "../components/stack/Stack.js";
import { Cell, Column, Row, Table, TableBody, TableHeader } from "../components/table/Table.js";
import { Text } from "../components/text/Text.js";
import { Toaster, toast } from "../components/toast/Toast.js";
import { SESSIONS, type Session } from "./data.js";
import { MoreIcon, PlusIcon, TrashIcon } from "./icons.js";

const PAGE_SIZE = 3;

function SessionsList({ initial }: { initial: Session[] }) {
  const [rows, setRows] = useState(initial);
  const [selected, setSelected] = useState<Selection>(new Set());
  const [sort, setSort] = useState<SortDescriptor>({ column: "files", direction: "descending" });
  const [page, setPage] = useState(1);
  const sorted = [...rows].sort((a, b) => (sort.direction === "ascending" ? a.files - b.files : b.files - a.files));
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const visible = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const selectedIds = selected === "all" ? visible.map((row) => row.id) : [...selected].map(String);

  const remove = (ids: string[]) => {
    const before = rows;
    setRows(rows.filter((row) => !ids.includes(row.id)));
    setSelected(new Set());
    setPage(1);
    toast({ title: ids.length === 1 ? "Session deleted" : `${ids.length} sessions deleted`, action: { label: "Undo", onAction: () => setRows(before) } });
  };

  return (
    <Stack gap={4}>
      <Stack direction="row" gap={3} align="center" justify="between" wrap>
        <Stack gap={1}>
          <Text as="h1" size="xl">Sessions</Text>
          <Text size="sm" tone="muted">{selectedIds.length > 0 ? `${selectedIds.length} selected` : `${rows.length} sessions`}</Text>
        </Stack>
        {selectedIds.length > 0 ? (
          <DialogTrigger>
            <Button intent="danger" variant="outlined" startIcon={TrashIcon}>Delete…</Button>
            <Dialog
              role="alertdialog"
              title={`Delete ${selectedIds.length} ${selectedIds.length === 1 ? "session" : "sessions"}?`}
              footer={({ close }) => (
                <>
                  <Button intent="secondary" onPress={close} autoFocus>Keep sessions</Button>
                  <Button intent="danger" onPress={() => { remove(selectedIds); close(); }}>Delete</Button>
                </>
              )}
            >
              <p>Their branches and changed files will be deleted. You can undo right after.</p>
            </Dialog>
          </DialogTrigger>
        ) : (
          <Button startIcon={PlusIcon} onPress={() => toast({ title: "New session started", intent: "success" })}>New session</Button>
        )}
      </Stack>
      <Table aria-label="Sessions" selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected} sortDescriptor={sort} onSortChange={setSort}>
        <TableHeader>
          <Column id="name" isRowHeader>Session</Column>
          <Column id="status">Status</Column>
          <Column id="files" allowsSorting align="end">Files</Column>
          <Column id="updated">Updated</Column>
          <Column id="actions"><span className="vds-visually-hidden">Actions</span></Column>
        </TableHeader>
        <TableBody items={visible} renderEmptyState={() => "No sessions yet. Start one with New session."}>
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
              <Cell>
                <MenuTrigger>
                  <IconButton aria-label={`Actions for ${row.name}`} variant="plain" size="sm">{MoreIcon}</IconButton>
                  <Menu placement="bottom end" onAction={(key) => (key === "delete" ? remove([row.id]) : toast({ title: `${String(key)}: ${row.name}` }))}>
                    <MenuItem id="Renamed">Rename…</MenuItem>
                    <MenuItem id="Duplicated">Duplicate</MenuItem>
                    <MenuSeparator />
                    <MenuItem id="delete" intent="danger">Delete session</MenuItem>
                  </Menu>
                </MenuTrigger>
              </Cell>
            </Row>
          )}
        </TableBody>
      </Table>
      {rows.length > 0 && (
        <Pagination page={page} pageCount={pageCount} onPageChange={setPage}
          summary={`Sessions ${(page - 1) * PAGE_SIZE + 1} to ${Math.min(page * PAGE_SIZE, rows.length)} of ${rows.length}`} />
      )}
      <Toaster />
    </Stack>
  );
}

const meta: Meta = {
  title: "Use cases/Sessions list",
  parameters: { docs: { description: { component: "Table with sorting, selection, bulk delete with confirmation, row menus, undo toasts, pagination and the empty state." } } },
};
export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <SessionsList initial={SESSIONS} /> };
export const Empty: Story = { render: () => <SessionsList initial={[]} /> };
