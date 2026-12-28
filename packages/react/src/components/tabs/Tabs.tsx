import {
  composeRenderProps,
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
  type TabListProps as AriaTabListProps,
  type TabPanelProps as AriaTabPanelProps,
  type TabProps as AriaTabProps,
  type TabsProps as AriaTabsProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { GlidingIndicator } from "../../utils/GlidingIndicator.js";

type Classed<P> = Omit<P, "className"> & { className?: string };

/** Switches between views of the same content. Arrow keys move between tabs. */
export function Tabs({ className, ...rest }: Classed<AriaTabsProps>) {
  return <AriaTabs {...rest} className={cx("vds-tabs", className)} />;
}

/** Holds the `Tab`s. Needs `aria-label`. Scrolls sideways when tabs don't fit. */
export function TabList<T extends object>({ className, ...rest }: Classed<AriaTabListProps<T>>) {
  return <AriaTabList {...rest} className={cx("vds-tabs__list", className)} />;
}

export function Tab({ children, className, ...rest }: Classed<AriaTabProps>) {
  return (
    <AriaTab {...rest} className={cx("vds-tabs__tab", className)}>
      {composeRenderProps(children, (content, { isSelected }) => (
        <>
          {content}
          <GlidingIndicator isSelected={isSelected} className="vds-tabs__indicator" />
        </>
      ))}
    </AriaTab>
  );
}

export function TabPanel({ className, ...rest }: Classed<AriaTabPanelProps>) {
  return <AriaTabPanel {...rest} className={cx("vds-tabs__panel", className)} />;
}

export type { AriaTabsProps as TabsProps, AriaTabProps as TabProps, AriaTabPanelProps as TabPanelProps };
