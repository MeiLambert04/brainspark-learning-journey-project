import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { GradeId, L, Lang, StepId } from "@/content/types";
import { bandForGrade } from "@/content/grades";
import { getModule } from "@/content/modules";
import { recordCompletion } from "./activity-portfolio";
import type { AdventureId, AdventureSave } from "./sparkquest";

/** Only show work that belongs to the chosen grade (e.g. hide Kindergarten lessons from Grade 1–12). */
export function belongsToGrade(moduleId: string, grade: GradeId | null): boolean {
  const g = getModule(moduleId)?.grades;
  return !g || !grade || g.includes(grade);
}

type ModuleState = { done: StepId[]; quizScore?: number; reflections?: string[] };
type Activity = { moduleId: string; step: StepId; at: string };
type State = {
  lang: Lang;
  grade: GradeId | null;
  modules: Record<string, ModuleState>;
  activity: Activity[];
  weeklyGoal: number;
  /** Best test score (percent) per exam id. */
  exams: Record<string, number>;
  adventures: Partial<Record<AdventureId, AdventureSave>>;
};

const DEFAULT: State = { lang: "en", grade: null, modules: {}, activity: [], weeklyGoal: 5, exams: {}, adventures: {} };
const KEY = "brainspark-v1";

type Ctx = State & {
  t: (l: L) => string;
  setLang: (l: Lang) => void;
  setGrade: (g: GradeId) => void;
  completeStep: (moduleId: string, step: StepId, extra?: Partial<ModuleState>) => void;
  setWeeklyGoal: (n: number) => void;
  recordExam: (id: string, pct: number) => void;
  saveAdventure: (id: AdventureId, patch: Partial<AdventureSave>) => void;
  reset: () => void;
  hydrated: boolean;
};

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(DEFAULT);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...DEFAULT, ...JSON.parse(raw) });
    } catch {
      /* ignore broken storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  useEffect(() => {
    document.documentElement.dataset["band"] = bandForGrade(state.grade);
    document.documentElement.lang = state.lang;
  }, [state.grade, state.lang]);

  const t = useCallback((l: L) => l[state.lang], [state.lang]);

  const completeStep = useCallback((moduleId: string, step: StepId, extra?: Partial<ModuleState>) => {
    setState((s) => {
      const m = s.modules[moduleId] ?? { done: [] };
      const done = m.done.includes(step) ? m.done : [...m.done, step];
      return {
        ...s,
        modules: { ...s.modules, [moduleId]: { ...m, ...extra, done } },
        activity: recordCompletion(s.activity, { moduleId, step, at: new Date().toISOString() }),
      };
    });
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        modules: Object.fromEntries(Object.entries(state.modules).filter(([id]) => belongsToGrade(id, state.grade))),
        activity: state.activity.filter((a) => belongsToGrade(a.moduleId, state.grade)),
        hydrated,
        t,
        setLang: (lang) => setState((s) => ({ ...s, lang })),
        setGrade: (grade) => setState((s) => ({ ...s, grade })),
        setWeeklyGoal: (weeklyGoal) => setState((s) => ({ ...s, weeklyGoal })),
        completeStep,
        saveAdventure: (id, patch) => setState((s) => ({ ...s, adventures: { ...s.adventures, [id]: { difficulty: "beginner", stage: 0, completed: false, data: {}, ...s.adventures[id], ...patch, updatedAt: new Date().toISOString() } } })),
        recordExam: (id, pct) => setState((s) => ({ ...s, exams: { ...s.exams, [id]: Math.max(pct, s.exams[id] ?? 0) } })),
        reset: () => setState((s) => ({ ...DEFAULT, lang: s.lang })),
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const c = useContext(ProgressContext);
  if (!c) throw new Error("useProgress must be inside ProgressProvider");
  return c;
}
