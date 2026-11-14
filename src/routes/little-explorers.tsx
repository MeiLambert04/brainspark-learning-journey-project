import { createFileRoute } from "@tanstack/react-router";
import { GameCollection } from "@/components/games/GameCollection";
export const Route = createFileRoute("/little-explorers")({
  head: () => ({
    meta: [
      { title: "Little Explorers · Calm Play K–3 | BrainSpark" },
      {
        name: "description",
        content: "Six quiet, untimed nature and creativity games for Kindergarten through Grade 3.",
      },
    ],
  }),
  component: () => <GameCollection collection="calm" />,
});
