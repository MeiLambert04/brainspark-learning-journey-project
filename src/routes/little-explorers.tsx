import { createFileRoute } from "@tanstack/react-router";
import { LittleExplorersCollection } from "@/components/games/LittleExplorers";
export const Route = createFileRoute("/little-explorers")({
  head: () => ({
    meta: [
      { title: "Calm Play Games for Ages 4–7 | BrainSpark Little Explorers" },
      {
        name: "description",
        content: "Six gentle nature and creativity games for ages 4–7.",
      },
    ],
  }),
  component: LittleExplorersCollection,
});
