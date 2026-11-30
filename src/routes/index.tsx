import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lightbulb, MessageCircleQuestion, Hand, Globe2 } from "lucide-react";
import hero from "@/assets/brainspark-hero.webp";
import { CATEGORIES } from "@/content/categories";
import { GRADES } from "@/content/grades";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { CategoryIcon } from "@/components/brand/Icon";
import { StatusBadge } from "@/components/brand/StatusBadge";
import { getModule } from "@/content/modules";
import { moduleProgress } from "@/lib/learning";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BrainSpark — K–12 learning for the real world" },
      { name: "description", content: "Learn how the world works. Lessons, games, money skills and more for Kindergarten through Grade 12, in English and Spanish." },
      { property: "og:title", content: "BrainSpark — K–12 learning for the real world" },
      { property: "og:description", content: "Learn it. Try it. Question it. Use it in real life." },
    ],
  }),
  component: Index,
});

const PILLARS = [
  { icon: Lightbulb, l: { en: "Learn it", es: "Apréndelo" } },
  { icon: Hand, l: { en: "Try it", es: "Pruébalo" } },
  { icon: MessageCircleQuestion, l: { en: "Question it", es: "Cuestiónalo" } },
  { icon: Globe2, l: { en: "Use it", es: "Úsalo" } },
];

function Index() {
  const { t, grade, modules } = useProgress();
  const g = GRADES.find((x) => x.id === grade);
  const inProgress = Object.entries(modules).find(([, m]) => m.done.length > 0 && m.done.length < 5);
  const inMod = inProgress ? getModule(inProgress[0]) : undefined;

  return (
    <div className="relative overflow-hidden bg-night text-night-foreground">
      <div className="gold-sparks pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <section className="relative">
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.05fr_1fr] md:py-20">
          <div className="animate-pop">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-night">
              K–12 · English & Español
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              {t(UI.tagline)}
            </h1>
            <p className="mt-5 max-w-lg text-lg opacity-85">{t(UI.intro)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={grade ? "/learn/$module" : "/grades"}
                params={{ module: "money-basics" }}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-extrabold text-night shadow-pop transition-transform hover:-translate-y-0.5"
              >
                {t(UI.start)} <ArrowRight className="size-5" />
              </Link>
              <Link to="/grades" className="inline-flex min-h-14 items-center rounded-full border-2 border-gold/60 px-7 py-4 text-base font-extrabold hover:border-gold">
                {g ? `${t(g.label)} · ${t(UI.changeGrade)}` : t(UI.pickGrade)}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {PILLARS.map((p) => (
                <span key={p.l.en} className="inline-flex items-center gap-1.5 rounded-full bg-night-foreground/10 px-3 py-1.5 text-sm font-semibold">
                  <p.icon className="size-4" /> {t(p.l)}
                </span>
              ))}
            </div>
          </div>
          <div className="relative isolate overflow-hidden rounded-[2rem] shadow-soft">
            <img
              src={hero}
              width={1374}
              height={1145}
              alt={t({
                en: "Two kids discover a glowing lightbulb above a book, surrounded by a rocket, a sprout, a planet, and a Bitcoin coin.",
                es: "Dos niños descubren una bombilla brillante sobre un libro, rodeados de un cohete, un brote, un planeta y una moneda de Bitcoin.",
              })}
              className="block h-auto w-full"
            />
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <span className="hero-bulb-glow" />
              <span className="hero-twinkle left-[13%] top-[12%] [--hero-delay:150ms]" />
              <span className="hero-twinkle left-[36%] top-[22%] [--hero-delay:550ms]" />
              <span className="hero-twinkle left-[67%] top-[7%] [--hero-delay:850ms]" />
              <span className="hero-twinkle left-[79%] top-[31%] [--hero-delay:350ms]" />
              <span className="hero-glint left-[29%] top-[10%] [--hero-delay:300ms]" />
              <span className="hero-glint left-[87%] top-[14%] [--hero-delay:1050ms]" />
              <span className="hero-glint left-[91%] top-[34%] [--hero-delay:1700ms]" />
            </div>
          </div>
        </div>
      </section>

      {inMod && inProgress && (
        <section className="relative mx-auto max-w-6xl px-4">
          <Link
            to="/learn/$module"
            params={{ module: inMod.id }}
            className="card-lift flex items-center justify-between gap-4 rounded-3xl border border-gold/40 bg-night-soft p-5 text-night-foreground"
          >
            <div>
              <p className="text-xs font-bold uppercase opacity-80">{t(UI.continue)}</p>
              <p className="font-display text-lg font-bold">{t(inMod.title)}</p>
            </div>
            <span className="font-display text-2xl font-bold">{moduleProgress(inProgress[1].done).percent}%</span>
          </Link>
        </section>
      )}

      <section className="relative mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-gold sm:text-4xl">{t(UI.nineWorlds)}</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/categories/$category"
              params={{ category: c.slug }}
              className="card-lift group relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-night-foreground/10 bg-night-soft p-6 text-night-foreground"
            >
              <div className="flex items-start justify-between">
                <span className={`grid size-14 place-items-center rounded-2xl ${c.tone.soft} ${c.tone.text}`}>
                  <CategoryIcon name={c.icon} className="size-7" />
                </span>
                <StatusBadge live={c.status === "live"} />
              </div>
              <div>
                <h3 className="text-xl font-bold">{t(c.title)}</h3>
                <p className="font-semibold text-gold">{t(c.line)}</p>
                <p className="mt-2 text-sm opacity-75">{t(c.description)}</p>
              </div>
              <span className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-gold px-6 py-3 text-base font-extrabold text-night shadow-pop">
                {t({ en: "Explore", es: "Explorar" })} <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
