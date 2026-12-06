import { describe, expect, it } from "vitest";
import { READING_MODULES } from "./early-reading";

describe("Early reading for ages 4–7", () => {
  it("provides four distinct journeys progressing from letters to story comprehension", () => {
    expect(READING_MODULES.map((m) => m.id)).toEqual(["reading-first-sounds", "reading-blend-words", "reading-first-sentences", "reading-little-story"]);
    expect(new Set(READING_MODULES.flatMap((m) => m.quiz.map((q) => q.id))).size).toBe(16);
  });
  it("keeps beginner reading work within K–2, not older grades", () => {
    for (const module of READING_MODULES) expect(module.grades).toEqual(["K", "1", "2"]);
  });
  it("contains complete bilingual lessons and valid scored questions", () => {
    for (const module of READING_MODULES) {
      expect(module.lesson).toHaveLength(3);
      expect(module.practice).toHaveLength(3);
      expect(module.quiz).toHaveLength(4);
      for (const q of module.quiz) {
        const answer = q.options[q.answer];
        expect(answer?.en.length).toBeGreaterThan(0);
        expect(answer?.es.length).toBeGreaterThan(0);
        expect(q.prompt.es.length).toBeGreaterThan(0);
      }
    }
  });
});