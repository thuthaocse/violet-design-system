import { axe } from "jest-axe";
import { expect } from "vitest";

/** Fails with the rule ids and targets of every axe violation in `container`. */
export async function expectNoAxeViolations(container: Element): Promise<void> {
  const { violations } = await axe(container);
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}
