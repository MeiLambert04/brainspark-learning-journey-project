import { useEffect, useRef, useState } from "react";
import { HelperAvatar } from "@/components/brand/Helper";
import type { ChoiceQuestion, L } from "@/content/types";
import { useOutfit } from "@/lib/helper";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { SpeakButton } from "./SpeakButton";

export function SparkyCoach({
  prompt,
  steps,
  onFinish,
  finishLabel,
}: {
  prompt: L;
  steps: L[];
  onFinish: () => void;
  finishLabel: L;
}) {
  const { t } = useProgress();
  const [outfit] = useOutfit();
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <section className="mt-5 rounded-3xl border-2 border-secondary/40 bg-accent p-5 text-accent-foreground">
      <div className="flex items-center gap-3">
        <HelperAvatar outfit={outfit} className="size-16 shrink-0" />
        <div>
          <h3 ref={heading} tabIndex={-1} className="text-xl font-bold outline-none">
            {t({ en: "Sparky’s walkthrough", es: "Guía paso a paso de Sparky" })}
          </h3>
          <div className="mt-1 flex flex-wrap items-start gap-2">
            <p className="min-w-0 flex-1 text-sm">{t(prompt)}</p>
            <SpeakButton text={t(prompt)} />
          </div>
        </div>
      </div>
      <div
        className="mt-4 rounded-2xl bg-card p-4 text-card-foreground"
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="text-xs font-bold uppercase tracking-wide">
          {t({ en: "Step", es: "Paso" })} {index + 1} / {steps.length}
        </p>
        <p className="mt-1">{t(steps[index]!)}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {index > 0 && (
          <button
            className="rounded-full border border-border px-5 py-3 font-bold"
            onClick={() => setIndex(index - 1)}
          >
            {t(UI.back)}
          </button>
        )}
        <button
          className="page-action"
          onClick={() => (index + 1 < steps.length ? setIndex(index + 1) : onFinish())}
        >
          {t(index + 1 < steps.length ? { en: "Next step", es: "Siguiente paso" } : finishLabel)}
        </button>
      </div>
    </section>
  );
}

export function questionSteps(q: ChoiceQuestion): L[] {
  const answer = q.options[q.answer]!;
  const answerStep = {
    en: `The correct choice is ${answer.en}.`,
    es: `La opción correcta es ${answer.es}.`,
  };
  if (q.steps?.length) return [...q.steps, answerStep];
  const reread = {
    en: "Read the question again. Decide what you need to find or explain before looking at the choices.",
    es: "Lee la pregunta de nuevo. Decide qué necesitas encontrar o explicar antes de mirar las opciones.",
  };
  const hasDistinctHint = q.hint.en !== q.explain.en || q.hint.es !== q.explain.es;
  return hasDistinctHint
    ? [reread, q.hint, q.explain, answerStep]
    : [reread, q.explain, answerStep];
}

/** Quiz help that never reveals the correct choice. */
export function SparkyHint({ q, onClose }: { q: ChoiceQuestion; onClose: () => void }) {
  const { t } = useProgress();
  const [outfit] = useOutfit();
  const tip = q.steps?.[0] ?? (q.hint.en ? q.hint : { en: "Read the question again and cross out choices that can't be right.", es: "Lee la pregunta otra vez y descarta las opciones que no pueden ser correctas." });
  return (
    <div className="mt-3 flex items-start gap-3 rounded-2xl border-2 border-secondary/40 bg-accent p-3 text-accent-foreground" role="status">
      <HelperAvatar outfit={outfit} className="size-12 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="font-bold">{outfit.name}: {t(UI.helpIntro)}</p>
        <p className="mt-1 text-sm">{t(tip)}</p>
        <button className="mt-2 text-sm font-bold underline" onClick={onClose}>{t({ en: "Got it", es: "Entendido" })}</button>
      </div>
    </div>
  );
}
