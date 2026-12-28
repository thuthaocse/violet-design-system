import type { ReactNode } from "react";
import {
  Button as AriaButton,
  Disclosure,
  DisclosureGroup,
  DisclosurePanel,
  Heading,
  type DisclosureGroupProps,
  type DisclosureProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";

export interface AccordionProps extends Omit<DisclosureGroupProps, "className"> {
  className?: string;
}

/** A stack of `Collapse` sections. More than one can be open unless `allowsMultipleExpanded={false}`. */
export function Accordion({ allowsMultipleExpanded = true, className, ...rest }: AccordionProps) {
  return <DisclosureGroup {...rest} allowsMultipleExpanded={allowsMultipleExpanded} className={cx("vds-accordion", className)} />;
}

export interface CollapseProps extends Omit<DisclosureProps, "className" | "children"> {
  /** The always-visible heading that toggles the section. */
  title: ReactNode;
  children: ReactNode;
  /** Heading level of the title, to fit the page outline. Defaults to 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

/** A section whose content shows on demand. Works alone or inside `Accordion`. */
export function Collapse({ title, children, headingLevel = 3, className, ...rest }: CollapseProps) {
  return (
    <Disclosure {...rest} className={cx("vds-collapse", className)}>
      <Heading level={headingLevel} className="vds-collapse__heading">
        <AriaButton slot="trigger" className="vds-collapse__trigger">
          <span>{title}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </AriaButton>
      </Heading>
      <DisclosurePanel className="vds-collapse__panel">
        <div className="vds-collapse__content">{children}</div>
      </DisclosurePanel>
    </Disclosure>
  );
}
