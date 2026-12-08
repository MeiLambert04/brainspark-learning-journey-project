import { createFileRoute } from "@tanstack/react-router";
import { Bot, Images, Palette, Route as RouteIcon, Layers, Map, Users } from "lucide-react";
import { PageTitle } from "@/components/layout/PageTitle";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "What's coming — BrainSpark roadmap" },
      { name: "description", content: "Planned BrainSpark features: AI tutor, creative studio, project gallery, life simulator and more." },
      { property: "og:title", content: "What's coming — BrainSpark roadmap" },
      { property: "og:description", content: "See what BrainSpark is building next." },
    ],
  }),
  component: Roadmap,
});

const ITEMS = [
  { icon: Bot, title: { en: "AI Tutor", es: "Tutor con IA" }, body: { en: "A patient helper that asks guiding questions instead of giving answers, with safety filters and parent controls.", es: "Un ayudante paciente que hace preguntas guía en vez de dar respuestas, con filtros de seguridad y control parental." } },
  { icon: Palette, title: { en: "Creative Studio", es: "Estudio Creativo" }, body: { en: "Draw, compose beats and write stories right in the browser.", es: "Dibuja, crea ritmos y escribe historias en el navegador." } },
  { icon: Images, title: { en: "Project Gallery", es: "Galería de Proyectos" }, body: { en: "Share creations in a moderated, class-only space.", es: "Comparte creaciones en un espacio moderado solo para la clase." } },
  { icon: RouteIcon, title: { en: "Life Simulator", es: "Simulador de Vida" }, body: { en: "Practice real-life decisions — jobs, budgets, trips — with pretend money.", es: "Practica decisiones reales — trabajos, presupuestos, viajes — con dinero de juego." } },
  { icon: Layers, title: { en: "More modules & grades", es: "Más módulos y grados" }, body: { en: "Math, science, English, coding, AI, entrepreneurship and music for every grade band.", es: "Matemáticas, ciencias, inglés, programación, IA, emprendimiento y música para cada nivel." } },
  { icon: Users, title: { en: "Family & teacher accounts", es: "Cuentas para familias y docentes" }, body: { en: "Optional accounts with parental consent to save progress across devices.", es: "Cuentas opcionales con permiso de los padres para guardar el progreso." } },
];

function Roadmap() {
  const { t } = useProgress();
  return (
    <div className="interior-frame">
      <PageTitle
        title={t({ en: "What's coming next", es: "Lo que viene" })}
        icon={<Map />}
        description={t({ en: "These features are planned and not built yet.", es: "Estas funciones están planeadas y aún no existen." })}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {ITEMS.map((it) => (
          <div key={it.title.en} className="rounded-3xl border border-dashed border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground"><it.icon className="size-6" /></span>
              <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-bold text-muted-foreground">{t(UI.soon)}</span>
            </div>
            <h2 className="mt-4 text-xl font-bold">{t(it.title)}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t(it.body)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
