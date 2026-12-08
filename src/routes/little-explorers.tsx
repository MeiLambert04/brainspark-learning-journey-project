import { createFileRoute } from "@tanstack/react-router";
import { LittleExplorersCollection } from "@/components/games/LittleExplorers";
export const Route = createFileRoute("/little-explorers")({
  head: () => ({
    meta: [
      { property: "og:title", content: "Calm Play Games for Ages 4\u20137 | BrainSpark Little Explorers" },
      { property: "og:description", content: "Six gentle nature and creativity games for ages 4\u20137." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Calm Play Games for Ages 4–7 | BrainSpark Little Explorers" },
      {
        name: "description",
        content: "Six gentle nature and creativity games for ages 4–7.",
      },
    ],
  }),
  component: LittleExplorersCollection,
});
