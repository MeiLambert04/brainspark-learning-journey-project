import { yearFor } from "./curriculum";
import { WEEKS_PER_YEAR } from "./curriculum/core";
import { getExam } from "./exams";
import { GRADES } from "./grades";
import type { GradeId } from "./types";

export const WEEKLY_QUIZ_PASS = 60;
export const weeklyQuizId = (grade: GradeId, week: number) => `${grade.toLowerCase()}-week${week}`;

export function getSchoolAssessment(id: string) {
  const match = /^(k|[1-9]|1[0-2])-week([1-9]\d?)$/.exec(id);
  if (!match) return getExam(id);
  const grade = GRADES.find(({ id: gradeId }) => gradeId.toLowerCase() === match[1])?.id;
  const week = Number(match[2]);
  if (!grade || week > WEEKS_PER_YEAR) return undefined;

  const days = yearFor(grade).slice((week - 1) * 5, week * 5);
  const questions = days.flatMap((day, index) => [day.quiz[index % 3]!, day.quiz.at(-1)!]);
  return {
    id,
    grade,
    kind: "weekly" as const,
    passPercent: WEEKLY_QUIZ_PASS,
    title: { en: `Week ${week} quiz`, es: `Prueba de la semana ${week}` },
    questions,
  };
}
