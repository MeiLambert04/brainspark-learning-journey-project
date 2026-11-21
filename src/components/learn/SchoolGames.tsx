import { Link } from "@tanstack/react-router";
import { Binary, Layers3, ArrowRight } from "lucide-react";
import { useState } from "react";
import { yearFor } from "@/content/curriculum";
import type { GradeId } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { PracticeQuestion } from "./QuestionCard";
import { SparkyCoach } from "./SparkyCoach";

export const SCHOOL_GAMES = [
  {
    id: "number-trail",
    title: { en: "Number Trail", es: "Sendero numérico" },
    summary: {
      en: "Solve five grade-level problems to light the path.",
      es: "Resuelve cinco problemas de tu grado para iluminar el sendero.",
    },
    Icon: Binary,
  },
  {
    id: "concept-match",
    title: { en: "Concept Match", es: "Une los conceptos" },
    summary: {
      en: "Match lesson titles with the ideas they explain.",
      es: "Empareja los títulos de las lecciones con las ideas que explican.",
    },
    Icon: Layers3,
  },
] as const;

export function SchoolGameCards() {
  const { t } = useProgress();
  return (
    <section className="mt-8" aria-labelledby="school-games">
      <h2 id="school-games" className="mb-3 text-2xl font-bold">
        {t({ en: "School games", es: "Juegos escolares" })}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {SCHOOL_GAMES.map(({ id, title, summary, Icon }) => (
          <Link
            key={id}
            to="/school/games/$game"
            params={{ game: id }}
            className="card-lift rounded-3xl border border-border bg-card p-5 shadow-soft"
          >
            <Icon className="mb-3 size-9 text-primary" aria-hidden />
            <h3 className="text-xl font-bold">{t(title)}</h3>
            <p className="mt-2 flex items-center justify-between gap-3 text-muted-foreground">
              {t(summary)} <ArrowRight size={18} aria-hidden className="shrink-0" />
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SchoolGame({
  game,
  grade,
}: {
  game: (typeof SCHOOL_GAMES)[number]["id"];
  grade: GradeId;
}) {
  return game === "number-trail" ? <NumberTrail grade={grade} /> : <ConceptMatch grade={grade} />;
}

const primary = "rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground";

function NumberTrail({ grade }: { grade: GradeId }) {
  const { t } = useProgress();
  const [round, setRound] = useState(0);
  const [step, setStep] = useState(0);
  const year = yearFor(grade);
  const questions = Array.from({ length: 5 }, (_, index) =>
    year[(round * 5 + index) % year.length]!.practice.find((q) => q.steps?.length)!,
  );
  const question = questions[step];

  return (
    <div>
      <ol
        className="mb-5 flex flex-wrap gap-3"
        aria-label={t({ en: "Trail progress", es: "Progreso del sendero" })}
      >
        {questions.map((q, index) => (
          <li
            key={q.id}
            aria-current={index === step ? "step" : undefined}
            className={cn(
              "grid size-12 place-items-center rounded-2xl border font-bold",
              index < step
                ? "border-success bg-success/20 text-success"
                : index === step
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card",
            )}
          >
            {index < step ? "✓" : index + 1}
          </li>
        ))}
      </ol>
      {question ? (
        <PracticeQuestion
          key={question.id}
          q={question}
          coach
          onCorrect={() => setStep(step + 1)}
        />
      ) : (
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="mb-4 text-2xl font-bold">
            {t({ en: "You lit the whole trail!", es: "¡Iluminaste todo el sendero!" })}
          </h2>
          <button
            className={primary}
            onClick={() => {
              setRound(round + 1);
              setStep(0);
            }}
          >
            {t({ en: "New trail", es: "Nuevo sendero" })}
          </button>
        </div>
      )}
    </div>
  );
}

function ConceptMatch({ grade }: { grade: GradeId }) {
  const { t } = useProgress();
  const [round, setRound] = useState(0);
  const [selected, select] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [mistake, setMistake] = useState<number | null>(null);
  const unique = [...new Map(yearFor(grade).map((day) => [day.skills[0]!.en, day])).values()];
  const roundSize = Math.min(4, unique.length);
  const lessons = Array.from(
    { length: roundSize },
    (_, index) => unique[(round * roundSize + index) % unique.length]!,
  );
  const ideas = lessons.map(
    (_, index) => (index + 1 + (round % Math.max(1, roundSize - 1))) % roundSize,
  );
  const missedLesson = mistake === null ? undefined : lessons[mistake];
  const complete = matched.length === roundSize;
  const option =
    "min-h-14 w-full rounded-2xl border-2 px-4 py-3 text-left font-semibold disabled:opacity-60";

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <p className="mb-4 font-semibold">
        {t({
          en: "Choose a lesson title, then pick its matching idea.",
          es: "Elige el título de una lección y luego su idea correspondiente.",
        })}
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <h2 className="font-bold">{t({ en: "Lesson titles", es: "Títulos de lecciones" })}</h2>
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              disabled={matched.includes(index) || mistake !== null}
              className={cn(
                option,
                selected === index ? "border-primary bg-primary/10" : "border-border",
              )}
              aria-pressed={selected === index}
              onClick={() => select(index)}
            >
              {matched.includes(index) ? "✓ " : ""}
              {t(lesson.skills[0]!)}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          <h2 className="font-bold">{t({ en: "Ideas", es: "Ideas" })}</h2>
          {ideas.map((index) => (
            <button
              key={lessons[index]!.id}
              disabled={selected === null || matched.includes(index) || mistake !== null}
              className={cn(option, "border-border")}
              onClick={() => {
                if (selected === index) {
                  setMatched([...matched, index]);
                  select(null);
                } else setMistake(selected);
              }}
            >
              {matched.includes(index) ? "✓ " : ""}
              {t(lessons[index]!.lesson[0]!.body)}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 font-semibold" role="status">
        {complete
          ? t({ en: "You matched every idea!", es: "¡Emparejaste todas las ideas!" })
          : `${matched.length} / ${roundSize} ${t({ en: "matched", es: "emparejados" })}`}
      </p>
      {missedLesson && (
        <SparkyCoach
          prompt={missedLesson.skills[0]!}
          steps={[
            {
              en: "Read your chosen lesson title. Look for the idea that explains its main topic.",
              es: "Lee el título elegido. Busca la idea que explica su tema principal.",
            },
            missedLesson.lesson[0]!.body,
          ]}
          finishLabel={{ en: "Back to matching", es: "Volver a emparejar" }}
          onFinish={() => setMistake(null)}
        />
      )}
      {complete && (
        <button
          className={cn(primary, "mt-4")}
          onClick={() => {
            setRound(round + 1);
            setMatched([]);
            select(null);
          }}
        >
          {t({ en: "New round", es: "Nueva ronda" })}
        </button>
      )}
    </div>
  );
}
