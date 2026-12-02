import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Minus, Plus } from "lucide-react";
import { PageTitle } from "@/components/layout/PageTitle";
import { MODULES } from "@/content/modules";
import { GRADES } from "@/content/grades";
import { useProgress } from "@/lib/progress";
import { STEP_LABELS, UI } from "@/lib/i18n";
import { moduleProgress, nextStep } from "@/lib/learning";
import { dashboardNext } from "@/lib/dashboard-next";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "My progress — BrainSpark" },
      { name: "description", content: "See completed activities, skills practiced, weekly goals and next steps." },
      { property: "og:title", content: "My progress — BrainSpark" },
      { property: "og:description", content: "Track your BrainSpark learning journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { tab?: "overview" | "reflections" } =>
    search["tab"] === "reflections" ? { tab: "reflections" } : {},
  component: Dashboard,
});

function weekCount(activity: { at: string }[]) {
  const weekAgo = Date.now() - 7 * 864e5;
  return activity.filter((a) => new Date(a.at).getTime() > weekAgo).length;
}

function Dashboard() {
  const { t, lang, grade, modules, activity, weeklyGoal, setWeeklyGoal, reset, hydrated } = useProgress();
  const tab = Route.useSearch().tab ?? "overview";
  const g = GRADES.find((x) => x.id === grade);
  const thisWeek = hydrated ? weekCount(activity) : 0;
  const pct = Math.min(100, Math.round((thisWeek / weeklyGoal) * 100));
  const skills = MODULES.filter((m) => (modules[m.id]?.done.length ?? 0) > 0).flatMap((m) => m.skills);
  const started = MODULES.filter((m) => modules[m.id]);
  const journeys = started.length ? started : MODULES.filter((m) => !m.grades).slice(0, 1);
  const { latest, following } = dashboardNext(grade, activity, modules);
  const upNext = [
    ...(latest ? [{ m: latest, label: { en: "Where you left off", es: "Donde te quedaste" } }] : []),
    ...(following ? [{ m: following, label: { en: "Next in your grade plan", es: "Siguiente en el plan de tu grado" } }] : []),
  ];
  const journal = MODULES.flatMap((m) => {
    const answers = modules[m.id]?.reflections?.filter((a) => a.trim()) ? modules[m.id]!.reflections! : [];
    if (!answers.some((a) => a.trim())) return [];
    const at = [...activity].reverse().find((a) => a.moduleId === m.id && a.step === "reflect")?.at;
    return [{ m, answers, at }];
  }).sort((a, b) => (b.at ?? "").localeCompare(a.at ?? ""));
  const R = 52, C = 2 * Math.PI * R;

  return (
    <div className="interior-frame">
      <PageTitle
        title={t(UI.progress)}
        icon={<BarChart3 />}
        description={g ? t(g.label) : <Link to="/grades" className="font-bold underline">{t(UI.pickGrade)}</Link>}
      />

      <div role="tablist" className="mb-5 flex gap-2">
        {([["overview", { en: "Overview", es: "Resumen" }], ["reflections", { en: `📔 My reflections (${journal.length})`, es: `📔 Mis reflexiones (${journal.length})` }]] as const).map(([id, label]) => (
          <Link key={id} to="/dashboard" search={{ tab: id }} role="tab" aria-selected={tab === id}
            className={tab === id ? "rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground" : "rounded-full border-2 border-border px-5 py-2.5 font-bold"}>
            {t(label)}
          </Link>
        ))}
      </div>
      {tab === "overview" && (<>
      <div className="grid gap-4 lg:grid-cols-3">
        <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-bold">{t({ en: "Weekly goal", es: "Meta semanal" })}</h2>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <svg viewBox="0 0 120 120" className="size-24 shrink-0 -rotate-90 sm:size-28" aria-label={`${thisWeek}/${weeklyGoal}`}>
              <circle cx="60" cy="60" r={R} className="fill-none stroke-muted" strokeWidth="12" />
              <circle cx="60" cy="60" r={R} className="fill-none stroke-primary transition-all duration-700" strokeWidth="12" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C - (C * pct) / 100} />
            </svg>
            <div>
              <p className="font-display text-4xl font-bold">{thisWeek}<span className="text-xl text-muted-foreground">/{weeklyGoal}</span></p>
              <p className="text-sm text-muted-foreground">{t({ en: "activities this week", es: "actividades esta semana" })}</p>
              <div className="mt-3 flex items-center gap-2">
                <button aria-label="−" onClick={() => setWeeklyGoal(Math.max(1, weeklyGoal - 1))} className="grid size-11 place-items-center rounded-full border border-border"><Minus className="size-4" /></button>
                <button aria-label="+" onClick={() => setWeeklyGoal(Math.min(30, weeklyGoal + 1))} className="grid size-11 place-items-center rounded-full border border-border"><Plus className="size-4" /></button>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-bold">{t({ en: "Skills practiced", es: "Habilidades practicadas" })}</h2>
          {skills.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => <span key={s.en} className="rounded-full bg-success/15 px-3 py-1.5 text-sm font-bold text-success">★ {t(s)}</span>)}
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">{t({ en: "Finish a step to earn your first skill.", es: "Termina un paso para ganar tu primera habilidad." })}</p>
          )}
        </section>

        <section className="rounded-3xl bg-night p-6 text-night-foreground shadow-soft">
          <h2 className="text-xl font-bold text-gold">{t({ en: "Next steps", es: "Siguientes pasos" })}</h2>
          <p className="mt-2 text-sm opacity-80">{t({ en: "Your most recent saved lesson comes first, then the next unfinished lesson in your grade plan. Completed lessons are skipped; if you worked outside School, we start with your first unfinished plan lesson.", es: "Primero aparece tu lección guardada más reciente, luego la siguiente lección pendiente del plan de tu grado. Se omiten las lecciones terminadas; si trabajaste fuera de Escuela, empezamos con la primera lección pendiente del plan." })}</p>
          <ul className="mt-4 space-y-3">
            {upNext.map(({ m, label }) => {
              const n = nextStep(modules[m.id]?.done ?? []);
              return (
                <li key={m.id}>
                  <p className="mb-1 text-sm font-semibold text-gold">{t(label)}</p>
                  {n ? (
                    <Link to="/learn/$module/$step" params={{ module: m.id, step: n }} className="flex items-center justify-between gap-2 rounded-2xl bg-night-soft p-3 font-bold hover:bg-night-foreground/15">
                      <span>{t(STEP_LABELS[n])} · {t(m.title)}</span><ArrowRight className="size-4 shrink-0" />
                    </Link>
                  ) : (
                    <Link to="/learn/$module" params={{ module: m.id }} className="flex items-center justify-between gap-2 rounded-2xl bg-night-soft p-3 font-bold hover:bg-night-foreground/15"><span>✓ {t(m.title)}</span><ArrowRight className="size-4 shrink-0" /></Link>
                  )}
                </li>
              );
            })}
          </ul>
          {!grade && <Link to="/grades" className="mt-3 inline-block font-bold underline">{t(UI.pickGrade)}</Link>}
          {grade && !following && <p className="mt-3 text-sm opacity-80">{t({ en: "No other unfinished lessons in your grade plan.", es: "No quedan otras lecciones pendientes en el plan de tu grado." })}</p>}
        </section>
      </div>

      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-bold">{t({ en: "Journeys", es: "Recorridos" })}</h2>
          {journeys.map((m) => {
            const p = moduleProgress(modules[m.id]?.done ?? []);
            return (
              <div key={m.id} className="mt-4">
                <div className="flex justify-between text-sm font-bold"><span>{t(m.title)}</span><span>{p.percent}%</span></div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${p.percent}%` }} /></div>
                {modules[m.id]?.quizScore != null && <p className="mt-2 text-sm text-muted-foreground">🧠 Quiz: {modules[m.id]!.quizScore}/{m.quiz.length}</p>}
              </div>
            );
          })}
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-bold">{t({ en: "Completed activities", es: "Actividades completadas" })}</h2>
          {activity.length ? (
            <ul className="mt-4 max-h-64 space-y-2 overflow-y-auto">
              {activity.map((a, i) => {
                const m = MODULES.find((x) => x.id === a.moduleId);
                return (
                  <li key={i} className="flex justify-between gap-2 rounded-xl bg-muted/60 px-3 py-2 text-sm">
                    <span className="font-semibold">{t(STEP_LABELS[a.step])} · {m ? t(m.title) : a.moduleId}</span>
                    <span className="shrink-0 text-muted-foreground">{new Date(a.at).toLocaleDateString(lang === "es" ? "es" : "en", { month: "short", day: "numeric" })}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">{t({ en: "Nothing yet — start your first journey!", es: "Aún nada — ¡empieza tu primer recorrido!" })}</p>
          )}
        </div>
      </section>
      </>)}

      {tab === "reflections" && (
      <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <h2 className="text-xl font-bold">📔 {t({ en: "My reflection journal", es: "Mi diario de reflexiones" })}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t({ en: "Come back anytime to read what you wrote and see how your thinking grows.", es: "Vuelve cuando quieras para leer lo que escribiste y ver cómo crece tu forma de pensar." })}</p>
        {journal.length ? (
          <ul className="mt-4 space-y-3">
            {journal.map(({ m, answers, at }) => (
              <li key={m.id} className="rounded-2xl bg-muted/60 p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <Link to="/learn/$module" params={{ module: m.id }} className="font-bold underline">{t(m.title)}</Link>
                  {at && <span className="text-sm text-muted-foreground">{new Date(at).toLocaleDateString(lang === "es" ? "es" : "en", { year: "numeric", month: "short", day: "numeric" })}</span>}
                </div>
                <dl className="mt-2 space-y-2 text-sm">
                  {answers.map((a, i) => a.trim() ? (
                    <div key={i}>
                      <dt className="font-semibold">{m.reflection[i] ? t(m.reflection[i]!) : ""}</dt>
                      <dd className="mt-0.5 whitespace-pre-wrap">{a}</dd>
                    </div>
                  ) : null)}
                </dl>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">{t({ en: "Your reflections will appear here after you finish a Reflect step.", es: "Tus reflexiones aparecerán aquí cuando termines un paso de Reflexión." })}</p>
        )}
      </section>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">🔒 {t(UI.privacy)}</p>
        <div className="max-w-md sm:text-right">
        <p className="mb-2 text-sm text-muted-foreground">{t({ en: "Resetting erases everything saved on this device: your grade, finished lessons, quiz and test scores, reflections and weekly goal. Your language stays the same. This cannot be undone.", es: "Reiniciar borra todo lo guardado en este dispositivo: tu grado, lecciones terminadas, puntajes de pruebas y exámenes, reflexiones y meta semanal. Tu idioma se mantiene. No se puede deshacer." })}</p>
        <button
          onClick={() => { if (confirm(t({ en: "Resetting erases everything saved on this device: your grade, finished lessons, quiz and test scores, reflections and weekly goal. Your language stays the same. This cannot be undone.", es: "Reiniciar borra todo lo guardado en este dispositivo: tu grado, lecciones terminadas, puntajes de pruebas y exámenes, reflexiones y meta semanal. Tu idioma se mantiene. No se puede deshacer." }))) reset(); }}
          className="rounded-full border-2 border-destructive/40 px-5 py-2.5 text-sm font-bold text-destructive"
        >
          {t(UI.reset)}
        </button>
        </div>
      </div>
    </div>
  );
}
