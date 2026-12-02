import { describe, expect, it } from "vitest";
import { STEPS } from "@/content/types";
import { filterPortfolio, portfolioRows, portfolioStats, recordCompletion, type Completion } from "./activity-portfolio";

const first = "school-3-w01d1";
const second = "school-3-w01d2";
const now = Date.parse("2026-12-02T12:00:00Z");
const all = { subject: "all", step: "all", date: "all", grade: "all" };

describe("Completed Activities portfolio", () => {
  it("prevents duplicate completion records when an activity is repeated", () => {
    const original: Completion = { moduleId: first, step: "lesson", at: "2026-12-01T12:00:00Z" };
    const updated = recordCompletion([original, original], { ...original, at: "2026-12-02T12:00:00Z" });
    expect(updated).toEqual([{ ...original, at: "2026-12-02T12:00:00Z" }]);
  });
  it("retains history beyond 50 completed activities", () => {
    const history: Completion[] = Array.from({ length: 50 }, (_, i) => ({ moduleId: `saved-${i}`, step: "lesson", at: "2026-12-01T12:00:00Z" }));
    const updated = recordCompletion(history, { moduleId: first, step: "quiz", at: "2026-12-02T12:00:00Z" });
    expect(updated).toHaveLength(51);
    expect(updated.at(-1)?.moduleId).toBe("saved-49");
  });
  it("derives unique completed activities from saved steps and puts the newest first", () => {
    const rows = portfolioRows({ [first]: { done: ["lesson", "lesson", "quiz"], quizScore: 4 } }, [
      { moduleId: first, step: "lesson", at: "2026-12-01T12:00:00Z" },
      { moduleId: first, step: "quiz", at: "2026-12-02T12:00:00Z" },
    ]);
    expect(rows).toHaveLength(2);
    expect(rows[0]?.step).toBe("quiz");
    expect(rows[0]?.score).toBe(80);
    expect(rows[1]?.score).toBeNull();
  });
  it("calculates total, average quiz score and completed-journey achievements from real work", () => {
    const modules = { [first]: { done: [...STEPS], quizScore: 4 }, [second]: { done: ["quiz" as const], quizScore: 3 } };
    expect(portfolioStats(portfolioRows(modules, []), modules)).toEqual({ total: 6, average: 70, achievements: 1 });
    expect(portfolioStats([], {})).toEqual({ total: 0, average: null, achievements: 0 });
  });
  it("filters by actual subject", () => {
    const rows = portfolioRows({ [first]: { done: ["lesson"] } }, []);
    const subject = rows[0]?.subject.en;
    if (!subject) throw new Error("Missing subject");
    expect(filterPortfolio(rows, { ...all, subject }, now)).toHaveLength(1);
    expect(filterPortfolio(rows, { ...all, subject: "not this subject" }, now)).toHaveLength(0);
  });
  it("filters by activity type", () => {
    const rows = portfolioRows({ [first]: { done: ["lesson", "quiz"] } }, []);
    expect(filterPortfolio(rows, { ...all, step: "quiz" }, now).map((r) => r.step)).toEqual(["quiz"]);
  });
  it("filters by date and leaves undated legacy records visible under All", () => {
    const rows = portfolioRows({ [first]: { done: ["lesson", "quiz", "game"] } }, [
      { moduleId: first, step: "lesson", at: "2026-12-01T12:00:00Z" },
      { moduleId: first, step: "quiz", at: "2026-11-20T12:00:00Z" },
    ]);
    expect(filterPortfolio(rows, { ...all, date: "7" }, now).map((r) => r.step)).toEqual(["lesson"]);
    expect(filterPortfolio(rows, { ...all, date: "30" }, now)).toHaveLength(2);
    expect(filterPortfolio(rows, all, now)).toHaveLength(3);
  });
  it("filters grade-specific and shared modules independently", () => {
    const rows = portfolioRows({ [first]: { done: ["lesson"] }, "money-basics": { done: ["game"] } }, []);
    expect(filterPortfolio(rows, { ...all, grade: "3" }, now).map((r) => r.module.id)).toEqual([first]);
    expect(filterPortfolio(rows, { ...all, grade: "12" }, now)).toHaveLength(0);
    expect(filterPortfolio(rows, { ...all, grade: "shared" }, now).map((r) => r.module.id)).toEqual(["money-basics"]);
  });
  it("records activities from every live learning section without fabricated entries", () => {
    const modules = Object.fromEntries(["school-3-w01d1", "game-logic-maze", "studio-art", "nature-biology-1", "future-careers", "innovation-coding", "money-basics"].map((id) => [id, { done: ["lesson" as const] }]));
    expect(portfolioRows(modules, [])).toHaveLength(7);
  });
});