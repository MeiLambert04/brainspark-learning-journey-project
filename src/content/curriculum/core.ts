import type { BandId, ChoiceQuestion, GradeId, L, LearningModule } from "../types";
import { bandForGrade } from "../grades";
import { schoolChallenge as challengeProblem } from "./school-challenge";

export const l = (en: string, es: string): L => ({ en, es });

export type RawQ = { prompt: L; options: L[]; answer: number; explain: L; steps?: L[] };

export type Unit = {
  emoji: string;
  skill: L;
  idea: L;
  example: (n: number) => L;
  /** Builds 5 (or more) questions for one day. n is the day's "spark number" (2–9). */
  make: (n: number) => RawQ[];
};

export type GradePlan = {
  grade: GradeId;
  emoji: string;
  theme: L;
  themeLine: L;
  units: Unit[];
};

export const WEEKS_PER_YEAR = 36;

/* ---------- deterministic helpers: the same day always builds the same lesson ---------- */

/** Deterministic pseudo-random integer in [lo, hi] from a seed. */
export function v(seed: number, lo: number, hi: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return lo + Math.floor((x - Math.floor(x)) * (hi - lo + 1));
}

/** Multiple choice: the correct answer is placed at a slot that varies with the seed. */
export function mc(prompt: L, correct: L, wrong: L[], explain: L, seed: number): RawQ {
  const options = [...wrong];
  const idx = ((seed % (wrong.length + 1)) + (wrong.length + 1)) % (wrong.length + 1);
  options.splice(idx, 0, correct);
  return { prompt, options, answer: idx, explain };
}

/** Numeric multiple choice with two built-in distractors near the answer. */
export function numQ(prompt: L, answer: number, seed: number, explain: L, extras: number[] = [], allowNegative = false): RawQ {
  const pool = [...extras, answer + 1, answer - 1, answer + 2];
  const wrong = [...new Set(pool)]
    .filter((x) => Number.isFinite(x) && x !== answer && (allowNegative || x >= 0))
    .slice(0, 2)
    .map((x) => l(String(x), String(x)));
  return mc(prompt, l(String(answer), String(answer)), wrong, explain, seed);
}

const REFLECTIONS: Record<BandId, L[]> = {
  sprout: [
    l("Where did you count or sort things today?", "¿Dónde contaste o clasificaste cosas hoy?"),
    l("Which game or example was the most fun, and why?", "¿Cuál juego o ejemplo fue el más divertido y por qué?"),
    l("Teach one thing you learned to a grown-up or a toy.", "Enséñale una cosa que aprendiste a un adulto o a un juguete."),
  ],
  explorer: [
    l("Where could you use this idea outside school?", "¿Dónde podrías usar esta idea fuera de la escuela?"),
    l("Describe one problem you solved and how you did it.", "Describe un problema que resolviste y cómo lo hiciste."),
    l("What would you like to get faster at, and how will you practice?", "¿En qué te gustaría ser más rápido y cómo practicarás?"),
  ],
  navigator: [
    l("Where does this idea show up in real life?", "¿Dónde aparece esta idea en la vida real?"),
    l("Explain your strategy in your own words.", "Explica tu estrategia con tus propias palabras."),
    l("What question do you still have about this topic?", "¿Qué pregunta tienes todavía sobre este tema?"),
  ],
  pro: [
    l("Where could this model or method be useful to you?", "¿Dónde podría serte útil este modelo o método?"),
    l("What assumptions does this idea rely on, and when do they fail?", "¿De qué supuestos parte esta idea y cuándo fallan?"),
    l("How would you teach this to someone a year younger?", "¿Cómo se lo explicarías a alguien un año menor?"),
  ],
};

const FOCUS = [
  { en: "Explore the idea", es: "Explora la idea" },
  { en: "Try it out", es: "Pruébalo" },
  { en: "Spot the pattern", es: "Descubre el patrón" },
  { en: "Story problems", es: "Problemas con historias" },
  { en: "Show what you know", es: "Demuestra lo que sabes" },
];

const THINK: Record<BandId, L> = {
  sprout: l("Say each step out loud and use your fingers or small objects to help. Check your answer by counting again.", "Di cada paso en voz alta y usa tus dedos u objetos pequeños para ayudarte. Comprueba tu respuesta contando otra vez."),
  explorer: l("Explain each step in your own words. Check your answer with the example, then try the practice questions.", "Explica cada paso con tus palabras. Comprueba tu respuesta con el ejemplo y luego intenta las preguntas de práctica."),
  navigator: l("Work through the example step by step, then predict the answer before you check it.", "Trabaja el ejemplo paso a paso y predice la respuesta antes de comprobarla."),
  pro: l("Work the example on paper first, then check your reasoning — not just the final answer.", "Resuelve el ejemplo en papel primero y revisa tu razonamiento, no solo el resultado final."),
};

