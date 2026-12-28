import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "../../../test/axe.js";
import { Badge } from "../badge/Badge.js";
import { IconButton } from "../button/Button.js";
import { Card } from "../card/Card.js";
import { Loader, Skeleton } from "../loader/Loader.js";
import { Progress } from "../progress/Progress.js";
import { Tag, TagGroup } from "../tag/Tag.js";
import { Toaster, toast } from "../toast/Toast.js";
import { Tooltip } from "../tooltip/Tooltip.js";
import { Alert } from "./Alert.js";

describe("Alert", () => {
  it("announces danger at once and other intents politely", () => {
    render(
      <>
        <Alert intent="danger" title="Couldn't generate theme.css" />
        <Alert intent="success" title="Published" />
      </>,
    );
    expect(screen.getByRole("alert").textContent).toContain("Couldn't generate theme.css");
    expect(screen.getByRole("status").textContent).toContain("Published");
  });

  it("offers Dismiss only when it can be dismissed", async () => {
    const onDismiss = vi.fn();
    const { rerender } = render(<Alert title="Saved" />);
    expect(screen.queryByRole("button", { name: "Dismiss" })).toBeNull();
    rerender(<Alert title="Saved" onDismiss={onDismiss} />);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});

describe("TagGroup", () => {
  it("removes a tag with its button or the Delete key", async () => {
    const onRemove = vi.fn();
    render(
      <TagGroup label="Topics" onRemove={onRemove}>
        <Tag id="react">react</Tag>
        <Tag id="tokens">tokens</Tag>
      </TagGroup>,
    );
    await userEvent.tab();
    await userEvent.keyboard("{Delete}");
    expect(onRemove).toHaveBeenLastCalledWith(new Set(["react"]));
    const tokens = screen.getByRole("row", { name: "tokens" });
    await userEvent.click(within(tokens).getByRole("button"));
    expect(onRemove).toHaveBeenLastCalledWith(new Set(["tokens"]));
  });

  it("has no remove buttons without onRemove", () => {
    render(<TagGroup aria-label="Topics"><Tag>react</Tag></TagGroup>);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("Progress", () => {
  it("exposes the value and shows it as text", () => {
    render(<Progress label="Uploading theme.css" value={64} />);
    const bar = screen.getByRole("progressbar", { name: "Uploading theme.css" });
    expect(bar.getAttribute("aria-valuenow")).toBe("64");
    expect(screen.getByText("64%")).toBeTruthy();
  });

  it("has no value while indeterminate", () => {
    render(<Progress label="Building Storybook" isIndeterminate />);
    expect(screen.getByRole("progressbar").hasAttribute("aria-valuenow")).toBe(false);
  });
});

describe("Tooltip", () => {
  it("shows on keyboard focus and hides on Escape", async () => {
    render(
      <Tooltip content="Copy hex">
        <IconButton aria-label="Copy hex">+</IconButton>
      </Tooltip>,
    );
    await userEvent.tab();
    expect((await screen.findByRole("tooltip")).textContent).toContain("Copy hex");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("toast", () => {
  afterEach(() => vi.useRealTimers());

  it("shows the message and closes itself after the timeout", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(<Toaster />);
    act(() => void toast({ title: "Theme saved", description: "Light theme stays after reload.", intent: "success" }));
    expect(screen.getByText("Theme saved")).toBeTruthy();
    act(() => vi.advanceTimersByTime(5100));
    expect(screen.queryByText("Theme saved")).toBeNull();
  });

  it("a toast with an action stays until used, then runs it and closes", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const onAction = vi.fn();
    render(<Toaster />);
    act(() => void toast({ title: "Theme saved", action: { label: "Undo", onAction } }));
    act(() => vi.advanceTimersByTime(20_000));
    vi.useRealTimers();
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalledOnce();
    expect(screen.queryByText("Theme saved")).toBeNull();
  });

  it("stays until its exit animation ends, and its action cannot run again meanwhile", async () => {
    let finish = () => {};
    const finished = new Promise<void>((resolve) => (finish = resolve));
    const proto = Element.prototype as { getAnimations?: unknown };
    proto.getAnimations = function (this: Element) {
      return this.hasAttribute("data-exiting") ? [{ finished }] : [];
    };
    try {
      const onAction = vi.fn();
      render(<Toaster />);
      act(() => void toast({ title: "Session archived", action: { label: "Undo", onAction } }));
      const undo = screen.getByRole("button", { name: "Undo" });
      await userEvent.click(undo);
      await userEvent.click(undo);
      expect(screen.getByText("Session archived")).toBeTruthy();
      expect(onAction).toHaveBeenCalledOnce();
      await act(async () => finish());
      expect(screen.queryByText("Session archived")).toBeNull();
    } finally {
      delete proto.getAnimations;
    }
  });

  it("the returned function closes the toast", () => {
    render(<Toaster />);
    let close = () => {};
    act(() => void (close = toast({ title: "Uploading", timeout: 60_000 })));
    act(() => close());
    expect(screen.queryByText("Uploading")).toBeNull();
  });
});

it("display and feedback components have no axe violations", async () => {
  const { container } = render(
    <main>
      <Card href="#s1">
        <p>Recolor buttons from one base color</p>
        <Badge intent="info">Running</Badge>
        <Badge variant="solid" dot={false}>12</Badge>
      </Card>
      <TagGroup label="Topics" onRemove={() => {}}>
        <Tag>contrast-solver-mid-luminance-bases</Tag>
      </TagGroup>
      <Alert intent="warning" title="Part of your gradient moved" onDismiss={() => {}}>Readable text wins.</Alert>
      <Progress label="Checks" value={12} maxValue={12} intent="success" description="All checks passed" />
      <Loader label="Loading sessions…" />
      <section aria-busy="true" aria-label="Loading sessions"><Skeleton width="60%" /></section>
    </main>,
  );
  await expectNoAxeViolations(container);
});

it("a Card with href is a link", () => {
  render(<Card href="/sessions/1">Theme script</Card>);
  expect(screen.getByRole("link", { name: "Theme script" }).getAttribute("href")).toBe("/sessions/1");
});
