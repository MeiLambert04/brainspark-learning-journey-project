import { getModule } from "@/content/modules";
import { STEPS, type GradeId, type StepId } from "@/content/types";

export type Completion = { moduleId: string; step: StepId; at: string };
export type SavedModule = { done: StepId[]; quizScore?: number };

/** One saved completion per activity; repeats refresh its date, never its count. */
export function recordCompletion(activity: Completion[], entry: Completion): Completion[] {
  return [entry, ...activity.filter((a) => a.moduleId !== entry.moduleId || a.step !== entry.step)];
}

export function portfolioRows(modules: Record<string, SavedModule>, activity: Completion[]) {
  return Object.entries(modules).flatMap(([id, state]) => {
    const module = getModule(id);
    if (!module) return [];
    return STEPS.filter((step) => state.done.includes(step)).map((step) => {
      const at = activity.filter((a) => a.moduleId === id && a.step === step)
        .map((a) => a.at).sort().at(-1) ?? null;
      const score = step === "quiz" && state.quizScore != null
        ? Math.round(state.quizScore / Math.max(1, module.quiz.length) * 100) : null;
      return { id: `${id}:${step}`, module, step, at, score, subject: module.skills[0] ?? module.title };
    });
  }).sort((a, b) => (b.at ?? "").localeCompare(a.at ?? "") || a.id.localeCompare(b.id));
}

export type PortfolioRow = ReturnType<typeof portfolioRows>[number];
export type PortfolioFilters = { subject: string; step: string; date: string; grade: string };

export function filterPortfolio(rows: PortfolioRow[], filters: PortfolioFilters, now: number) {
  return rows.filter((row) => {
    if (filters.subject !== "all" && row.subject.en !== filters.subject) return false;
    if (filters.step !== "all" && row.step !== filters.step) return false;
    if (filters.grade === "shared" && row.module.grades) return false;
    if (filters.grade !== "all" && filters.grade !== "shared" && !row.module.grades?.includes(filters.grade as GradeId)) return false;
    if (filters.date !== "all") {
      if (!row.at) return false;
      const age = now - new Date(row.at).getTime();
      if (!Number.isFinite(age) || age < 0 || age > Number(filters.date) * 864e5) return false;
    }
    return true;
  });
}

export function portfolioStats(rows: PortfolioRow[], modules: Record<string, SavedModule>) {
  const quizzes = rows.filter((r) => r.score != null);
  const average = quizzes.length ? Math.round(quizzes.reduce((sum, r) => sum + (r.score ?? 0), 0) / quizzes.length) : null;
  const achievements = new Set(rows.filter((r) => STEPS.every((step) => modules[r.module.id]?.done.includes(step))).map((r) => r.module.id)).size;
  return { total: rows.length, average, achievements };
}