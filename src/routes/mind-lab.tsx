import { createFileRoute } from "@tanstack/react-router";
import { MindLabCollection } from "@/components/games/GameCollection";
export const Route = createFileRoute("/mind-lab")({
  head: () => ({
    meta: [
      { property: "og:title", content: "Mind Lab \u00b7 Games for Ages 9\u201315 | BrainSpark" },
      { property: "og:description", content: "Quiet logic, design, science and storytelling challenges for ages 9\u201315." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
