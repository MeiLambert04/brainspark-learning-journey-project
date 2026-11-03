import { l, mc, type RawQ, type Unit } from "../core";
import type { L } from "../../types";

const p = (s: string): L => {
  const [en, es] = s.split("|");
  return l(en!.trim(), (es ?? en)!.trim());
};

/** [prompt, correct, wrong1, wrong2, explain] — each "English | Español". */
export type SQ = [string, string, string, string, string];

/** A subject unit (science, history, languages…) built from a fixed bank of reasoning questions. */
export function S(emoji: string, skill: string, idea: string, example: string, qs: SQ[]): Unit {
  return {
    emoji,
    skill: p(skill),
    idea: p(idea),
    example: () => p(example),
    make: (n): RawQ[] =>
      qs.map((q, i) => {
        const k = (i + n) % qs.length;
        const [pr, ok, w1, w2, ex] = qs[k]!;
        return mc(p(pr), p(ok), [p(w1), p(w2)], p(ex), n + i);
      }),
  };
}
