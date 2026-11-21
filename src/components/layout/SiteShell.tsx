import { Link } from "@tanstack/react-router";
import { BarChart3, Bot, GraduationCap, Home, Map } from "lucide-react";
import type { ReactNode } from "react";
import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { GRADES } from "@/content/grades";
import { cn } from "@/lib/utils";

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
    <div className="flex shrink-0 rounded-full bg-muted p-0.5 text-xs font-bold sm:p-1" role="group" aria-label="Language / Idioma">
      {(["en", "es"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "min-h-10 rounded-full px-2 uppercase transition-colors sm:min-h-0 sm:px-3 sm:py-1.5",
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
    <div className="site-shell min-h-screen">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-2.5 py-1 sm:gap-3 sm:px-4">
          <Link to="/" className="flex min-h-11 shrink-0 items-center gap-1.5 sm:gap-2">
            <img src="/favicon.png" alt="" className="size-8 object-contain sm:size-9" width={36} height={36} />
            <span className="font-display text-lg font-bold sm:text-xl">BrainSpark</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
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
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <Link
              to="/grades"
              className="flex min-h-11 max-w-28 items-center justify-center rounded-full border border-border px-2 text-center text-[11px] font-bold leading-tight sm:min-h-0 sm:max-w-none sm:px-3 sm:py-1.5 sm:text-xs"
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
          <p>© BrainSpark · {t(UI.promise)}</p>
          <p>{t(UI.privacy)}</p>
        </div>
      </footer>
      <nav className="site-bottom-nav fixed inset-x-3 z-30 grid grid-cols-5 rounded-2xl border border-border bg-card/95 p-1.5 shadow-pop backdrop-blur lg:hidden">
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            activeOptions={{ exact: n.to === "/" }}
            className="flex min-w-0 flex-col items-center gap-0.5 rounded-xl py-2 text-center text-[10px] leading-tight font-bold wrap-anywhere text-muted-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground sm:text-[11px]"
          >
            <n.icon className="size-5" />
            {t(n.label)}
          </Link>
        ))}
      </nav>
    </div>
  );
}
