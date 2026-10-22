import { BANDS, GRADES } from "@/content/grades";
import type { BandId, GradeId } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function GradePicker({ onPick }: { onPick?: (g: GradeId) => void }) {
  const { t, grade, setGrade } = useProgress();
  const bands = Object.keys(BANDS) as BandId[];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {bands.map((b) => (
        <div key={b} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-2xl" aria-hidden>{BANDS[b].emoji}</span>
            <div>
              <p className="font-display text-lg font-bold leading-tight">{t(BANDS[b].name)}</p>
              <p className="text-xs text-muted-foreground">{t(BANDS[b].range)}</p>
            </div>
          </div>
          <p className="mb-4 text-sm text-muted-foreground">{t(BANDS[b].vibe)}</p>
          <div className="flex flex-wrap gap-2">
            {GRADES.filter((g) => g.band === b).map((g) => (
              <button
                key={g.id}
                onClick={() => {
                  setGrade(g.id);
                  onPick?.(g.id);
                }}
                aria-pressed={grade === g.id}
                aria-label={t(g.label)}
                className={cn(
                  "grid size-12 place-items-center rounded-2xl border-2 font-display text-lg font-bold transition-all",
                  grade === g.id
                    ? "border-primary bg-primary text-primary-foreground shadow-pop"
                    : "border-border bg-background hover:-translate-y-0.5 hover:border-primary",
                )}
              >
                {g.id}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
