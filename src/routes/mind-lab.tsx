import { createFileRoute } from "@tanstack/react-router";
import { MindLabCollection } from "@/components/games/GameCollection";
export const Route = createFileRoute("/mind-lab")({
  head: () => ({
    meta: [
      { title: "Mind Lab · Games for Ages 9–15 | BrainSpark" },
      {
        name: "description",
        content:
          "Quiet challenges in logic, design, strategy, words, science, and storytelling for ages 9–15.",
      },
    ],
  }),
  component: MindLabCollection,
});
