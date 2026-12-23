import {
  Button as AriaButton,
  Text,
  UNSTABLE_Toast as AriaToast,
  UNSTABLE_ToastContent as ToastContent,
  UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastRegion as ToastRegion,
} from "react-aria-components";
import type { StatusIntent } from "../badge/Badge.js";
import { IconButton } from "../button/Button.js";
import { CloseIcon, StatusIcon } from "../icon/StatusIcon.js";

export interface ToastOptions {
  /** The result, e.g. "Theme saved". */
  title: string;
  description?: string;
  intent?: StatusIntent;
  /** One follow-up, e.g. Undo. A toast with an action stays until dismissed, so it can be reached. */
  action?: { label: string; onAction: () => void };
  /** Milliseconds before it closes. Defaults to 5000, or never when there is an action. */
  timeout?: number;
}

type ToastContentValue = Omit<ToastOptions, "timeout">;

// React Aria's toast API is still marked unstable; it stays behind `toast()` and `<Toaster>`.
const queue = new ToastQueue<ToastContentValue>({ maxVisibleToasts: 5 });

/** Shows a brief result of an action. Returns a function that closes it. Needs one `<Toaster />` in the app. */
export function toast({ timeout, ...content }: ToastOptions): () => void {
  // A timeout of 0 starts no timer.
  const key = queue.add(content, { timeout: timeout ?? (content.action ? 0 : 5000) });
  return () => queue.close(key);
}

/** Renders the toasts. Put it once near the root; F6 moves focus into it. */
export function Toaster() {
  return (
    <ToastRegion queue={queue} className="lds-toast-region">
      {({ toast: queued }) => (
        <AriaToast toast={queued} className="lds-toast" data-intent={queued.content.intent ?? "primary"}>
          <StatusIcon intent={queued.content.intent ?? "primary"} />
          <ToastContent className="lds-toast__content">
            <Text slot="title" className="lds-toast__title">{queued.content.title}</Text>
            {queued.content.description && <Text slot="description" className="lds-toast__text">{queued.content.description}</Text>}
            {queued.content.action && (
              <AriaButton
                className="lds-button"
                data-variant="outlined"
                data-size="sm"
                data-intent={queued.content.intent === "danger" ? "danger" : "primary"}
                onPress={() => {
                  queued.content.action?.onAction();
                  queue.close(queued.key);
                }}
              >
                {queued.content.action.label}
              </AriaButton>
            )}
          </ToastContent>
          <IconButton slot="close" aria-label="Dismiss" variant="plain" size="sm">
            <CloseIcon />
          </IconButton>
        </AriaToast>
      )}
    </ToastRegion>
  );
}
