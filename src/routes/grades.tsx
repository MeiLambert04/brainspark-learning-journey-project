import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap } from "lucide-react";
import { GradePicker } from "@/components/brand/GradePicker";
import { PageTitle } from "@/components/layout/PageTitle";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { GRADES } from "@/content/grades";

export const Route = createFileRoute("/grades")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Pick your grade — BrainSpark" },
      { name: "description", content: "Choose Kindergarten through Grade 12 and BrainSpark adapts its look and lessons to you." },
      { property: "og:title", content: "Pick your grade — BrainSpark" },
      { property: "og:description", content: "From Sprout (K–2) to Pro (9–12), BrainSpark grows with you." },
    ],
  }),
  component: GradesPage,
});

function GradesPage() {
  const { t, grade } = useProgress();
  const g = GRADES.find((x) => x.id === grade);
  return (
    <div className="interior-frame">
      <PageTitle title={t(UI.pickGrade)} icon={<GraduationCap />} description={t(UI.allGrades)} />
      <GradePicker />
      {g && (
        <div className="animate-pop mt-8 flex flex-col items-start gap-4 rounded-3xl bg-accent p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-bold text-accent-foreground">
            {t({ en: "You picked", es: "Elegiste" })} {t(g.label)} 🎉
          </p>
          <Link to="/" className="page-action shadow-pop">
            {t(UI.explore)} <ArrowRight className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
