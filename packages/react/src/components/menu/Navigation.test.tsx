import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "../../../test/axe.js";
import { Accordion, Collapse } from "../accordion/Accordion.js";
import { Breadcrumb, Breadcrumbs } from "../breadcrumbs/Breadcrumbs.js";
import { Button } from "../button/Button.js";
import { Dialog } from "../dialog/Dialog.js";
import { Drawer } from "../drawer/Drawer.js";
import { Pagination, paginationItems } from "../pagination/Pagination.js";
import { DialogTrigger, Popover } from "../popover/Popover.js";
import { SegmentedControl, SegmentedItem } from "../segmented/SegmentedControl.js";
import { Stepper } from "../stepper/Stepper.js";
import { Tab, TabList, TabPanel, Tabs } from "../tabs/Tabs.js";
import { Menu, MenuItem, MenuSeparator, MenuTrigger } from "./Menu.js";

describe("Tabs", () => {
  it("arrow keys move between tabs, skip disabled ones and show the matching panel", async () => {
    render(
      <Tabs>
        <TabList aria-label="Button docs">
          <Tab id="overview">Overview</Tab>
          <Tab id="history" isDisabled>History</Tab>
          <Tab id="props">Props</Tab>
        </TabList>
        <TabPanel id="overview">Overview text</TabPanel>
        <TabPanel id="history">History text</TabPanel>
        <TabPanel id="props">Props text</TabPanel>
      </Tabs>,
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Props" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Props text");
  });
});

describe("SegmentedControl", () => {
  it("keeps exactly one option selected and reports changes", async () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl aria-label="Theme" defaultValue="dark" onChange={onChange}>
        <SegmentedItem id="light">Light</SegmentedItem>
        <SegmentedItem id="dark">Dark</SegmentedItem>
      </SegmentedControl>,
    );
    await userEvent.click(screen.getByRole("radio", { name: "Dark" }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("radio", { name: "Dark" }).getAttribute("aria-checked")).toBe("true");
    await userEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(onChange).toHaveBeenLastCalledWith("light");
  });
});

describe("Breadcrumbs", () => {
  it("links every item but the last, which is the current page", () => {
    render(
      <Breadcrumbs>
        <Breadcrumb href="/">Workspace</Breadcrumb>
        <Breadcrumb href="/components">Components</Breadcrumb>
        <Breadcrumb>Button</Breadcrumb>
      </Breadcrumbs>,
    );
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual(["Workspace", "Components"]);
    expect(within(nav).getByText("Button").getAttribute("aria-current")).toBe("page");
    expect(within(nav).getByText("Button").closest("a, [role=link]")).toBeNull();
  });
});

describe("Pagination", () => {
  it("shows first, last and neighbors, and never hides a single page behind an ellipsis", () => {
    expect(paginationItems(1, 1)).toEqual([1]);
    expect(paginationItems(2, 12)).toEqual([1, 2, 3, "gap", 12]);
    expect(paginationItems(4, 12)).toEqual([1, 2, 3, 4, 5, "gap", 12]);
    expect(paginationItems(7, 12)).toEqual([1, "gap", 6, 7, 8, "gap", 12]);
    expect(paginationItems(12, 12)).toEqual([1, "gap", 11, 12]);
  });

  it("marks the current page and disables Previous on the first page", async () => {
    const onPageChange = vi.fn();
    render(<Pagination page={1} pageCount={12} onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "Page 1" }).getAttribute("aria-current")).toBe("page");
    expect((screen.getByRole("button", { name: "Previous page" }) as HTMLButtonElement).disabled).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
  });

  it("renders links when pages have URLs", () => {
    render(<Pagination page={2} pageCount={3} getPageHref={(p) => `?page=${p}`} />);
    expect(screen.getByRole("link", { name: "Page 3" }).getAttribute("href")).toBe("?page=3");
  });
});

describe("Menu", () => {
  it("opens from its button, runs the chosen action and returns focus on Escape", async () => {
    const onAction = vi.fn();
    render(
      <MenuTrigger>
        <Button intent="secondary">Session actions</Button>
        <Menu onAction={onAction}>
          <MenuItem id="rename">Rename…</MenuItem>
          <MenuItem id="duplicate" shortcut="⌘D">Duplicate</MenuItem>
          <MenuSeparator />
          <MenuItem id="delete" intent="danger">Delete session…</MenuItem>
        </Menu>
      </MenuTrigger>,
    );
    const trigger = screen.getByRole("button", { name: "Session actions" });
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(document.activeElement?.textContent).toBe("Rename…");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onAction.mock.lastCall?.[0]).toBe("duplicate");
    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });
});

