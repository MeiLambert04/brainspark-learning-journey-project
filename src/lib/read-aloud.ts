import type { ChoiceQuestion, Lang } from "@/content/types";

/** Read only the displayed question and choices, never its answer or hint. */
export function questionNarration(question: ChoiceQuestion, lang: Lang): string {
  const choice = lang === "es" ? "Opción" : "Choice";
  return [question.prompt[lang], ...question.options.map((option, index) =>
    `${choice} ${index + 1}. ${option[lang]}`,
  )].join(". ");
}

export const narrationLanguage = (lang: Lang) => lang === "es" ? "es-ES" : "en-US";