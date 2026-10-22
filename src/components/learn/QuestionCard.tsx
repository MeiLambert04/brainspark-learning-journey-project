import { useState } from "react";
import type { ChoiceQuestion } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Practice mode: instant feedback, hints, retry until correct. */
export function PracticeQuestion({ q, onCorrect }: { q: ChoiceQuestion; onCorrect: () => void }) {
  const { t } = useProgress();
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const right = checked && pick === q.answer;

  return (
    <div className="animate-pop rounded-3xl border border-border bg-card p-6 shadow-soft">
      <p className="font-display text-2xl font-bold">{t(q.prompt)}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {q.options.map((o, i) => (
          <button
            key={i}
            disabled={right}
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
      {showHint && !right && <p className="mt-3 rounded-2xl bg-accent p-3 text-sm text-accent-foreground">💡 {t(q.hint)}</p>}
      <div className="mt-5 flex gap-3">
        {right ? (
          <button onClick={onCorrect} className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">{t(UI.next)}</button>
        ) : (
          <>
            <button disabled={pick === null} onClick={() => setChecked(true)} className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground disabled:opacity-40">{t(UI.check)}</button>
            <button onClick={() => setShowHint(true)} className="rounded-full border-2 border-border px-5 py-3 font-bold">{t(UI.hint)}</button>
          </>
        )}
      </div>
    </div>
  );
}
