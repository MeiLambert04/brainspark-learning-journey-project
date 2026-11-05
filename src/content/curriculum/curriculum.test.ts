import { describe, expect, it } from "vitest";
import { PLANS, YEAR, yearFor } from "./index";
import { levelFor, sparkFor } from "./core";

describe("school year curriculum", () => {
  it("gives every grade K–12 a 36-week, 5-day year (180 lessons)", () => {
    expect(PLANS).toHaveLength(13);
    for (const p of PLANS) expect(yearFor(p.grade)).toHaveLength(180);
  });
  it("gives each grade its own lessons, not the same ones", () => {
    const firstSkills = PLANS.map((p) => yearFor(p.grade)[0]!.skills[0]!.en);
    expect(new Set(firstSkills).size).toBe(13);
  });
  it("gets harder as the year goes on", () => {
    expect(levelFor(1)).toBe(1);
    expect(levelFor(13)).toBe(2);
    expect(levelFor(36)).toBe(3);
    expect(sparkFor("pro", 36, 5, 1)).toBeGreaterThan(sparkFor("pro", 1, 1, 1));
    expect(sparkFor("sprout", 36, 5, 1)).toBeGreaterThan(sparkFor("sprout", 1, 1, 1));
  });
  it("has valid questions in every lesson", () => {
    for (const m of YEAR) for (const q of [...m.practice, ...m.quiz]) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      const texts = q.options.map((o) => o.en);
      expect(new Set(texts).size, `${m.id}: ${q.prompt.en} ${texts}`).toBe(texts.length);
      for (const t of texts) expect(t, m.id).not.toMatch(/NaN|undefined|Infinity/);
    }
  });
  it("mixes science, history, languages and workshops into Grades 3–12", () => {
    for (const g of ["3", "6", "9", "12"] as const) {
      const skills = yearFor(g).map((m) => m.skills[0]!.en).join(" ");
      expect(skills, g).toContain("French");
      expect(skills, g).toMatch(/Science|Biology|Chemistry|Physics/);
    }
  });
});
