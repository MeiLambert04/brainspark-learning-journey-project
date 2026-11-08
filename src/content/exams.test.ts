import { describe, expect, it } from "vitest";
import { examsFor, finalUnlocked, getExam, nextGrade, percent, FINAL_PASS } from "./exams";

describe("exams", () => {
  it("every grade has 5 unit tests and one final", () => {
    const e = examsFor("4");
    expect(e.filter((x) => x.kind === "unit")).toHaveLength(5);
    expect(e.find((x) => x.kind === "final")!.questions).toHaveLength(20);
    expect(getExam("k-final")?.grade).toBe("K");
    expect(getExam("12-unit3")?.grade).toBe("12");
  });
  it("final needs 80% and all unit tests passed", () => {
    expect(FINAL_PASS).toBe(80);
    const units = examsFor("3").filter((x) => x.kind === "unit");
    expect(finalUnlocked("3", {})).toBe(false);
    expect(finalUnlocked("3", Object.fromEntries(units.map((u) => [u.id, 70])))).toBe(true);
    expect(finalUnlocked("3", Object.fromEntries(units.map((u, i) => [u.id, i === 0 ? 60 : 90])))).toBe(false);
  });
  it("passing moves to the next grade", () => {
    expect(nextGrade("K")).toBe("1");
    expect(nextGrade("11")).toBe("12");
    expect(nextGrade("12")).toBe(null);
  });
  it("scores percent", () => {
    const q = examsFor("5")[0]!.questions;
    expect(percent(q, q.map((x) => x.answer))).toBe(100);
  });
});
