import { useEffect, useState } from "react";
import type { L } from "@/content/types";

export type Outfit = { color: string; hat: string; eyes: string; extra: string; name: string };
export const DEFAULT_OUTFIT: Outfit = { color: "navy", hat: "none", eyes: "round", extra: "none", name: "Sparky" };

export const COLORS: { id: string; fill: string; label: L }[] = [
  { id: "navy", fill: "#1e3a6e", label: { en: "Navy", es: "Azul marino" } },
  { id: "teal", fill: "#1f8a8a", label: { en: "Teal", es: "Turquesa" } },
  { id: "gold", fill: "#d9a420", label: { en: "Gold", es: "Dorado" } },
  { id: "coral", fill: "#d9645a", label: { en: "Coral", es: "Coral" } },
  { id: "violet", fill: "#6a4fa3", label: { en: "Violet", es: "Violeta" } },
  { id: "leaf", fill: "#4c8a3f", label: { en: "Leaf", es: "Hoja" } },
];
export const HATS: { id: string; label: L }[] = [
  { id: "none", label: { en: "No hat", es: "Sin sombrero" } },
  { id: "cap", label: { en: "Cap", es: "Gorra" } },
  { id: "grad", label: { en: "Graduation cap", es: "Birrete" } },
  { id: "crown", label: { en: "Crown", es: "Corona" } },
  { id: "beanie", label: { en: "Beanie", es: "Gorro" } },
];
export const EYES: { id: string; label: L }[] = [
  { id: "round", label: { en: "Round eyes", es: "Ojos redondos" } },
  { id: "glasses", label: { en: "Glasses", es: "Lentes" } },
  { id: "shades", label: { en: "Sunglasses", es: "Gafas de sol" } },
  { id: "happy", label: { en: "Happy eyes", es: "Ojos felices" } },
];
export const EXTRAS: { id: string; label: L }[] = [
  { id: "none", label: { en: "Nothing", es: "Nada" } },
  { id: "bow", label: { en: "Bow tie", es: "Moño" } },
  { id: "scarf", label: { en: "Scarf", es: "Bufanda" } },
  { id: "cape", label: { en: "Cape", es: "Capa" } },
];

export const TIPS: L[] = [
  { en: "Stuck? Read the question again slowly and underline the numbers.", es: "¿Atascado? Lee la pregunta despacio y subraya los números." },
  { en: "Mistakes help your brain grow. Try again!", es: "Los errores ayudan a tu cerebro a crecer. ¡Inténtalo otra vez!" },
  { en: "Before you believe something online, ask: who made this and why?", es: "Antes de creer algo en internet, pregunta: ¿quién lo hizo y por qué?" },
  { en: "A need is something you must have. A want is nice to have.", es: "Una necesidad es algo que debes tener. Un deseo es algo lindo de tener." },
  { en: "Take a short break, drink water, then come back.", es: "Toma un descanso corto, toma agua y regresa." },
  { en: "Explain what you learned to a friend — teaching helps you remember.", es: "Explícale a un amigo lo que aprendiste: enseñar te ayuda a recordar." },
];

const KEY = "brainspark-helper-v1";
export function useOutfit() {
  const [outfit, setOutfit] = useState<Outfit>(DEFAULT_OUTFIT);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setOutfit({ ...DEFAULT_OUTFIT, ...JSON.parse(raw) });
    } catch { /* ignore */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(outfit));
  }, [outfit, ready]);
  return [outfit, (p: Partial<Outfit>) => setOutfit((o) => ({ ...o, ...p }))] as const;
}
