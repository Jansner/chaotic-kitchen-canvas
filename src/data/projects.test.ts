import { describe, expect, it } from "vitest";
import { getAllWorks, projects } from "./projects";

describe("project visibility", () => {
  it("keeps Balance In in the content data but hides it from the Works listing", () => {
    expect(projects.find((project) => project.id === "balance-in")?.hidden).toBe(true);
    expect(getAllWorks().some((project) => project.id === "balance-in")).toBe(false);
  });
});
