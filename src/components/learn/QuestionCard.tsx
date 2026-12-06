import { useState } from "react";
import type { ChoiceQuestion } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { SparkyCoach, questionSteps } from "./SparkyCoach";
import { questionNarration } from "@/lib/read-aloud";
import { SpeakButton } from "./SpeakButton";
import { cn } from "@/lib/utils";

/** Practice mode: instant feedback, hints, retry until correct. */
export function PracticeQuestion({ q, onCorrect, coach = false }: { q: ChoiceQuestion; onCorrect: () => void; coach?: boolean }) {
  const { t, lang } = useProgress();
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [asked, setAsked] = useState(false);
  const right = checked && pick === q.answer;
  const coaching = (asked && !right) || (coach && checked && !right);

  return (
    <div className="animate-pop rounded-3xl border border-border bg-card p-6 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="min-w-0 flex-1 font-display text-2xl font-bold">{t(q.prompt)}</p>
        <SpeakButton text={questionNarration(q, lang)} />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {q.options.map((o, i) => (
          <button
            key={i}
            aria-pressed={pick === i}
            disabled={right || coaching}
            onClick={() => { setPick(i); setChecked(false); }}
            className={cn(
              "rounded-2xl border-2 px-4 py-4 text-left text-lg font-bold transition-all",
              pick === i ? "border-primary bg-primary/10" : "border-border hover:border-primary/60",
              checked && pick === i && (right ? "border-success bg-success/10" : "border-destructive bg-destructive/10"),
            )}
          >
            {t(o)}
          </button>
        ))}
      </div>
      {checked && (
        <p className={cn("mt-4 font-bold", right ? "text-success" : "text-destructive")}>
          {right ? `${t(UI.correct)} ${t(q.explain)}` : t(UI.notQuite)}
        </p>
      )}
      {showHint && !right && !coaching && <p className="mt-3 rounded-2xl bg-accent p-3 text-sm text-accent-foreground">💡 {t(q.hint)}</p>}
      {coaching && (
        <SparkyCoach prompt={q.prompt} steps={questionSteps(q)}
          finishLabel={{ en: "Back to the question", es: "Volver a la pregunta" }}
          onFinish={() => { setPick(null); setChecked(false); setShowHint(false); setAsked(false); }} />
      )}
      {!coaching && <div className="mt-5 flex gap-3">
        {right ? (
          <button onClick={onCorrect} className="page-action">{t(UI.next)}</button>
        ) : (
          <>
            <button disabled={pick === null} onClick={() => setChecked(true)} className="page-action disabled:opacity-40">{t(UI.check)}</button>
            <button onClick={() => setShowHint(true)} className="rounded-full border-2 border-border px-5 py-3 font-bold">{t(UI.hint)}</button>
            <button onClick={() => setAsked(true)} className="rounded-full border-2 border-border px-5 py-3 font-bold">{t(UI.needHelp)}</button>
          </>
        )}
      </div>}
    </div>
  );
}
