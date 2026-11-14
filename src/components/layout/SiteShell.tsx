import { Link } from "@tanstack/react-router";
import { BarChart3, Bot, GraduationCap, Home, Map } from "lucide-react";
import type { ReactNode } from "react";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { GRADES } from "@/content/grades";
import { cn } from "@/lib/utils";
import logoIcon from "@/assets/brainspark-icon.png.asset.json";

const NAV = [
  { to: "/", label: UI.home, icon: Home },
  { to: "/grades", label: UI.grades, icon: GraduationCap },
  { to: "/dashboard", label: UI.progress, icon: BarChart3 },
  { to: "/helper", label: { en: "Helper", es: "Ayudante" }, icon: Bot },
  { to: "/roadmap", label: UI.roadmap, icon: Map },
] as const;

function LangSwitch() {
  const { lang, setLang } = useProgress();
  return (
    <div className="flex rounded-full bg-muted p-1 text-xs font-bold" role="group" aria-label="Language / Idioma">
      {(["en", "es"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "rounded-full px-3 py-1.5 uppercase transition-colors",
            lang === l ? "bg-card text-foreground shadow-soft" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { t, grade } = useProgress();
  const g = GRADES.find((x) => x.id === grade);
  return (
    <div className="min-h-screen pb-24 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <Link to="/" className="flex items-center gap-2">
            <img src={logoIcon.url} alt="BrainSpark logo" className="size-9 object-contain" width={36} height={36} />
            <span className="font-display text-xl font-bold">BrainSpark</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground"
              >
                {t(n.label)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/grades"
              className="hidden rounded-full border border-border px-3 py-1.5 text-xs font-bold sm:inline-block"
            >
              {g ? t(g.label) : t(UI.pickGrade)}
            </Link>
            <LangSwitch />
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mx-auto mt-20 max-w-6xl px-4 pb-10 text-sm text-muted-foreground">
        <div className="flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap gap-4">
            <p>© BrainSpark · {t(UI.promise)}</p>
            <Link to="/little-explorers" className="font-bold underline underline-offset-4">Calm Play · K–3</Link>
            <Link to="/mind-lab" className="font-bold underline underline-offset-4">Mind Lab · 3–7</Link>
          </div>
          <p>{t(UI.privacy)}</p>
        </div>
      </footer>
      <nav className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-5 rounded-2xl border border-border bg-card/95 p-1.5 shadow-pop backdrop-blur md:hidden">
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            activeOptions={{ exact: n.to === "/" }}
            className="flex flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-bold text-muted-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground"
          >
            <n.icon className="size-5" />
            {t(n.label)}
          </Link>
        ))}
      </nav>
    </div>
  );
}
