import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Bot } from "lucide-react";
import { useState } from "react";
import { useProgress } from "@/lib/progress";
import { COLORS, DEFAULT_OUTFIT, EXTRAS, EYES, HATS, TIPS, useOutfit, type Outfit } from "@/lib/helper";
import { HelperAvatar } from "@/components/brand/Helper";
import { HelperChat } from "@/components/brand/HelperChat";
import { PageTitle } from "@/components/layout/PageTitle";
import type { L } from "@/content/types";
import { cn } from "@/lib/utils";

const isChatAvailable = createServerFn({ method: "GET" }).handler(
  () => Boolean(process.env["OPENAI_API_KEY"]?.trim()),
);

export const Route = createFileRoute("/helper")({
  loader: () => isChatAvailable(),
  head: () => ({
    meta: [
      { title: "My Helper & Wardrobe — BrainSpark" },
      { name: "description", content: "Meet your BrainSpark helper and dress it up in your own style with hats, glasses, colors and more." },
      { property: "og:title", content: "My Helper & Wardrobe — BrainSpark" },
      { property: "og:description", content: "Customize your BrainSpark learning helper." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HelperPage,
});

function Row({ title, items, value, onPick }: { title: L; items: { id: string; label: L }[]; value: string; onPick: (id: string) => void }) {
  const { t } = useProgress();
  return (
    <div>
      <h3 className="mb-2 text-sm font-bold uppercase text-muted-foreground">{t(title)}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => (
          <button key={i.id} onClick={() => onPick(i.id)} aria-pressed={value === i.id}
            className={cn("rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              value === i.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary")}>
            {t(i.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

function HelperPage() {
  const { t, grade } = useProgress();
  const chatAvailable = Route.useLoaderData();
  const [outfit, set] = useOutfit();
  const [tip, setTip] = useState(0);
  const pick = (k: keyof Outfit) => (id: string) => set({ [k]: id });

  return (
    <div className="interior-frame">
      <PageTitle
        title={t({ en: "My helper & wardrobe", es: "Mi ayudante y su armario" })}
        icon={<Bot />}
        description={t({ en: "Dress up your helper in your own style. It saves on this device.", es: "Viste a tu ayudante con tu propio estilo. Se guarda en este dispositivo." })}
      />
      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="rounded-3xl border border-border bg-card p-6 text-center">
          <HelperAvatar outfit={outfit} className="mx-auto h-auto w-full max-w-64" />
          <p className="mt-2 font-display text-2xl font-bold">{outfit.name || "Sparky"}</p>
          <div className="mt-4 rounded-2xl bg-muted p-4 text-left">
            <p className="text-xs font-bold uppercase text-muted-foreground">{t({ en: "Helper tip", es: "Consejo" })}</p>
            <p className="mt-1">{t(TIPS[tip]!)}</p>
            <button onClick={() => setTip((tip + 1) % TIPS.length)} className="page-action mt-3 text-sm">
              {t({ en: "Another tip", es: "Otro consejo" })}
            </button>
          </div>
          {chatAvailable ? (
            <HelperChat name={outfit.name || "Sparky"} grade={grade} />
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              {t({ en: "AI chat is unavailable.", es: "El chat con IA no está disponible." })}
            </p>
          )}
        </div>

        <div className="space-y-6 rounded-3xl border border-border bg-card p-5 sm:p-6">
          <div>
            <label htmlFor="hname" className="mb-2 block text-sm font-bold uppercase text-muted-foreground">{t({ en: "Name", es: "Nombre" })}</label>
            <input id="hname" maxLength={16} value={outfit.name} onChange={(e) => set({ name: e.target.value })}
              className="w-full rounded-xl border border-border bg-card px-4 py-2" />
          </div>
          <div>
            <h3 className="mb-2 text-sm font-bold uppercase text-muted-foreground">{t({ en: "Color", es: "Color" })}</h3>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button key={c.id} onClick={() => set({ color: c.id })} aria-pressed={outfit.color === c.id} aria-label={t(c.label)} title={t(c.label)}
                  style={{ background: c.fill }}
                  className={cn("size-11 rounded-full border-4", outfit.color === c.id ? "border-foreground" : "border-transparent")} />
              ))}
            </div>
          </div>
          <Row title={{ en: "Hats", es: "Sombreros" }} items={HATS} value={outfit.hat} onPick={pick("hat")} />
          <Row title={{ en: "Eyes & glasses", es: "Ojos y lentes" }} items={EYES} value={outfit.eyes} onPick={pick("eyes")} />
          <Row title={{ en: "Extras", es: "Extras" }} items={EXTRAS} value={outfit.extra} onPick={pick("extra")} />
          <button onClick={() => set(DEFAULT_OUTFIT)} className="text-sm font-semibold text-muted-foreground underline">
            {t({ en: "Reset outfit", es: "Restablecer" })}
          </button>
        </div>
      </div>
    </div>
  );
}
