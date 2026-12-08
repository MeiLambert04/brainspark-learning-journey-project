import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check } from "lucide-react";
import { PageBackLink, PageTitle } from "@/components/layout/PageTitle";
import { getCategory } from "@/content/categories";
import { getModule } from "@/content/modules";
import { STEPS } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { STEP_LABELS, UI } from "@/lib/i18n";
import { moduleProgress, nextStep } from "@/lib/learning";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/learn/$module/")({
  loader: ({ params }) => {
    const m = getModule(params.module);
    if (!m) throw notFound();
    return { title: m.title.en, summary: m.summary.en };
  },
  head: ({ loaderData }) => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: loaderData ? `${loaderData.title} — BrainSpark` : "Lesson — BrainSpark" },
      { name: "description", content: loaderData?.summary ?? "" },
      { property: "og:title", content: loaderData?.title ?? "BrainSpark lesson" },
      { property: "og:description", content: loaderData?.summary ?? "" },
    ],
  }),
  component: ModuleOverview,
});

const EMOJI = { lesson: "📖", practice: "✏️", quiz: "🧠", game: "🎯", reflect: "💭" };

function ModuleOverview() {
  const { module } = Route.useParams();
  const m = getModule(module)!;
  const reading = getCategory("early-reading");
  const category = reading?.moduleIds.includes(m.id) ? reading : getCategory(m.category);
  const { t, modules } = useProgress();
  const done = modules[m.id]?.done ?? [];
  const p = moduleProgress(done);
  const next = nextStep(done) ?? "lesson";

  return (
    <div className="interior-frame interior-frame-reading">
      <PageTitle
        title={t(m.title)}
        icon={<BookOpen />}
        eyebrow={t({ en: "Learning journey", es: "Recorrido de aprendizaje" })}
        description={t(m.summary)}
        back={category && (
          <PageBackLink to="/categories/$category" params={{ category: category.slug }}>
            {t(category.title)}
          </PageBackLink>
        )}
      />
      <div className="flex flex-wrap gap-2">
        {m.skills.map((s) => (
          <span key={s.en} className="rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">{t(s)}</span>
        ))}
      </div>
      <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div className="mb-2 flex justify-between text-sm font-bold">
          <span>{p.done}/{p.total}</span><span>{p.percent}%</span>
        </div>
        <Progress value={p.percent} className="h-3" />
      </div>
      <Link
        to="/learn/$module/$step"
        params={{ module: m.id, step: next }}
        className="page-action mt-8 shadow-pop"
      >
        {p.done ? t(UI.continue) : t(UI.startModule)}: {t(STEP_LABELS[next])} <ArrowRight className="size-5" />
      </Link>
    </div>
  );
}
