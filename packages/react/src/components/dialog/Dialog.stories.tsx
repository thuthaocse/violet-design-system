import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/Button.js";
import { DialogTrigger } from "../popover/Popover.js";
import { Dialog } from "./Dialog.js";

const meta: Meta = { title: "Components/Dialog", component: Dialog };
export default meta;
type Story = StoryObj;

const body = <p>"Recolor buttons from one base color" and its 14 changed files will be deleted. You can't undo this.</p>;

export const Default: Story = {
  render: () => (
    <DialogTrigger>
      <Button intent="danger" variant="outlined">Delete session…</Button>
      <Dialog
        role="alertdialog"
        title="Delete this session?"
        footer={({ close }) => (
          <>
            <Button intent="secondary" onPress={close} autoFocus>Keep session</Button>
            <Button intent="danger" onPress={close}>Delete session</Button>
          </>
        )}
      >
        {body}
      </Dialog>
    </DialogTrigger>
  ),
};

export const Open: Story = {
  render: () => (
    <Dialog isOpen role="alertdialog" title="Delete this session?" footer={<><Button intent="secondary">Keep session</Button><Button intent="danger">Delete session</Button></>}>
      {body}
    </Dialog>
  ),
};
