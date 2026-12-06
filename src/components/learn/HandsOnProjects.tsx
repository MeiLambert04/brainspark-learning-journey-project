import { Clock } from "lucide-react";
import { HANDS_ON_PROJECTS } from "@/content/hands-on-projects";
import { useProgress } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";

export function HandsOnProjects() {
  const { t } = useProgress();
  const materialsLabel = t({ en: "What you need", es: "Lo que necesitas" });
  const stepsLabel = t({ en: "What to do", es: "Qué hacer" });

  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-3">
      {HANDS_ON_PROJECTS.map((project) => (
        <details
          key={project.id}
          className="rounded-3xl border border-border bg-card p-5 shadow-soft"
        >
          <summary className="cursor-pointer rounded-2xl p-1 focus-visible:outline-2 focus-visible:outline-primary">
            <span className="ml-2 text-xl font-bold">
              <span className="mr-2" aria-hidden>
                {project.icon}
              </span>
              {t(project.title)}
            </span>
            <span className="mt-2 block text-sm text-muted-foreground">{t(project.summary)}</span>
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
              <Clock className="size-4" aria-hidden /> {t(project.time)}
            </span>
          </summary>
          <div className="mt-5 space-y-5 border-t border-border pt-4">
            <section>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold">{materialsLabel}</h2>
                <SpeakButton text={[materialsLabel, ...project.materials.map(t)].join(". ")} />
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {project.materials.map((item) => (
                  <li key={item.en}>{t(item)}</li>
                ))}
              </ul>
            </section>
            <section>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold">{stepsLabel}</h2>
                <SpeakButton
                  text={project.steps.map((step, index) => `${index + 1}. ${t(step)}`).join(" ")}
                />
              </div>
              <ol className="mt-2 list-decimal space-y-2 pl-5">
                {project.steps.map((step) => (
                  <li key={step.en}>{t(step)}</li>
                ))}
              </ol>
            </section>
            <div className="flex flex-wrap items-start justify-between gap-2 rounded-2xl bg-accent p-3 text-accent-foreground">
              <p className="min-w-0 flex-1 font-semibold">{t(project.question)}</p>
              <SpeakButton text={t(project.question)} />
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
