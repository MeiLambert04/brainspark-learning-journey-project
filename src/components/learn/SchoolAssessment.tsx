import { useState } from "react";
import { questionNarration } from "@/lib/read-aloud";
import { SpeakButton } from "./SpeakButton";
import type { ChoiceQuestion } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { questionSteps, SparkyCoach, SparkyHint } from "./SparkyCoach";

const primary =
  "page-action";

type Result = { correct: number; total: number; percent: number; passed: boolean };

export function SchoolAssessment({
  questions,
  passPercent,
  onSubmit,
  onComplete,
}: {
  questions: ChoiceQuestion[];
  passPercent: number;
  onSubmit?: (result: Result) => void;
  onComplete?: (result: Result) => void;
}) {
  const { t, lang } = useProgress();
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [result, setResult] = useState<Result | null>(null);
  const [review, setReview] = useState(0);
  const [asking, setAsking] = useState<string | null>(null);

  if (result) {
    const missed = questions.filter((question, index) => answers[index] !== question.answer);
    const question = missed[review];
    return (
      <div className="space-y-5">
        <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-3xl font-bold">
            {result.correct} / {result.total} · {result.percent}%
          </h2>
          <p className="mt-2">
            {result.passed
              ? t({ en: "You passed!", es: "¡Aprobaste!" })
              : t({
                  en: `You need ${passPercent}% to pass. Work through the missed questions with Sparky.`,
                  es: `Necesitas ${passPercent}% para aprobar. Revisa las preguntas con Sparky.`,
                })}
          </p>
          {question && (
            <p className="mt-2 text-sm text-muted-foreground">
              {t({ en: "Reviewing missed question", es: "Revisando pregunta incorrecta" })}{" "}
              {review + 1} / {missed.length}
            </p>
          )}
        </section>
        {question ? (
          <SparkyCoach
            key={question.id}
            prompt={question.prompt}
            steps={questionSteps(question)}
            finishLabel={
              review + 1 < missed.length
                ? { en: "Next missed question", es: "Siguiente pregunta incorrecta" }
                : { en: "Finish review", es: "Terminar repaso" }
            }
            onFinish={() => setReview(review + 1)}
          />
        ) : (
          <div className="flex flex-wrap gap-3">
            {result.passed && onComplete && (
              <button className={primary} onClick={() => onComplete(result)}>
                {t(UI.finishStep)}
              </button>
            )}
            {(onSubmit || !result.passed) && (
              <button
                className={primary}
                onClick={() => {
                  setAnswers(questions.map(() => null));
                  setResult(null);
                  setReview(0);
                }}
              >
                {t(UI.tryAgain)}
              </button>
            )}
            {!result.passed && missed.length > 0 && (
              <button className="rounded-full border-2 border-border px-5 py-3 font-bold" onClick={() => setReview(0)}>
                {t(UI.needHelp)}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-muted-foreground">
        {t({
          en: "Answer every question, then submit. Sparky will help you review any you missed.",
          es: "Responde todas las preguntas y envía tus respuestas. Sparky te ayudará a repasar tus errores.",
        })}
      </p>
      {questions.map((question, index) => (
        <fieldset
          key={question.id}
          className="rounded-3xl border border-border bg-card p-5 shadow-soft"
        >
          <legend className="sr-only">{t(question.prompt)}</legend>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="min-w-0 flex-1 font-display text-lg font-bold">
              {index + 1}. {t(question.prompt)}
            </p>
            <SpeakButton text={questionNarration(question, lang)} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {question.options.map((option, choice) => (
              <button
                key={choice}
                aria-pressed={answers[index] === choice}
                onClick={() =>
                  setAnswers((previous) =>
                    previous.map((answer, i) => (i === index ? choice : answer)),
                  )
                }
                className={cn(
                  "rounded-2xl border-2 px-4 py-3 text-left font-semibold",
                  answers[index] === choice
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary/60",
                )}
              >
                {t(option)}
              </button>
            ))}
          </div>
          {asking === question.id ? <SparkyHint q={question} onClose={() => setAsking(null)} /> : (
            <button onClick={() => setAsking(question.id)} className="mt-3 text-sm font-bold underline">{t(UI.needHelp)}</button>
          )}
        </fieldset>
      ))}
      <button
        className={primary}
        disabled={answers.includes(null)}
        onClick={() => {
          const total = questions.length;
          const correct = questions.filter(
            (question, index) => answers[index] === question.answer,
          ).length;
          const score = Math.round((correct * 100) / total);
          const next = { correct, total, percent: score, passed: score >= passPercent };
          setResult(next);
          onSubmit?.(next);
        }}
      >
        {t(UI.submit)}
      </button>
    </div>
  );
}
