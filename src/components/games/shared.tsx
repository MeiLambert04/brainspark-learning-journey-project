import type { ReactNode } from "react";
export function Status({ children }: { children: ReactNode }) {
  return (
    <p className="bs-status" role="status" aria-live="polite" aria-atomic="true">
      {children}
    </p>
  );
}
export function download(content: string, name: string, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  // Give the browser time to begin the download; no gameplay timers are used.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export const PALETTE = [
  { name: "Turquoise", value: "#64bdb2" },
  { name: "Leaf green", value: "#8fae69" },
  { name: "Soft gold", value: "#e0bc69" },
  { name: "Rose", value: "#c98e89" },
  { name: "Lavender", value: "#9d9bbc" },
  { name: "Navy", value: "#193d56" },
  { name: "Cream", value: "#fff8e8" },
];
export function Swatches({
  color,
  onChange,
  colors = PALETTE,
}: {
  color: string;
  onChange: (value: string) => void;
  colors?: typeof PALETTE;
}) {
  return (
    <div className="bs-swatches" role="group" aria-label="Choose a color">
      {colors.map((c) => (
        <button
          key={c.name}
          className="bs-swatch"
          style={{ background: c.value }}
          aria-label={c.name}
          aria-pressed={color === c.value}
          onClick={() => onChange(c.value)}
        />
      ))}
    </div>
  );
}
