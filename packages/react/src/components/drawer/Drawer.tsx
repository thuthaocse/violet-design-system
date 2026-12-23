import { ModalPanel, type DialogProps } from "../dialog/Dialog.js";

export interface DrawerProps extends DialogProps {
  /** Side it slides from. Defaults to `end` (right in left-to-right languages). Full width on phones. */
  placement?: "start" | "end";
}

/** Side panel for a task that keeps the page in view. Same focus and close behavior as `Dialog`. */
export function Drawer({ placement = "end", ...props }: DrawerProps) {
  return <ModalPanel {...props} kind="drawer" data-placement={placement} />;
}
