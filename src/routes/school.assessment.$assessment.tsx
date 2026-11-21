import { createFileRoute, notFound } from "@tanstack/react-router";
import { ClipboardList } from "lucide-react";
import { PageBackLink, PageTitle } from "@/components/layout/PageTitle";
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
    <div className="interior-frame interior-frame-reading">
      <PageTitle
        title={t(exam.title)}
        icon={<ClipboardList />}
        eyebrow={t(grade.label)}
        back={
          <PageBackLink to="/categories/$category" params={{ category: "school" }}>
            {t({ en: "Back to School", es: "Volver a Escuela" })}
          </PageBackLink>
        }
        description={
          <>
            {exam.questions.length} {t({ en: "questions", es: "preguntas" })} · {exam.passPercent}%{" "}
            {t({ en: "to pass", es: "para aprobar" })}
          </>
        }
      />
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
