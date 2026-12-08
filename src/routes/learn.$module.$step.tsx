import { Progress } from "@/components/ui/progress";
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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
      <div className="mb-5">
        <div className="mb-2 flex justify-between text-sm font-bold">
          <span>{idx + 1}/{STEPS.length}</span><span>{Math.round((done.length / STEPS.length) * 100)}%</span>
        </div>
        <div className="relative">
          <Progress value={(done.length / STEPS.length) * 100} className="h-3" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-0.5" aria-hidden>
            {STEPS.map((x) => (
              <span key={x} className={cn("size-2 rounded-full", x === s ? "bg-gold ring-2 ring-night" : done.includes(x) ? "bg-primary-foreground" : "bg-muted-foreground/40")} />
            ))}
          </div>
        </div>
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
