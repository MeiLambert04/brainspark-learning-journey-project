import { describe, expect, it } from "vitest";
import { evaluateBudget, moduleProgress, nextStep, scoreQuiz } from "./learning";
import { moneyBasics } from "@/content/modules/money-basics";

describe("quiz scoring", () => {
  it("passes at 3 of 5 correct", () => {
    const q = moneyBasics.quiz;
    const r = scoreQuiz(q, [q[0]!.answer, q[1]!.answer, q[2]!.answer, null, null]);
    expect(r).toEqual({ correct: 3, total: 5, passed: true });
  });
  it("fails at 2 of 5", () => {
    const q = moneyBasics.quiz;
    expect(scoreQuiz(q, [q[0]!.answer, q[1]!.answer, null, null, null]).passed).toBe(false);
  });
});

describe("budget game", () => {
  const { items, budget } = moneyBasics.game;
  it("succeeds when all needs fit within 20 coins", () => {
    const r = evaluateBudget(items, ["lunch", "notebook", "bus", "ice"], budget);
    expect(r).toMatchObject({ spent: 17, left: 3, success: true });
  });
  it("fails when a need is missing", () => {
    expect(evaluateBudget(items, ["lunch", "bus", "game"], budget).success).toBe(false);
  });
  it("fails when over budget", () => {
    const r = evaluateBudget(items, ["lunch", "notebook", "bus", "game"], budget);
    expect(r.overBudget).toBe(true);
  });
});

describe("progress", () => {
  it("counts unique steps out of 5", () => {
    expect(moduleProgress(["lesson", "lesson", "quiz"]).percent).toBe(40);
    expect(nextStep(["lesson"])).toBe("practice");
    expect(nextStep(["lesson", "practice", "quiz", "game", "reflect"])).toBeNull();
  });
});
