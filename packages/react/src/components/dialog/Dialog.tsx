import type { ReactNode } from "react";
import {
  Dialog as AriaDialog,
  Heading,
  Modal,
  ModalOverlay,
  type ModalOverlayProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { IconButton } from "../button/Button.js";
import { CloseIcon } from "../icon/StatusIcon.js";

type Content = ReactNode | ((options: { close: () => void }) => ReactNode);

export interface DialogProps extends Omit<ModalOverlayProps, "className" | "children"> {
  /** Heading; it also names the dialog. */
  title: ReactNode;
  /** Body, or a function that receives `close` for its buttons. */
  children: Content;
  /** Buttons at the end, e.g. Cancel and the main action. Receives `close` when a function. */
  footer?: Content;
  /** `alertdialog` for confirmations of destructive actions. */
  role?: "dialog" | "alertdialog";
  className?: string;
}

/** Shared by Dialog and Drawer: a focus-trapped modal with title, close button, body and footer. */
export function ModalPanel({ kind, "data-placement": placement, title, children, footer, role = "dialog", isDismissable = true, className, ...rest }: DialogProps & { kind: "dialog" | "drawer"; "data-placement"?: string }) {
  const render = (content: Content | undefined, close: () => void) => (typeof content === "function" ? content({ close }) : content);
  return (
    <ModalOverlay {...rest} isDismissable={isDismissable} className="lds-modal-overlay" data-kind={kind}>
      <Modal className={cx(`lds-${kind}`, className)} data-placement={placement}>
        <AriaDialog role={role} className="lds-modal-panel">
          {({ close }) => (
            <>
              <div className="lds-modal-panel__head">
                <Heading slot="title" className="lds-modal-panel__title">{title}</Heading>
                <IconButton aria-label="Close" variant="plain" size="sm" onPress={close}>
                  <CloseIcon />
                </IconButton>
              </div>
              <div className="lds-modal-panel__body">{render(children, close)}</div>
              {footer && <div className="lds-modal-panel__footer">{render(footer, close)}</div>}
            </>
          )}
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}

/**
 * Modal dialog on a tinted backdrop, opened by the button before it inside `<DialogTrigger>` (or
 * controlled with `isOpen`). Focus stays inside; Escape closes it and focus returns to the trigger.
 */
export function Dialog(props: DialogProps) {
  return <ModalPanel {...props} kind="dialog" />;
}
