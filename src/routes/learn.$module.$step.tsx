import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { getModule } from "@/content/modules";
import { STEPS, type StepId } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { STEP_LABELS, UI } from "@/lib/i18n";
import { GameStep, LessonStep, PracticeStep, QuizStep, ReflectStep } from "@/components/learn/Steps";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/learn/$module/$step")({
  loader: ({ params }) => {
    const m = getModule(params.module);
    if (!m || !STEPS.includes(params.step as StepId)) throw notFound();
    return { title: m.title.en, step: params.step };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${STEP_LABELS[loaderData.step as StepId]?.en} · ${loaderData.title} — BrainSpark` : "BrainSpark" },
      { name: "description", content: "An interactive BrainSpark learning step." },
      { property: "og:title", content: loaderData?.title ?? "BrainSpark" },
      { property: "og:description", content: "An interactive BrainSpark learning step." },
    ],
  }),
  component: StepPage,
});

const COMPONENTS = { lesson: LessonStep, practice: PracticeStep, quiz: QuizStep, game: GameStep, reflect: ReflectStep };

function StepPage() {
  const { module, step } = Route.useParams();
  const m = getModule(module)!;
  const s = step as StepId;
  const { t, completeStep, modules } = useProgress();
  const navigate = useNavigate();
  const [celebrate, setCelebrate] = useState(false);
  const Comp = COMPONENTS[s];
  const idx = STEPS.indexOf(s);
  const done = modules[m.id]?.done ?? [];

  const onDone = (extra?: { quizScore?: number; reflections?: string[] }) => {
    completeStep(m.id, s, extra);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const nxt = STEPS[idx + 1];
    if (nxt) navigate({ to: "/learn/$module/$step", params: { module: m.id, step: nxt } });
    else setCelebrate(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/learn/$module" params={{ module: m.id }} className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> {t(m.title)}
      </Link>
      <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1">
        {STEPS.map((x) => (
          <Link
            key={x}
            to="/learn/$module/$step"
            params={{ module: m.id, step: x }}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-xs font-bold",
              x === s ? "bg-primary text-primary-foreground" : done.includes(x) ? "bg-success/15 text-success" : "bg-muted text-muted-foreground",
            )}
          >
            {done.includes(x) && x !== s ? "✓ " : ""}{t(STEP_LABELS[x])}
          </Link>
        ))}
      </div>
      <h1 className="mb-6 mt-6 text-3xl font-bold">{t(STEP_LABELS[s])}</h1>
      {celebrate ? (
        <div className="animate-pop rounded-3xl bg-secondary p-10 text-center text-secondary-foreground">
          <p className="text-7xl">🎉</p>
          <h2 className="mt-4 text-3xl font-bold">{t({ en: "Journey complete!", es: "¡Recorrido completo!" })}</h2>
          <p className="mt-2 opacity-90">{t({ en: "You earned new skills. See them on your progress page.", es: "Ganaste nuevas habilidades. Míralas en tu progreso." })}</p>
          <Link to="/dashboard" className="mt-6 inline-block rounded-full bg-card px-6 py-3 font-bold text-card-foreground">{t(UI.progress)}</Link>
        </div>
      ) : (
        <Comp key={`${m.id}-${s}`} m={m} onDone={onDone} />
      )}
    </div>
  );
}
