import { useProgress } from "@/lib/progress";
import { UI } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function StatusBadge({ live, className }: { live: boolean; className?: string }) {
  const { t } = useProgress();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold",
        live ? "bg-success/15 text-success" : "bg-muted text-muted-foreground",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", live ? "bg-success" : "bg-muted-foreground/60")} />
      {t(live ? UI.open : UI.soon)}
    </span>
  );
}
