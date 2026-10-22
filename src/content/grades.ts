import type { BandId, GradeId, L } from "./types";

export const GRADES: { id: GradeId; label: L; band: BandId }[] = [
  { id: "K", label: { en: "Kindergarten", es: "Kínder" }, band: "sprout" },
  { id: "1", label: { en: "Grade 1", es: "1.er grado" }, band: "sprout" },
  { id: "2", label: { en: "Grade 2", es: "2.º grado" }, band: "sprout" },
  { id: "3", label: { en: "Grade 3", es: "3.er grado" }, band: "explorer" },
  { id: "4", label: { en: "Grade 4", es: "4.º grado" }, band: "explorer" },
  { id: "5", label: { en: "Grade 5", es: "5.º grado" }, band: "explorer" },
  { id: "6", label: { en: "Grade 6", es: "6.º grado" }, band: "navigator" },
  { id: "7", label: { en: "Grade 7", es: "7.º grado" }, band: "navigator" },
  { id: "8", label: { en: "Grade 8", es: "8.º grado" }, band: "navigator" },
  { id: "9", label: { en: "Grade 9", es: "9.º grado" }, band: "pro" },
  { id: "10", label: { en: "Grade 10", es: "10.º grado" }, band: "pro" },
  { id: "11", label: { en: "Grade 11", es: "11.º grado" }, band: "pro" },
  { id: "12", label: { en: "Grade 12", es: "12.º grado" }, band: "pro" },
];

export const BANDS: Record<BandId, { name: L; range: L; emoji: string; vibe: L }> = {
  sprout: { name: { en: "Sprout", es: "Brote" }, range: { en: "K–2", es: "K–2" }, emoji: "🌱", vibe: { en: "Big colors, playful steps", es: "Colores grandes y pasos divertidos" } },
  explorer: { name: { en: "Explorer", es: "Explorador" }, range: { en: "Grades 3–5", es: "3.º–5.º" }, emoji: "🧭", vibe: { en: "Curious missions and challenges", es: "Misiones y retos curiosos" } },
  navigator: { name: { en: "Navigator", es: "Navegante" }, range: { en: "Grades 6–8", es: "6.º–8.º" }, emoji: "🛰️", vibe: { en: "Deeper ideas, real-world links", es: "Ideas profundas y vida real" } },
  pro: { name: { en: "Pro", es: "Pro" }, range: { en: "Grades 9–12", es: "9.º–12.º" }, emoji: "🚀", vibe: { en: "Mature, focused, future-ready", es: "Maduro, enfocado, listo para el futuro" } },
};

export function bandForGrade(g: GradeId | null): BandId {
  return GRADES.find((x) => x.id === g)?.band ?? "explorer";
}
