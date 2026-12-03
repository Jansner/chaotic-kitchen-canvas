import { describe, expect, it } from "vitest";
import { getAllWorks, projects } from "./projects";

describe("project visibility", () => {
  it("shows Balance In in the Works listing again", () => {
    expect(getAllWorks().some((project) => project.id === "balance-in")).toBe(true);
  });

  it("keeps only the official trailer as Balance In's video link", () => {
    const balanceIn = projects.find((project) => project.id === "balance-in");
    expect(balanceIn?.videoLinks).toEqual([
      { title: "Official Trailer", url: "https://youtu.be/SiBl7MHmmwk", type: "trailer" }
    ]);
  });

  it("states that other Balance In video material has to be requested", () => {
    const balanceIn = projects.find((project) => project.id === "balance-in");
    expect(balanceIn?.videoNote).toBe("Other video material has to be requested.");
  });
});
