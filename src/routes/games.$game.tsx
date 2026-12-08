import { createFileRoute, notFound } from "@tanstack/react-router";
import { MindLabGame } from "@/components/games/MindLabGame";
import { LittleExplorerGame } from "@/components/games/LittleExplorers";
import { getGame, type GameId } from "@/components/games/catalog";
import {
  NatureMatch,
  BuildBalance,
  CalmColoring,
  StoryBuilder,
  PuzzlePaths,
  BreathFocus,
} from "@/components/games/CalmGames";
import {
  LogicQuest,
  CreateDesign,
  StrategyTrails,
  WordExplorer,
  ScienceLab,
  AdventureCreator,
} from "@/components/games/LabGames";
import "@/components/games/games.css";

const PLAYERS = {
  "nature-match": NatureMatch,
  "build-balance": BuildBalance,
  "calm-coloring": CalmColoring,
  "story-builder": StoryBuilder,
  "puzzle-paths": PuzzlePaths,
  "breath-focus": BreathFocus,
  "logic-quest": LogicQuest,
  "create-design": CreateDesign,
  "strategy-trails": StrategyTrails,
  "word-explorer": WordExplorer,
  "science-lab": ScienceLab,
  "adventure-creator": AdventureCreator,
} satisfies Record<GameId, React.ComponentType>;
export const Route = createFileRoute("/games/$game")({
  loader: ({ params }) => {
    const game = getGame(params.game);
    if (!game) throw notFound();
    return game;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.title || "Games"} | BrainSpark` },
    { name: "description", content: loaderData?.description ?? "Play a BrainSpark learning game." },
    { property: "og:title", content: `${loaderData?.title || "Games"} | BrainSpark` },
    { property: "og:description", content: loaderData?.description ?? "Play a BrainSpark learning game." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GamePage,
});
function GamePage() {
  const game = Route.useLoaderData();
  if (game.collection === "calm")
    return <LittleExplorerGame key={game.id} game={game} Player={PLAYERS[game.id]} />;
  return <MindLabGame key={game.id} game={game} Player={PLAYERS[game.id]} />;
}
