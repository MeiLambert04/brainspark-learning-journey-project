import { yearFor } from "@/content/curriculum";
import { getModule } from "@/content/modules";
import type { GradeId, StepId } from "@/content/types";
import { nextStep } from "./learning";

/** Resume recent saved work, then follow the selected grade's year-plan order. */
export function dashboardNext(
  grade: GradeId | null,
  activity: readonly { moduleId: string; at: string }[],
  modules: Record<string, { done: StepId[] }>,
) {
  const latest = [...activity]
    .sort((a, b) => b.at.localeCompare(a.at))
    .map((a) => getModule(a.moduleId))
    .find((m) => m && (!m.grades || (grade && m.grades.includes(grade))));
  const plan = grade ? yearFor(grade) : [];
  const anchor = latest ? plan.findIndex((m) => m.id === latest.id) : -1;
  const candidates = anchor < 0 ? plan : [...plan.slice(anchor + 1), ...plan.slice(0, anchor)];
  const following = candidates.find((m) => m.id !== latest?.id && nextStep(modules[m.id]?.done ?? []));
  return { latest, following };
}