describe("Dialog", () => {
  it("moves focus inside, closes on Escape and returns focus to the trigger", async () => {
    render(
      <DialogTrigger>
        <Button intent="danger">Delete session</Button>
        <Dialog role="alertdialog" title="Delete this session?" footer={({ close }) => <Button intent="secondary" onPress={close}>Keep session</Button>}>
          <p>You can't undo this.</p>
        </Dialog>
      </DialogTrigger>,
    );
    const trigger = screen.getByRole("button", { name: "Delete session" });
    await userEvent.click(trigger);
    const dialog = screen.getByRole("alertdialog", { name: "Delete this session?" });
    expect(dialog.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("alertdialog")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("footer buttons receive close", async () => {
    render(
      <DialogTrigger>
        <Button>Open</Button>
        <Dialog title="Theme" footer={({ close }) => <Button onPress={close}>Done</Button>}>Body</Dialog>
      </DialogTrigger>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("Drawer closes with its Close button", async () => {
    render(
      <DialogTrigger>
        <Button>Theme settings</Button>
        <Drawer title="Theme settings">Body</Drawer>
      </DialogTrigger>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Theme settings" }));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("Popover", () => {
  it("is a named dialog that Escape closes", async () => {
    render(
      <DialogTrigger>
        <Button intent="secondary">Brand color</Button>
        <Popover title="Brand color">Your exact input stays in --lds-brand.</Popover>
      </DialogTrigger>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Brand color" }));
    expect(screen.getByRole("dialog", { name: "Brand color" })).toBeTruthy();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("Accordion", () => {
  it("toggles sections independently by default", async () => {
    render(
      <Accordion>
        <Collapse id="a" title="Why did my primary color change?">Contrast wins.</Collapse>
        <Collapse id="b" title="Can I use my own font?">Yes.</Collapse>
      </Accordion>,
    );
    const [first, second] = screen.getAllByRole("button");
    await userEvent.click(first as HTMLElement);
    await userEvent.click(second as HTMLElement);
    expect(first?.getAttribute("aria-expanded")).toBe("true");
    expect(second?.getAttribute("aria-expanded")).toBe("true");
    await userEvent.click(first as HTMLElement);
    expect(first?.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("Stepper", () => {
  it("marks the current step and announces completed ones", () => {
    render(<Stepper current={1} steps={[{ label: "Scaffold" }, { label: "Color engine" }, { label: "Components" }]} />);
    const items = within(screen.getByRole("list", { name: "Progress" })).getAllByRole("listitem");
    expect(items.map((li) => li.getAttribute("aria-current"))).toEqual([null, "step", null]);
    expect(items[0]?.textContent).toContain("Scaffold, done");
  });
});

it("navigation components have no axe violations", async () => {
  const { container } = render(
    <main>
      <Tabs>
        <TabList aria-label="Docs"><Tab id="a">Overview</Tab><Tab id="b">Props</Tab></TabList>
        <TabPanel id="a">Text</TabPanel>
        <TabPanel id="b">Props</TabPanel>
      </Tabs>
      <SegmentedControl aria-label="Theme" defaultValue="dark">
        <SegmentedItem id="light">Light</SegmentedItem>
        <SegmentedItem id="dark">Dark</SegmentedItem>
      </SegmentedControl>
      <Breadcrumbs><Breadcrumb href="/">Workspace</Breadcrumb><Breadcrumb>Button</Breadcrumb></Breadcrumbs>
      <Pagination page={2} pageCount={12} summary="Page 2 of 12" />
      <Accordion><Collapse title="Question" headingLevel={2}>Answer</Collapse></Accordion>
      <Stepper current={1} steps={[{ label: "One" }, { label: "Two", description: "In progress" }]} />
    </main>,
  );
  await expectNoAxeViolations(container);
});

it("an open dialog has no axe violations", async () => {
  const { baseElement } = render(
    <Dialog isOpen title="Delete this session?" footer={<Button intent="danger">Delete session</Button>}>
      <p>You can't undo this.</p>
    </Dialog>,
  );
  await expectNoAxeViolations(baseElement);
});
