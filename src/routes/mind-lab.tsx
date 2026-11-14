import { createFileRoute } from "@tanstack/react-router";
import { GameCollection } from "@/components/games/GameCollection";
export const Route = createFileRoute("/mind-lab")({
  head: () => ({
    meta: [
      { title: "Mind Lab · Games for Grades 3–7 | BrainSpark" },
      {
        name: "description",
        content:
          "Quiet challenges in logic, design, strategy, words, science, and storytelling for grades 3–7.",
      },
    ],
  }),
  component: () => <GameCollection collection="lab" />,
});
