import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "./Icon.js";

describe("Icon", () => {
  it("hides decorative icons from assistive tech", () => {
    const { container } = render(<Icon><svg viewBox="0 0 24 24" /></Icon>);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("names meaningful icons as images", () => {
    render(<Icon label="Warning"><svg viewBox="0 0 24 24" /></Icon>);
    expect(screen.getByRole("img", { name: "Warning" })).toBeTruthy();
  });
});
