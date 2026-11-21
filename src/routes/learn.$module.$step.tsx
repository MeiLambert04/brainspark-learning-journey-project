import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { BookOpen, ClipboardList, Gamepad2, MessageCircle, Pencil } from "lucide-react";
import { PageBackLink, PageTitle } from "@/components/layout/PageTitle";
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
const STEP_ICONS = { lesson: BookOpen, practice: Pencil, quiz: ClipboardList, game: Gamepad2, reflect: MessageCircle };

function StepPage() {
  const { module, step } = Route.useParams();
  const m = getModule(module)!;
  const s = step as StepId;
  const { t, completeStep, modules } = useProgress();
  const navigate = useNavigate();
  const [celebrate, setCelebrate] = useState(false);
  const Comp = COMPONENTS[s];
  const Icon = STEP_ICONS[s];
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
    <div className="interior-frame interior-frame-reading">
      <PageTitle
        title={t(STEP_LABELS[s])}
        icon={<Icon />}
        back={<PageBackLink to="/learn/$module" params={{ module: m.id }}>{t(m.title)}</PageBackLink>}
      />
      <div className="mb-5 flex flex-wrap gap-1.5">
        {STEPS.map((x) => (
          <Link
            key={x}
            to="/learn/$module/$step"
            params={{ module: m.id, step: x }}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full px-3 text-xs font-bold",
              x === s ? "bg-night text-gold" : done.includes(x) ? "bg-success/15 text-success" : "bg-muted text-muted-foreground",
            )}
          >
            {done.includes(x) && x !== s ? "✓ " : ""}{t(STEP_LABELS[x])}
          </Link>
        ))}
      </div>
      {celebrate ? (
        <div className="animate-pop rounded-3xl bg-secondary p-10 text-center text-secondary-foreground">
          <p className="text-7xl">🎉</p>
          <h2 className="mt-4 text-3xl font-bold">{t({ en: "Journey complete!", es: "¡Recorrido completo!" })}</h2>
          <p className="mt-2 opacity-90">{t({ en: "You earned new skills. See them on your progress page.", es: "Ganaste nuevas habilidades. Míralas en tu progreso." })}</p>
          <Link to="/dashboard" className="page-action mt-6">{t(UI.progress)}</Link>
        </div>
      ) : (
        <Comp key={`${m.id}-${s}`} m={m} onDone={onDone} />
      )}
    </div>
  );
}
