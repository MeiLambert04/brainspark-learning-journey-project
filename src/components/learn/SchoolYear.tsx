import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { planFor, yearFor } from "@/content/curriculum";
import { WEEKS_PER_YEAR } from "@/content/curriculum/core";
import { GRADES } from "@/content/grades";
import { useProgress } from "@/lib/progress";
import { moduleProgress } from "@/lib/learning";
import { cn } from "@/lib/utils";

const DAYS = [
  { en: "Mon", es: "Lun" },
  { en: "Tue", es: "Mar" },
  { en: "Wed", es: "Mié" },
  { en: "Thu", es: "Jue" },
  { en: "Fri", es: "Vie" },
];

export function SchoolYear() {
  const { t, grade, modules } = useProgress();
  const [week, setWeek] = useState(1);
  const plan = planFor(grade);
  if (!grade || !plan) {
    return (
      <section className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-soft">
        <p className="font-semibold">{t({ en: "Pick your grade to see your full school year of lessons.", es: "Elige tu grado para ver tu año escolar completo de lecciones." })}</p>
        <Link to="/grades" className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
          {t({ en: "Pick a grade", es: "Elegir grado" })}
        </Link>
      </section>
    );
  }
  const g = GRADES.find((x) => x.id === grade)!;
  const year = yearFor(grade);
  const days = year.slice((week - 1) * 5, week * 5);
  return (
    <section className="mt-10">
      <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground">
        <p className="text-xs font-bold uppercase opacity-80">{t(g.label)} · {year.length} {t({ en: "lessons", es: "lecciones" })}</p>
        <h2 className="mt-1 text-2xl font-bold">{plan.emoji} {t(plan.theme)}</h2>
        <p className="mt-1 opacity-90">{t(plan.themeLine)}</p>
      </div>
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Weeks">
        {Array.from({ length: WEEKS_PER_YEAR }, (_, i) => i + 1).map((w) => {
          const done = year.slice((w - 1) * 5, w * 5).every((m) => moduleProgress(modules[m.id]?.done ?? []).percent === 100);
          return (
            <button
              key={w}
              onClick={() => setWeek(w)}
              aria-pressed={week === w}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold",
                week === w ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
                done && week !== w && "border-secondary text-secondary",
              )}
            >
              {t({ en: "Week", es: "Semana" })} {w}
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {days.map((m, i) => {
          const p = moduleProgress(modules[m.id]?.done ?? []);
          return (
            <Link key={m.id} to="/learn/$module" params={{ module: m.id }} className="card-lift flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 shadow-soft">
              <span className="flex items-center justify-between text-xs font-bold uppercase text-muted-foreground">
                {t(DAYS[i]!)} {p.percent === 100 && <CheckCircle2 className="size-4 text-secondary" />}
              </span>
              <span className="text-2xl" aria-hidden>{m.lesson[0]?.emoji}</span>
              <span className="font-bold leading-tight">{t(m.skills[0]!)}</span>
              <span className="text-xs text-muted-foreground">{t(m.summary)}</span>
              {p.percent > 0 && p.percent < 100 && <span className="text-xs font-bold text-primary">{p.percent}%</span>}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
