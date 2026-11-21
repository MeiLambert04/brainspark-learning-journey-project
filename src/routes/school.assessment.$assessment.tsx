import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SchoolAssessment } from "@/components/learn/SchoolAssessment";
import { getSchoolAssessment } from "@/content/school-assessments";
import { finalUnlocked } from "@/content/exams";
import { GRADES } from "@/content/grades";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/school/assessment/$assessment")({
  loader: ({ params }) => {
    if (!getSchoolAssessment(params.assessment)) throw notFound();
  },
  component: AssessmentPage,
});

function AssessmentPage() {
  const { assessment } = Route.useParams();
  const exam = getSchoolAssessment(assessment)!;
  const { t, exams, hydrated, recordExam } = useProgress();
  const locked = exam.kind === "final" && !finalUnlocked(exam.grade, exams);
  const grade = GRADES.find(({ id }) => id === exam.grade)!;
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        to="/categories/$category"
        params={{ category: "school" }}
        className="inline-flex items-center gap-2 font-semibold text-muted-foreground"
      >
        <ArrowLeft size={18} aria-hidden /> {t({ en: "Back to School", es: "Volver a Escuela" })}
      </Link>
      <header className="my-6">
        <p className="font-semibold text-muted-foreground">{t(grade.label)}</p>
        <h1 className="my-2 text-3xl font-bold">{t(exam.title)}</h1>
        <p>
          {exam.questions.length} {t({ en: "questions", es: "preguntas" })} · {exam.passPercent}%{" "}
          {t({ en: "to pass", es: "para aprobar" })}
        </p>
      </header>
      {locked ? (
        <p className="rounded-2xl border border-border bg-card p-5">
          {hydrated
            ? t({
                en: "Pass the unit tests for this grade to unlock the final.",
                es: "Aprueba los exámenes de unidad de este grado para desbloquear el examen final.",
              })
            : t({ en: "Checking test progress…", es: "Comprobando el progreso…" })}
        </p>
      ) : (
        <SchoolAssessment
          key={exam.id}
          questions={exam.questions}
          passPercent={exam.passPercent}
          onSubmit={({ percent }) => recordExam(exam.id, percent)}
        />
      )}
    </div>
  );
}
