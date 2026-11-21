import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getCategory } from "@/content/categories";
import { getModule } from "@/content/modules";
import { BANDS } from "@/content/grades";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { CategoryIcon } from "@/components/brand/Icon";
import { StatusBadge } from "@/components/brand/StatusBadge";
import { moduleProgress } from "@/lib/learning";
import { SchoolGameCards } from "@/components/learn/SchoolGames";
import { SchoolYear } from "@/components/learn/SchoolYear";

export const Route = createFileRoute("/categories/$category")({
  loader: ({ params }) => {
    const c = getCategory(params.category);
    if (!c) throw notFound();
    return { title: c.title.en, line: c.description.en };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — BrainSpark` : "BrainSpark" },
      { name: "description", content: loaderData?.line ?? "" },
      { property: "og:title", content: loaderData ? `${loaderData.title} — BrainSpark` : "BrainSpark" },
      { property: "og:description", content: loaderData?.line ?? "" },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  const c = getCategory(category)!;
  const { t, modules } = useProgress();
  const mods = c.moduleIds.map(getModule).filter((m) => !!m);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> {t(UI.home)}
      </Link>
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        <span className={`grid size-20 place-items-center rounded-3xl ${c.tone.soft} ${c.tone.text}`}>
          <CategoryIcon name={c.icon} className="size-10" />
        </span>
        <div>
          <StatusBadge live={c.status === "live"} />
          <h1 className="mt-2 text-4xl font-bold">{t(c.title)}</h1>
          <p className={`text-lg font-semibold ${c.tone.text}`}>{t(c.line)}</p>
        </div>
      </div>
      <p className="mt-4 max-w-2xl text-muted-foreground">{t(c.description)}</p>
      {c.slug === "money-bitcoin" && (
        <p className="mt-4 inline-block rounded-2xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">💡 {t(UI.fictional)}</p>
      )}

      {c.slug === "school" && <><SchoolGameCards /><SchoolYear /></>}
      {c.slug === "game-center" && (
        <section className="mt-8 grid gap-4 sm:grid-cols-2" aria-label={t({ en: "Game collections", es: "Colecciones de juegos" })}>
          <Link to="/little-explorers" className="card-lift rounded-3xl border border-teal-200 bg-[#edf5ea] p-5 text-[#15374a] shadow-soft">
            <h2 className="text-xl font-bold">Little Explorers</h2>
            <p className="mt-1 inline-flex items-center gap-2">
              {t({ en: "Calm Play Games · Ages 4–7", es: "Juegos tranquilos · Edades 4–7" })}
              <ArrowRight className="size-4 shrink-0" aria-hidden />
            </p>
          </Link>
          <Link to="/mind-lab" className="card-lift rounded-3xl border border-border bg-card p-5 text-card-foreground shadow-soft">
            <h2 className="text-xl font-bold">Mind Lab</h2>
            <p className="mt-1 inline-flex items-center gap-2">
              {t({ en: "Creative challenges · Ages 9–15", es: "Retos creativos · Edades 9–15" })}
              <ArrowRight className="size-4 shrink-0" aria-hidden />
            </p>
          </Link>
        </section>
      )}
      {mods.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-bold">{t(UI.lessonsHere)}</h2>
          <div className="grid gap-4">
            {mods.map((m) => {
              const p = moduleProgress(modules[m.id]?.done ?? []);
              return (
                <Link
                  key={m.id}
                  to="/learn/$module"
                  params={{ module: m.id }}
                  className="card-lift flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground">
                      {t(UI.recommended)} {m.bands.map((b) => t(BANDS[b].range)).join(", ")}
                    </p>
                    <h3 className="mt-1 text-xl font-bold">{t(m.title)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t(m.summary)}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
                    {p.done ? `${p.percent}%` : t(UI.startModule)} <ArrowRight className="size-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">{t(UI.plannedHere)}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.upcoming.map((u) => (
            <div key={u.en} className="flex items-center gap-3 rounded-2xl border border-dashed border-border bg-muted/50 p-4">
              <Clock className="size-5 text-muted-foreground" />
              <span className="font-semibold">{t(u)}</span>
              <span className="ml-auto text-xs font-bold text-muted-foreground">{t(UI.soon)}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
