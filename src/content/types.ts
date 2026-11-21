export type Lang = "en" | "es";
export type L = { en: string; es: string };

export type BandId = "sprout" | "explorer" | "navigator" | "pro";
export type GradeId = "K" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12";

export type CategoryStatus = "live" | "soon";

export type Category = {
  slug: string;
  icon: string;
  title: L;
  line: L;
  description: L;
  status: CategoryStatus;
  /** Literal Tailwind classes for this category's accent */
  tone: { bg: string; text: string; soft: string };
  moduleIds: string[];
  upcoming: L[];
};

export type ChoiceQuestion = {
  id: string;
  prompt: L;
  options: L[];
  answer: number;
  hint: L;
  explain: L;
  steps?: L[];
};

export type BudgetItem = { id: string; emoji: string; label: L; cost: number; kind: "need" | "want" };

export type LearningModule = {
  id: string;
  category: string;
  bands: BandId[];
  grades?: GradeId[];
  title: L;
  summary: L;
  skills: L[];
  lesson: { emoji: string; title: L; body: L }[];
  practice: ChoiceQuestion[];
  quiz: ChoiceQuestion[];
  game: { type: "budget-builder"; budget: number; items: BudgetItem[]; intro: L } | { type: "challenge"; intro: L; questions: ChoiceQuestion[] };
  reflection: L[];
};

export const STEPS = ["lesson", "practice", "quiz", "game", "reflect"] as const;
export type StepId = (typeof STEPS)[number];
