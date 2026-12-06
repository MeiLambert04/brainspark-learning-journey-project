import { useId, useState } from "react";
import type { LearningModule } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { evaluateBudget, scoreQuiz } from "@/lib/learning";
import { SchoolAssessment } from "./SchoolAssessment";
import { PracticeQuestion } from "./QuestionCard";
import { questionSteps, SparkyCoach, SparkyHint } from "./SparkyCoach";
import { cn } from "@/lib/utils";
import { questionNarration } from "@/lib/read-aloud";
import { SpeakButton } from "./SpeakButton";
import { Textarea } from "@/components/ui/textarea";

type StepProps = { m: LearningModule; onDone: (extra?: { quizScore?: number; reflections?: string[] }) => void };

const primaryBtn = "page-action shadow-pop disabled:shadow-none";
const ghostBtn = "rounded-full border-2 border-border px-5 py-3 font-bold";

export function LessonStep({ m, onDone }: StepProps) {
  const { t } = useProgress();
  const [i, setI] = useState(0);
  const card = m.lesson[i]!;
  const last = i === m.lesson.length - 1;
  return (
    <div>
      <div className="mb-4 flex gap-1.5">
        {m.lesson.map((_, k) => (
          <span key={k} className={cn("h-2 flex-1 rounded-full", k <= i ? "bg-primary" : "bg-muted")} />
        ))}
      </div>
      <div key={i} className="animate-pop rounded-3xl border border-border bg-card p-8 shadow-soft">
        <span className="text-6xl" aria-hidden>{card.emoji}</span>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <h2 className="min-w-0 flex-1 text-3xl font-bold">{t(card.title)}</h2>
          <SpeakButton text={`${t(card.title)}. ${t(card.body)}`} />
        </div>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t(card.body)}</p>
      </div>
      <div className="mt-6 flex gap-3">
        <button disabled={i === 0} onClick={() => setI(i - 1)} className={cn(ghostBtn, "disabled:opacity-40")}>{t(UI.back)}</button>
        <button onClick={() => (last ? onDone() : setI(i + 1))} className={primaryBtn}>{last ? t(UI.finishStep) : t(UI.next)}</button>
      </div>
    </div>
  );
}

export function PracticeStep({ m, onDone }: StepProps) {
  const [i, setI] = useState(0);
  const q = m.practice[i]!;
  return (
    <div>
      <p className="mb-3 text-sm font-bold text-muted-foreground">{i + 1} / {m.practice.length}</p>
      <PracticeQuestion key={q.id} q={q} coach={m.category === "school"} onCorrect={() => (i === m.practice.length - 1 ? onDone() : setI(i + 1))} />
    </div>
  );
}

export function QuizStep(props: StepProps) {
  if (props.m.category === "school") {
    return <SchoolAssessment questions={props.m.quiz} passPercent={60}
      onComplete={({ correct }) => props.onDone({ quizScore: correct })} />;
  }
  return <RegularQuizStep {...props} />;
}

