import { describe, expect, it } from "vitest";
import { questionNarration, narrationLanguage } from "./read-aloud";
import { READING_MODULES } from "@/content/modules/early-reading";

describe("Question narration", () => {
  it("reads the question and every choice, without leaking scoring or hints", () => {
    const text = questionNarration({ id: "sample", prompt: { en: "Which letter?", es: "¿Qué letra?" }, options: [{ en: "M", es: "M" }, { en: "S", es: "S" }], answer: 1,
      hint: { en: "secret hint", es: "pista secreta" }, explain: { en: "secret answer", es: "respuesta secreta" } }, "en");
    expect(text).toBe("Which letter?. Choice 1. M. Choice 2. S");
    expect(text).not.toContain("secret");
  });
  it("uses Spanish text and a Spanish voice language", () => {
    const question = READING_MODULES[0]?.quiz[0];
    if (!question) throw new Error("Missing reading question");
    expect(questionNarration(question, "es")).toContain(question.prompt.es);
    expect(questionNarration(question, "es")).toContain("Opción 1. M");
    expect(narrationLanguage("es")).toBe("es-ES");
    expect(narrationLanguage("en")).toBe("en-US");
  });
});