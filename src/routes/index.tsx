import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lightbulb, MessageCircleQuestion, Hand, Globe2 } from "lucide-react";
import heroAsset from "@/assets/brainspark-kids-golden.jpg.asset.json";
const hero = heroAsset.url;
import { CATEGORIES } from "@/content/categories";
import { GRADES } from "@/content/grades";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { CategoryIcon } from "@/components/brand/Icon";
import { StatusBadge } from "@/components/brand/StatusBadge";
import { getModule } from "@/content/modules";
import { moduleProgress } from "@/lib/learning";
import "@/components/games/games.css";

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
              <Link to="/grades" className="rounded-full border-2 border-gold/60 px-5 py-3.5 text-sm font-bold hover:border-gold">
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
          <div className="relative">
            <img
              src={hero}
              width={832}
              height={692}
              alt="Two kids looking up at the BrainSpark logo with a rocket, planet, plant and Bitcoin coin on a golden background"
              className="rounded-[2rem] shadow-soft"
            />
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

      <section className="relative mx-auto max-w-6xl px-4 pt-12" aria-label="BrainSpark games">
        <div className="bs-home-invite">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-200">Little Explorers · K–3</span>
            <h2>Calm Play Games</h2>
            <p>Little discoveries, big imaginations. Six quiet games inspired by nature, creativity, and mindful moments.</p>
            <Link to="/little-explorers">Explore Calm Play →</Link>
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-200">Curious minds · Grades 3–7</span>
            <h2>Mind Lab</h2>
            <p>Crack a code, design a world, or try an experiment. Six thoughtful challenges, with all the time you need.</p>
            <Link to="/mind-lab">Enter Mind Lab →</Link>
          </div>
        </div>
      </section>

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
              <ArrowRight className="mt-auto size-5 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
