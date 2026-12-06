import { useEffect, useRef, useState } from "react";
import { Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/lib/progress";
import type { Lang } from "@/content/types";
import { narrationLanguage } from "@/lib/read-aloud";

let stopActiveSpeech: (() => void) | undefined;

export function SpeakButton({ text }: { text: string }) {
  const { lang } = useProgress();
  return <NarrationButton lang={lang} text={text} />;
}

export function NarrationButton({ lang, text }: { lang: Lang; text: string }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState(false);
  const stop = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    setSupported("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return () => stop.current?.();
  }, [text, lang]);

  const speak = () => {
    if (!supported) return;
    if (stop.current) {
      stop.current();
      return;
    }

    stopActiveSpeech?.();
    setError(false);
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = narrationLanguage(lang);
    utterance.rate = 0.85;
    const voice = synth.getVoices().find((candidate) => candidate.lang.split("-")[0] === lang);
    if (voice) utterance.voice = voice;

    const finish = () => {
      if (stop.current !== cancel) return;
      stop.current = undefined;
      stopActiveSpeech = undefined;
      setSpeaking(false);
    };
    const cancel = () => {
      finish();
      synth.cancel();
    };

    stop.current = cancel;
    stopActiveSpeech = cancel;
    utterance.onend = finish;
    utterance.onerror = (event) => {
      if (stop.current !== cancel) return;
      finish();
      if (event.error !== "interrupted" && event.error !== "canceled") setError(true);
    };
    setSpeaking(true);
    try {
      synth.speak(utterance);
    } catch {
      finish();
      setError(true);
    }
  };
  const labels = speaking
    ? { en: "Stop reading", es: "Detener lectura" }
    : { en: "Read aloud", es: "Leer en voz alta" };
  const label = labels[lang];
  return (
    <span className="inline-flex shrink-0 flex-col items-start gap-1">
      <Button
        type="button"
        variant="outline"
        onClick={speak}
        disabled={supported !== true}
        aria-label={label}
        aria-pressed={speaking}
        title={label}
        className="h-11 min-w-11 px-3"
      >
        {speaking ? <Square aria-hidden /> : <Volume2 aria-hidden />}
        <span className="sr-only sm:not-sr-only">{label}</span>
      </Button>
      {(supported === false || error) && (
        <span
          role={error ? "status" : undefined}
          className="max-w-40 text-xs text-muted-foreground"
        >
          {
            (supported === false
              ? {
                  en: "Reading aloud isn’t supported on this browser.",
                  es: "Este navegador no admite lectura en voz alta.",
                }
              : {
                  en: "Audio could not play. Try again.",
                  es: "No se pudo reproducir el audio. Intenta de nuevo.",
                })[lang]
          }
        </span>
      )}
    </span>
  );
}