/** Difficulty level 1–3: each third of the year is harder than the last. */
export function levelFor(week: number): 1 | 2 | 3 {
  return week <= 12 ? 1 : week <= 24 ? 2 : 3;
}

/** The day's "spark number" grows through the year and through the week, so lessons get harder. */
export function sparkFor(band: BandId, week: number, day: number, seed: number): number {
  const max = band === "sprout" ? 9 : band === "explorer" ? 14 : 20;
  const progress = ((week - 1) * 5 + (day - 1)) / (WEEKS_PER_YEAR * 5 - 1); // 0 → 1
  const lo = Math.round(2 + progress * (max - 4));
  return v(seed + 5, lo, Math.min(max, lo + 2));
}

function hash(grade: GradeId, week: number, day: number): number {
  return week * 31 + day * 7 + (grade.charCodeAt(0) + grade.length * 100) * 101;
}

const toChoice = (q: RawQ, id: string): ChoiceQuestion => ({
  ...q, id, hint: q.steps?.[0] ?? q.explain,
});

function schoolChallenge(grade: GradeId, seed: number, week: number): RawQ {
  const { prompt, answer, wrong, steps } = challengeProblem(grade, seed, week);
  return { ...numQ(prompt, answer, seed, l(`${steps[1]!.en} The answer is ${answer}.`, `${steps[1]!.es} La respuesta es ${answer}.`), wrong, true), steps };
}

function buildModule(plan: GradePlan, unit: Unit, prev: Unit, week: number, day: number, band: BandId): LearningModule {
  const seed = hash(plan.grade, week, day);
  const level = levelFor(week);
  const n = sparkFor(band, week, day, seed);
  const id = `school-${plan.grade.toLowerCase()}-w${String(week).padStart(2, "0")}d${day}`;
  const focus = FOCUS[day - 1]!;
  const qs = unit.make(n);
  const review = prev.make(n + 11).slice(0, 1);
  const extension = schoolChallenge(plan.grade, n, week);
  const warmup = [...qs.slice(0, 2), qs[day % 3 + 2]!];
  const practice = (plan.grade === "12" && week === 1 ? [extension, ...warmup] : [...warmup, extension])
    .map((q, i) => toChoice(q, `${id}-p${i + 1}`));
  // Quiz uses a harder spark number than practice, plus review from the last unit.
  const hard = unit.make(n + (band === "sprout" ? 1 : 4));
  const quiz = [...hard.slice(2, 5), ...review, schoolChallenge(plan.grade, n + 4, week)]
    .map((q, i) => toChoice(q, `${id}-q${i + 1}`));
  const gameQuestions = [...unit.make(n + 2).slice(1, 5), schoolChallenge(plan.grade, n + 3, week)]
    .map((q, i) => toChoice(q, `${id}-g${i + 1}`));
  return {
    id,
    category: "school",
    bands: [band],
    grades: [plan.grade],
    title: l(`${unit.skill.en} · Level ${level} (Week ${week}, Day ${day})`, `${unit.skill.es} · Nivel ${level} (Semana ${week}, Día ${day})`),
    summary: l(`Level ${level} · ${focus.en} · Week ${week} of ${WEEKS_PER_YEAR}`, `Nivel ${level} · ${focus.es} · Semana ${week} de ${WEEKS_PER_YEAR}`),
    skills: [unit.skill],
    lesson: [
      { emoji: unit.emoji, title: unit.skill, body: unit.idea },
      { emoji: "🔎", title: l("A worked example", "Un ejemplo resuelto"), body: unit.example(n) },
      { emoji: "🌱", title: l("Think it through", "Razona paso a paso"), body: THINK[band] },
    ],
    practice,
    quiz,
    game: { type: "challenge", intro: l("Solve each challenge and explain your thinking before checking.", "Resuelve cada reto y explica tu razonamiento antes de comprobar."), questions: gameQuestions },
    reflection: REFLECTIONS[band],
  };
}

/** Builds the full school year for one grade: 36 weeks × 5 lessons. */
export function buildYear(plan: GradePlan): LearningModule[] {
  const band = bandForGrade(plan.grade);
  const mods: LearningModule[] = [];
  for (let week = 1; week <= WEEKS_PER_YEAR; week++) {
    const per = Math.max(1, Math.floor(WEEKS_PER_YEAR / plan.units.length));
    const ui = Math.floor((week - 1) / per) % plan.units.length;
    const unit = plan.units[ui]!;
    const prev = plan.units[(ui - 1 + plan.units.length) % plan.units.length]!;
    for (let day = 1; day <= 5; day++) mods.push(buildModule(plan, unit, prev, week, day, band));
  }
  return mods;
}