function RegularQuizStep({ m, onDone }: StepProps) {
  const { t, lang } = useProgress();
  const [answers, setAnswers] = useState<(number | null)[]>(() => m.quiz.map(() => null));
  const [result, setResult] = useState<ReturnType<typeof scoreQuiz> | null>(null);
  const [help, setHelp] = useState<number | null>(null);
  const [asking, setAsking] = useState<string | null>(null);

  if (result) {
    const missed = m.quiz.filter((q, i) => answers[i] !== q.answer);
    const helpQ = help !== null ? missed[help] : undefined;
    return (
      <div className="animate-pop rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
        <p className="text-6xl">{result.passed ? "🏆" : "💪"}</p>
        <h2 className="mt-3 text-3xl font-bold">{result.correct} / {result.total}</h2>
        <p className="mt-2 text-muted-foreground">
          {result.passed ? t({ en: "Great work! You passed the quiz.", es: "¡Buen trabajo! Pasaste la prueba." }) : t({ en: "You need 3 correct to pass. Review and try again!", es: "Necesitas 3 correctas. ¡Repasa e inténtalo otra vez!" })}
        </p>
        <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm">
          {m.quiz.map((q, i) => (
            <li key={q.id} className={cn("rounded-xl p-3", answers[i] === q.answer ? "bg-success/10" : "bg-destructive/10")}>
              <b>{answers[i] === q.answer ? "✓" : "✗"} {t(q.prompt)}</b> — {t(q.explain)}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center gap-3">
          {result.passed ? (
            <button onClick={() => onDone({ quizScore: result.correct })} className={primaryBtn}>{t(UI.finishStep)}</button>
          ) : (
            <>
              <button onClick={() => { setResult(null); setHelp(null); setAnswers(m.quiz.map(() => null)); }} className={primaryBtn}>{t(UI.tryAgain)}</button>
              <button onClick={() => setHelp(0)} className={ghostBtn}>{t(UI.needHelp)}</button>
            </>
          )}
        </div>
        {helpQ && (
          <div className="text-left">
            <p className="mt-5 font-semibold">{t(UI.helpIntro)}</p>
            <SparkyCoach key={helpQ.id} prompt={helpQ.prompt} steps={questionSteps(helpQ)}
              finishLabel={help! + 1 < missed.length ? { en: "Next question", es: "Siguiente pregunta" } : { en: "Finish review", es: "Terminar repaso" }}
              onFinish={() => setHelp(help! + 1 < missed.length ? help! + 1 : null)} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {m.quiz.map((q, qi) => (
        <fieldset key={q.id} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <legend className="sr-only">{t(q.prompt)}</legend>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="min-w-0 flex-1 font-display text-lg font-bold">{qi + 1}. {t(q.prompt)}</p>
            <SpeakButton text={questionNarration(q, lang)} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {q.options.map((o, oi) => (
              <button
                key={oi}
                aria-pressed={answers[qi] === oi}
                onClick={() => setAnswers((a) => a.map((v, k) => (k === qi ? oi : v)))}
                className={cn("rounded-full border-2 px-4 py-2 font-semibold", answers[qi] === oi ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60")}
              >
                {t(o)}
              </button>
            ))}
          </div>
          {asking === q.id ? <SparkyHint q={q} onClose={() => setAsking(null)} /> : (
            <button onClick={() => setAsking(q.id)} className="mt-3 text-sm font-bold underline">{t(UI.needHelp)}</button>
          )}
        </fieldset>
      ))}
      <button disabled={answers.some((a) => a === null)} onClick={() => setResult(scoreQuiz(m.quiz, answers))} className={primaryBtn}>{t(UI.submit)}</button>
    </div>
  );
}

export function GameStep({ m, onDone }: StepProps) {
  if (m.game.type === "challenge") {
    return <ChallengeStep m={m} onDone={onDone} questions={m.game.questions} />;
  }
  return <BudgetStep m={m} onDone={onDone} game={m.game} />;
}

function ChallengeStep({ m, onDone, questions }: StepProps & { questions: LearningModule["practice"] }) {
  const { t } = useProgress();
  const [i, setI] = useState(0);
  const question = questions[i];
  if (!question) return null;
  return (
    <div>
      <p className="mb-4 text-muted-foreground">{t(m.game.intro)}</p>
      <p className="mb-3 text-sm font-bold">{i + 1} / {questions.length}</p>
      <PracticeQuestion key={question.id} q={question} coach={m.category === "school"} onCorrect={() => i === questions.length - 1 ? onDone() : setI(i + 1)} />
    </div>
  );
}

function BudgetStep({ onDone, game }: StepProps & { game: Extract<LearningModule["game"], { type: "budget-builder" }> }) {
  const { t } = useProgress();
  const { budget, items, intro } = game;
  const [picked, setPicked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const r = evaluateBudget(items, picked, budget);
  const toggle = (id: string) => { setChecked(false); setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])); };

  return (
    <div>
      <div className="rounded-3xl bg-accent p-5 text-accent-foreground">
        <p className="font-display text-xl font-bold">🎯 Budget Builder</p>
        <p className="mt-1">{t(intro)}</p>
        <p className="mt-1 text-xs font-semibold opacity-80">{t(UI.fictional)}</p>
      </div>
      <div className="sticky top-16 z-10 mt-4 flex items-center justify-between rounded-2xl border border-border bg-card/95 p-4 shadow-soft backdrop-blur">
        <span className="font-bold">🪙 {t({ en: "Coins left", es: "Monedas restantes" })}</span>
        <span className={cn("font-display text-3xl font-bold", r.left < 0 ? "text-destructive" : "text-success")}>{r.left}</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((it) => {
          const on = picked.includes(it.id);
          return (
            <button
              key={it.id}
              onClick={() => toggle(it.id)}
              aria-pressed={on}
              className={cn("card-lift rounded-3xl border-2 bg-card p-4 text-left", on ? "border-primary bg-primary/10" : "border-border")}
            >
              <span className="text-4xl">{it.emoji}</span>
              <p className="mt-2 font-bold">{t(it.label)}</p>
              <p className="text-sm text-muted-foreground">🪙 {it.cost}</p>
              {checked && (
                <span className={cn("mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-bold", it.kind === "need" ? "bg-secondary/15 text-secondary" : "bg-sun/30 text-foreground")}>
                  {it.kind === "need" ? t({ en: "Need", es: "Necesidad" }) : t({ en: "Want", es: "Deseo" })}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {checked && (
        <p className={cn("animate-pop mt-5 rounded-2xl p-4 font-bold", r.success ? "bg-success/15 text-success" : "bg-destructive/10 text-destructive")}>
          {r.success
            ? t({ en: `Balanced budget! All needs covered with ${r.left} coins left to save.`, es: `¡Presupuesto equilibrado! Necesidades cubiertas y ${r.left} monedas para ahorrar.` })
            : r.overBudget
              ? t({ en: "Over budget! Remove something.", es: "¡Te pasaste! Quita algo." })
              : t({ en: "A need is missing. Check the labels!", es: "Falta una necesidad. ¡Mira las etiquetas!" })}
        </p>
      )}
      <div className="mt-5 flex gap-3">
        {checked && r.success ? (
          <button onClick={() => onDone()} className={primaryBtn}>{t(UI.finishStep)}</button>
        ) : (
          <button disabled={!picked.length} onClick={() => setChecked(true)} className={primaryBtn}>{t(UI.check)}</button>
        )}
      </div>
    </div>
  );
}

export function ReflectStep({ m, onDone }: StepProps) {
  const { t, modules } = useProgress();
  const reflectionId = useId();
  const moodPrompt = t({ en: "How did this feel?", es: "¿Cómo te sentiste?" });
  const [mood, setMood] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>(() => modules[m.id]?.reflections ?? m.reflection.map(() => ""));
  const moods = ["😕", "🙂", "😃", "🤩"];
  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="font-display text-xl font-bold">{moodPrompt}</p>
          <SpeakButton text={moodPrompt} />
        </div>
        <div className="mt-3 flex gap-3">
          {moods.map((e) => (
            <button key={e} onClick={() => setMood(e)} aria-pressed={mood === e} className={cn("grid size-14 place-items-center rounded-2xl border-2 text-3xl", mood === e ? "border-primary bg-primary/10" : "border-border")}>{e}</button>
          ))}
        </div>
      </div>
      {m.reflection.map((p, i) => (
        <div key={p.en} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <label htmlFor={`${reflectionId}-${i}`} className="min-w-0 flex-1 font-display text-lg font-bold">{t(p)}</label>
            <SpeakButton text={t(p)} />
          </div>
          <Textarea
            id={`${reflectionId}-${i}`}
            value={answers[i]}
            maxLength={400}
            onChange={(e) => setAnswers((a) => a.map((v, k) => (k === i ? e.target.value : v)))}
            className="mt-3 min-h-24 rounded-2xl"
          />
        </div>
      ))}
      <p className="text-sm text-muted-foreground">🔒 {t(UI.privacy)}</p>
      <button disabled={!mood || answers.every((a) => !a.trim())} onClick={() => onDone({ reflections: answers })} className={primaryBtn}>{t(UI.save)}</button>
    </div>
  );
}
