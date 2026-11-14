import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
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
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title || "Games"} | BrainSpark` }] }),
  component: GamePage,
});
function GamePage() {
  const game = Route.useLoaderData();
  const Player = PLAYERS[game.id];
  const collection = game.collection === "calm" ? "/little-explorers" : "/mind-lab";
  return (
    <div className="bs-games">
      <div className="bs-wrap">
        <div className="bs-breadcrumb">
          <Link to={collection}>
            <ArrowLeft size={15} className="inline" />{" "}
            {game.collection === "calm" ? "All Calm Play games" : "All Mind Lab games"}
          </Link>
        </div>
        <header className="bs-game-heading">
          <div>
            <span className="bs-eyebrow">
              {game.collection === "calm" ? "Calm Play · K–3" : "Mind Lab · Grades 3–7"}
            </span>
            <h1>{game.title}</h1>
            <p>{game.skill} · Sound-free · Untimed</p>
          </div>
        </header>
        <section className="bs-board" aria-label={game.title}>
          <Player key={game.id} />
        </section>
        <p className="bs-mini-note" style={{ textAlign: "center", color: "#c1d7da" }}>
          Play at your own pace. Games start fresh when you leave this page.
        </p>
      </div>
    </div>
  );
}
