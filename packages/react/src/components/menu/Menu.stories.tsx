import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, IconButton } from "../button/Button.js";
import { Stack } from "../stack/Stack.js";
import { CopyIcon, MoreIcon, PencilIcon, TrashIcon } from "../../stories/icons.js";
import { toast, Toaster } from "../toast/Toast.js";
import { Menu, MenuItem, MenuSeparator, MenuTrigger } from "./Menu.js";

const meta: Meta = { title: "Components/Menu", component: Menu };
export default meta;
type Story = StoryObj;

const items = (
  <>
    <MenuItem id="rename" icon={PencilIcon} shortcut="R">Rename…</MenuItem>
    <MenuItem id="duplicate" icon={CopyIcon} shortcut="⌘D">Duplicate</MenuItem>
    <MenuItem id="link">Copy link</MenuItem>
    <MenuSeparator />
    <MenuItem id="archive" isDisabled>Archive, once it stops</MenuItem>
    <MenuItem id="delete" icon={TrashIcon} intent="danger">Delete session…</MenuItem>
  </>
);

export const Default: Story = {
  render: () => (
    <Stack direction="row" gap={3}>
      <MenuTrigger>
        <Button intent="secondary" variant="outlined">Session actions</Button>
        <Menu onAction={(key) => toast({ title: `Chose ${String(key)}` })}>{items}</Menu>
      </MenuTrigger>
      <MenuTrigger>
        <IconButton aria-label="More actions" variant="plain">{MoreIcon}</IconButton>
        <Menu placement="bottom end">{items}</Menu>
      </MenuTrigger>
      <Toaster />
    </Stack>
  ),
};
