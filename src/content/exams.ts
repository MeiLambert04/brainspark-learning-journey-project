import type { ChoiceQuestion, GradeId, L } from "./types";
import { yearFor } from "./curriculum";
import { GRADES } from "./grades";

export type Exam = {
  id: string;
  grade: GradeId;
  kind: "unit" | "final";
  title: L;
  /** Weeks covered (inclusive). */
  from: number;
  to: number;
  passPercent: number;
  questions: ChoiceQuestion[];
};

/** A unit test every 6 weeks, then the big end-of-year test. */
export const UNIT_TEST_WEEKS = [6, 12, 18, 24, 30];
export const UNIT_PASS = 70;
export const FINAL_PASS = 80;

function pick(qs: ChoiceQuestion[], count: number): ChoiceQuestion[] {
  if (qs.length <= count) return qs;
  const step = qs.length / count;
  return Array.from({ length: count }, (_, i) => qs[Math.floor(i * step + step / 2)]!);
}

export function examsFor(grade: GradeId): Exam[] {
  const year = yearFor(grade);
  const quizBetween = (from: number, to: number) => year.slice((from - 1) * 5, to * 5).flatMap((m) => m.quiz);
  const units: Exam[] = UNIT_TEST_WEEKS.map((to, i) => {
    const from = to - 5;
    return {
      id: `${grade.toLowerCase()}-unit${i + 1}`,
      grade, kind: "unit", from, to, passPercent: UNIT_PASS,
      title: { en: `Unit Test ${i + 1} (Weeks ${from}–${to})`, es: `Examen de unidad ${i + 1} (Semanas ${from}–${to})` },
      questions: pick(quizBetween(from, to), 10).map((q, k) => ({ ...q, id: `${grade}-u${i + 1}-${k}` })),
    };
  });
  const final: Exam = {
    id: `${grade.toLowerCase()}-final`,
    grade, kind: "final", from: 1, to: 36, passPercent: FINAL_PASS,
    title: { en: "Big End-of-Year Test", es: "Gran examen de fin de año" },
    questions: pick(quizBetween(1, 36), 20).map((q, k) => ({ ...q, id: `${grade}-f-${k}` })),
  };
  return [...units, final];
}

export function getExam(id: string): Exam | undefined {
  const g = GRADES.find((x) => id.startsWith(`${x.id.toLowerCase()}-`) && /^(unit\d|final)$/.test(id.slice(x.id.length + 1)));
  return g ? examsFor(g.id).find((e) => e.id === id) : undefined;
}

export function percent(questions: ChoiceQuestion[], answers: (number | null)[]): number {
  const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  return Math.round((correct / Math.max(1, questions.length)) * 100);
}

/** The final unlocks only after every unit test of that grade is passed. */
export function finalUnlocked(grade: GradeId, results: Record<string, number>): boolean {
  return examsFor(grade).filter((e) => e.kind === "unit").every((e) => (results[e.id] ?? 0) >= e.passPercent);
}

/** Passing the final moves the student to the next grade (Grade 12 graduates and stays). */
export function nextGrade(grade: GradeId): GradeId | null {
  const i = GRADES.findIndex((g) => g.id === grade);
  return GRADES[i + 1]?.id ?? null;
}
