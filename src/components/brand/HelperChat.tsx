import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function HelperChat({ name, grade, context }: { name: string; grade: string | null; context?: string }) {
  const { t } = useProgress();
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat", body: { grade } }), [grade]);
  const { messages, sendMessage, status, error, stop, setMessages } = useChat({ transport });
  const [text, setText] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [messages, status]);
  useEffect(() => { if (!busy) input.current?.focus(); }, [busy]);

  const send = () => {
    const v = text.trim();
    if (!v || busy) return;
    sendMessage({ text: context ? `Adventure context: ${context}. Guide me step by step without giving away puzzle solutions. My question: ${v}` : v });
    setText("");
  };

  return (
    <div className="mt-4 rounded-2xl border border-border bg-background p-3 text-left">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase text-muted-foreground">{t({ en: `Talk with ${name}`, es: `Habla con ${name}` })}</p>
        {messages.length > 0 && (
          <button onClick={() => setMessages([])} className="text-xs font-semibold text-muted-foreground underline">
            {t({ en: "New chat", es: "Nuevo chat" })}
          </button>
        )}
      </div>
      <div className="mt-2 max-h-80 space-y-2 overflow-y-auto">
        {messages.length === 0 && (
          <p className="text-sm text-muted-foreground">
            {t({
              en: "Ask me a question. Messages are sent to the AI service, not saved in your progress. Please don’t share personal information.",
              es: "Hazme una pregunta. Los mensajes se envían al servicio de IA y no se guardan en tu progreso. No compartas información personal.",
            })}
          </p>
        )}
        {messages.map((m) => (
          <div key={m.id} className={cn("whitespace-pre-wrap text-sm", m.role === "user" ? "ml-8 rounded-2xl bg-primary px-3 py-2 text-primary-foreground" : "mr-4")}>
            {m.parts.map((p, i) => (p.type === "text" ? <span key={i}>{p.text}</span> : null))}
          </div>
        ))}
        {status === "submitted" && <p className="text-sm text-muted-foreground">{t({ en: `${name} is thinking…`, es: `${name} está pensando…` })}</p>}
        {error && <p className="text-sm text-destructive">{t({ en: "Sorry, I couldn't answer. Try again in a moment.", es: "Lo siento, no pude responder. Intenta de nuevo." })}</p>}
        <div ref={end} />
      </div>
      <div className="mt-2 flex gap-2">
        <textarea ref={input} rows={2} value={text} maxLength={500} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder={t({ en: "Type a question…", es: "Escribe una pregunta…" })}
          className="flex-1 resize-none rounded-xl border border-border bg-card px-3 py-2 text-sm" />
        <button onClick={busy ? stop : send} className="page-action self-end text-sm">
          {busy ? t({ en: "Stop", es: "Parar" }) : t({ en: "Send", es: "Enviar" })}
        </button>
      </div>
    </div>
  );
}
