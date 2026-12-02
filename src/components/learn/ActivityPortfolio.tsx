import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, ClipboardCheck, Medal, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GRADES } from "@/content/grades";
import { CATEGORIES } from "@/content/categories";
import { STEPS, type L } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { STEP_LABELS } from "@/lib/i18n";
import { filterPortfolio, portfolioRows, portfolioStats, type PortfolioFilters } from "@/lib/activity-portfolio";

const ALL: PortfolioFilters = { subject: "all", step: "all", date: "all", grade: "all" };
const PAGE_SIZE = 8;

export function ActivityPortfolio() {
  const { modules, activity, t, lang, hydrated } = useProgress();
  const [filters, setFilters] = useState<PortfolioFilters>(ALL);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const rows = portfolioRows(modules, activity);
  const stats = portfolioStats(rows, modules);
  const filtered = filterPortfolio(rows, filters, hydrated ? Date.now() : 0);
  const subjects = [...new Map(rows.map((r) => [r.subject.en, r.subject])).values()];
  const grades = GRADES.filter((g) => rows.some((r) => r.module.grades?.includes(g.id)));
  const update = (key: keyof PortfolioFilters, value: string) => {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setVisible(PAGE_SIZE);
  };
  const reset = () => { setFilters(ALL); setVisible(PAGE_SIZE); };
  const controls: { key: keyof PortfolioFilters; label: L; options: { value: string; label: L }[] }[] = [
    { key: "subject", label: { en: "Subject", es: "Tema" }, options: subjects.map((label) => ({ value: label.en, label })) },
    { key: "step", label: { en: "Activity type", es: "Tipo de actividad" }, options: STEPS.map((step) => ({ value: step, label: STEP_LABELS[step] })) },
    { key: "date", label: { en: "Date", es: "Fecha" }, options: [
      { value: "7", label: { en: "Last 7 days", es: "Últimos 7 días" } },
      { value: "30", label: { en: "Last 30 days", es: "Últimos 30 días" } },
      { value: "365", label: { en: "Last year", es: "Último año" } },
    ] },
    { key: "grade", label: { en: "Grade level", es: "Grado" }, options: [
      ...grades.map((g) => ({ value: g.id, label: g.label })),
      ...(rows.some((r) => !r.module.grades) ? [{ value: "shared", label: { en: "All-grade activities", es: "Actividades para todos los grados" } }] : []),
    ] },
  ];

  return (
    <section className="mt-8 border-t border-border pt-8" aria-labelledby="completed-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="completed-title" className="font-display text-2xl font-bold">{t({ en: "Completed Activities", es: "Actividades completadas" })}</h2>
          <p className="mt-1 text-muted-foreground">{t({ en: "Look how much you’ve learned!", es: "¡Mira cuánto has aprendido!" })}</p>
        </div>
        <Button variant="outline" onClick={reset} aria-pressed={Object.values(filters).every((v) => v === "all")}>
          <ClipboardCheck />{t({ en: "All Activities", es: "Todas las actividades" })}
        </Button>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
        {[
          { icon: ClipboardCheck, value: stats.total, label: { en: "Total Activities Completed", es: "Actividades completadas" }, tone: "text-primary bg-primary/10" },
          { icon: Sparkles, value: stats.average == null ? "—" : `${stats.average}%`, label: { en: "Average Quiz Score", es: "Promedio de pruebas" }, tone: "text-secondary bg-secondary/10" },
          { icon: Medal, value: stats.achievements, label: { en: "Achievements Earned", es: "Logros obtenidos" }, tone: "text-gold bg-gold/10" },
        ].map(({ icon: Icon, value, label, tone }) => (
          <div key={label.en} className="min-w-0 rounded-lg border border-border bg-card p-3 shadow-soft sm:p-5">
            <Icon className={`mb-3 size-8 rounded-lg p-1.5 ${tone}`} aria-hidden="true" />
            <p className="font-display text-2xl font-bold sm:text-3xl">{value}</p>
            <p className="mt-1 break-words text-xs font-semibold leading-relaxed sm:text-sm">{t(label)}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{t({ en: "One achievement for each journey with all five steps completed. Quiz average uses saved quiz scores.", es: "Un logro por cada recorrido con sus cinco pasos terminados. El promedio usa los puntajes guardados de las pruebas." })}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {controls.map(({ key, label, options }) => (
          <div key={key} className="min-w-0">
            <label id={`filter-${key}`} className="mb-1.5 block text-sm font-semibold">{t(label)}</label>
            <Select value={filters[key]} onValueChange={(value) => update(key, value)}>
              <SelectTrigger aria-labelledby={`filter-${key}`} className="h-11"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">{t({ en: "All", es: "Todos" })}</SelectItem>
                {options.map((option) => <SelectItem key={option.value} value={option.value}>{t(option.label)}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted-foreground" role="status">{t({ en: `${filtered.length} ${filtered.length === 1 ? "activity" : "activities"} · Most recent first`, es: `${filtered.length} ${filtered.length === 1 ? "actividad" : "actividades"} · Más recientes primero` })}</p>
      {filtered.length ? (
        <ul className="mt-3 space-y-3">
          {filtered.slice(0, visible).map((row) => {
            const category = CATEGORIES.find((c) => c.slug === row.module.category);
            return (
              <li key={row.id} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-soft sm:items-center sm:gap-4">
                <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-lg text-2xl ${category?.tone.soft ?? "bg-muted"}`}>
                  {row.module.lesson[0]?.emoji ?? "📚"}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-bold">{t(row.module.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(row.subject)} · {category ? t(category.title) : "BrainSpark"} · {t(STEP_LABELS[row.step])}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span>{row.at ? new Date(row.at).toLocaleDateString(lang === "es" ? "es" : "en", { month: "long", day: "numeric", year: "numeric" }) : t({ en: "Date not recorded", es: "Fecha no registrada" })}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-success"><CheckCircle2 className="size-4" />{t({ en: "Completed", es: "Completada" })}</span>
                    {row.score != null && <span className="font-bold">{t({ en: "Score", es: "Puntaje" })}: {row.score}%</span>}
                  </div>
                  <Button asChild variant="link" className="mt-2 h-auto justify-start whitespace-normal p-0">
                    <Link to="/learn/$module/$step" params={{ module: row.module.id, step: row.step }} aria-label={`${t({ en: "Review", es: "Repasar" })}: ${t(row.module.title)} · ${t(STEP_LABELS[row.step])}`}>
                      {t({ en: "Reopen & review", es: "Abrir y repasar" })}<ArrowUpRight />
                    </Link>
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="py-8 text-center text-muted-foreground">{rows.length ? t({ en: "No activities match these filters.", es: "Ninguna actividad coincide con estos filtros." }) : t({ en: "Your learning journey starts here! Complete your first activity and watch your progress grow.", es: "¡Tu aventura de aprendizaje empieza aquí! Completa tu primera actividad y mira cómo crece tu progreso." })}</p>
      )}
      {filtered.length > visible && <Button variant="outline" className="mt-4" onClick={() => setVisible((n) => n + PAGE_SIZE)}>{t({ en: "Show more activities", es: "Mostrar más actividades" })}</Button>}
    </section>
  );
}