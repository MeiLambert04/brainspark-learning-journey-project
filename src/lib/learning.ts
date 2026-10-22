import type { BudgetItem, ChoiceQuestion, StepId } from "@/content/types";
import { STEPS } from "@/content/types";

export function scoreQuiz(questions: ChoiceQuestion[], answers: (number | null)[]) {
  const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  return { correct, total: questions.length, passed: correct / Math.max(1, questions.length) >= 0.6 };
}

export function evaluateBudget(items: BudgetItem[], picked: string[], budget: number) {
  const chosen = items.filter((i) => picked.includes(i.id));
  const spent = chosen.reduce((s, i) => s + i.cost, 0);
  const needs = items.filter((i) => i.kind === "need");
  const needsCovered = needs.every((n) => picked.includes(n.id));
  const overBudget = spent > budget;
  return { spent, left: budget - spent, needsCovered, overBudget, success: needsCovered && !overBudget };
}

export function moduleProgress(done: StepId[]) {
  const unique = STEPS.filter((s) => done.includes(s));
  return { done: unique.length, total: STEPS.length, percent: Math.round((unique.length / STEPS.length) * 100) };
}

export function nextStep(done: StepId[]): StepId | null {
  return STEPS.find((s) => !done.includes(s)) ?? null;
}
