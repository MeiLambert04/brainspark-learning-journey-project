import { describe, expect, it } from "vitest";
import { dashboardNext } from "./dashboard-next";
import { STEPS } from "@/content/types";

describe("dashboard Next steps", () => {
  it("lists the most recently worked-on lesson by date, not module order", () => {
    const result = dashboardNext("3", [
      { moduleId: "school-3-w01d1", at: "2026-12-01T12:00:00Z" },
      { moduleId: "school-3-w02d3", at: "2026-12-02T12:00:00Z" },
    ], {});
    expect(result.latest?.id).toBe("school-3-w02d3");
    expect(result.following?.id).toBe("school-3-w02d4");
  });
  it("skips completed lessons and does not repeat the latest lesson", () => {
    const result = dashboardNext("12", [
      { moduleId: "school-12-w01d1", at: "2026-12-02T12:00:00Z" },
    ], { "school-12-w01d2": { done: [...STEPS] } });
    expect(result.latest?.id).toBe("school-12-w01d1");
    expect(result.following?.id).toBe("school-12-w01d3");
  });
  it("excludes Kindergarten work from Grades 1–12", () => {
    const result = dashboardNext("1", [
      { moduleId: "school-k-w01d1", at: "2026-12-02T12:00:00Z" },
    ], {});
    expect(result.latest).toBeUndefined();
    expect(result.following?.id).toBe("school-1-w01d1");
  });
  it("starts at the first incomplete plan lesson when latest work is outside School", () => {
    const result = dashboardNext("3", [
      { moduleId: "money-basics", at: "2026-12-02T12:00:00Z" },
    ], { "school-3-w01d1": { done: [...STEPS] } });
    expect(result.following?.id).toBe("school-3-w01d2");
  });
  it("offers no plan lesson without a selected grade", () => {
    expect(dashboardNext(null, [], {}).following).toBeUndefined();
  });
});