import { CreativeActivities, PrivateProjectGallery } from "@/components/games/CreativeActivities";
import { ExtraSchoolGames } from "@/components/learn/ExtraSchoolGames";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import woodlandArt from "@/assets/mind-match.jpg";
import questArt from "@/assets/mind-lab/logic.webp";
import { getCategory } from "@/content/categories";
import { getModule } from "@/content/modules";
import { BANDS } from "@/content/grades";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { CategoryIcon } from "@/components/brand/Icon";
import { StatusBadge } from "@/components/brand/StatusBadge";
import { moduleProgress } from "@/lib/learning";
import { SchoolGameCards } from "@/components/learn/SchoolGames";
import { SchoolYear } from "@/components/learn/SchoolYear";
import { HandsOnProjects } from "@/components/learn/HandsOnProjects";
import { PageTitle } from "@/components/layout/PageTitle";

export const Route = createFileRoute("/categories/$category")({
  loader: ({ params }) => {
    const c = getCategory(params.category);
    if (!c) throw notFound();
    return { title: c.title.en, line: c.description.en };
  },
  head: ({ loaderData }) => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: loaderData ? `${loaderData.title} — BrainSpark` : "BrainSpark" },
      { name: "description", content: loaderData?.line ?? "" },
      { property: "og:title", content: loaderData ? `${loaderData.title} — BrainSpark` : "BrainSpark" },
      { property: "og:description", content: loaderData?.line ?? "" },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  const c = getCategory(category)!;
  const { t, modules } = useProgress();
  const mods = c.moduleIds.map(getModule).filter((m) => !!m);

  return (
    <div className="interior-frame">
      <PageTitle
        title={t(c.title)}
        icon={<CategoryIcon name={c.icon} />}
        eyebrow={<StatusBadge live={c.status === "live"} className="bg-gold/15 text-gold [&>span]:bg-current" />}
        description={
          <>
            <p className="font-bold text-gold">{t(c.line)}</p>
            <p className="mt-1">{t(c.description)}</p>
          </>
        }
      />
      {c.slug === "money-bitcoin" && (
        <p className="mt-4 inline-block rounded-2xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">💡 {t(UI.fictional)}</p>
      )}

      {c.slug === "school" && (
        <>
          <nav aria-label={t({ en: "More ways to learn", es: "Más maneras de aprender" })} className="mt-6 flex flex-wrap gap-3">
            <Link to="/categories/$category" params={{ category: "early-reading" }} className="page-action">
              {t({ en: "Early Reading · Ages 4–7", es: "Primeras lecturas · Edades 4–7" })}
            </Link>
            <Link to="/categories/$category" params={{ category: "hands-on-projects" }} className="page-action">
              {t({ en: "Hands-on Projects", es: "Proyectos prácticos" })}
            </Link>
          </nav>
          <SchoolGameCards />
          <ExtraSchoolGames />
          <SchoolYear />
        </>
      )}
      {c.slug === "hands-on-projects" && <HandsOnProjects />}
      {c.slug === "creative-studio" && <CreativeActivities />}
      {c.slug === "project-gallery" && <PrivateProjectGallery />}
      {c.slug === "game-center" && (
        <section className="collection-cards" aria-label={t({ en: "Game collections", es: "Colecciones de juegos" })}>
          {([
            {
              to: "/little-explorers",
              tone: "little",
              title: "Little Explorers",
              image: woodlandArt,
              description: { en: "Calm Play Games · Ages 4–7", es: "Juegos tranquilos · Edades 4–7" },
            },
            {
              to: "/mind-lab",
              tone: "mind",
              title: "Mind Lab",
              image: questArt,
              description: { en: "Creative challenges · Ages 9–15", es: "Retos creativos · Edades 9–15" },
            },
          ] as const).map(({ to, tone, title, image, description }) => (
            <Link key={to} to={to} className={`card-lift collection-feature collection-feature-${tone}`}>
              <img src={image} alt="" />
              <div className="collection-feature-body">
                <div>
                  <h2>{title}</h2>
                  <p>{t(description)}</p>
                </div>
                <span className="page-action">
                  {t({ en: "Play", es: "Jugar" })} <ArrowRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </section>
      )}
      {mods.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-bold">{t(UI.lessonsHere)}</h2>
          <div className="grid gap-4">
            {mods.map((m) => {
              const p = moduleProgress(modules[m.id]?.done ?? []);
              return (
                <Link
                  key={m.id}
                  to="/learn/$module"
                  params={{ module: m.id }}
                  className="card-lift flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground">
                      {t(UI.recommended)} {m.bands.map((b) => t(BANDS[b].range)).join(", ")}
                    </p>
                    <h3 className="mt-1 text-xl font-bold">{t(m.title)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t(m.summary)}</p>
                  </div>
                  <span className="page-action shrink-0 self-start text-sm sm:self-auto">
                    {p.done ? `${p.percent}%` : t(UI.startModule)} <ArrowRight className="size-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {c.upcoming.length > 0 && <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">{t(UI.plannedHere)}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.upcoming.map((u) => (
            <div key={u.en} className="flex items-center gap-3 rounded-2xl border border-dashed border-border bg-muted/50 p-4">
              <Clock className="size-5 text-muted-foreground" />
              <span className="font-semibold">{t(u)}</span>
              <span className="ml-auto text-xs font-bold text-muted-foreground">{t(UI.soon)}</span>
            </div>
          ))}
        </div>
      </section>}
    </div>
  );
}
