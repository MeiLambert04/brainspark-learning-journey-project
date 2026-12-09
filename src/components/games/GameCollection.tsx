import { SparkQuest } from "./SparkQuest";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenText,
  Compass,
  FlaskConical,
  Map,
  Palette,
  Puzzle,
} from "lucide-react";
import { PageBackLink, PageTitle } from "@/components/layout/PageTitle";
import logic from "@/assets/mind-lab/logic.webp";
import design from "@/assets/mind-lab/design.webp";
import strategy from "@/assets/mind-lab/strategy.webp";
import words from "@/assets/mind-lab/words.webp";
import science from "@/assets/mind-lab/science.webp";
import adventure from "@/assets/mind-lab/adventure.webp";
import { GAMES } from "./catalog";
import "./games.css";
import "./mind-lab.css";

const CARDS = {
  "logic-quest": { art: logic, Icon: Puzzle, accent: "aqua" },
  "create-design": { art: design, Icon: Palette, accent: "violet" },
  "strategy-trails": { art: strategy, Icon: Map, accent: "gold" },
  "word-explorer": { art: words, Icon: BookOpenText, accent: "orange" },
  "science-lab": { art: science, Icon: FlaskConical, accent: "aqua" },
  "adventure-creator": { art: adventure, Icon: Compass, accent: "violet" },
};

export function MindLabCollection() {
  return (
    <div className="bs-games mind-lab">
      <div className="interior-frame">
        <PageTitle
          title={<>Mind <em>Lab</em></>}
          icon={<Compass />}
          eyebrow="Ages 9–15"
          description="Crack a code, build a world, or follow a question. Choose a game and play at your own pace."
          back={
            <PageBackLink to="/categories/$category" params={{ category: "game-center" }}>
              Game Center
            </PageBackLink>
          }
          relatedLink={<Link to="/little-explorers">Little Explorers</Link>}
        />
        <section className="bs-grid" aria-label="Mind Lab games">
          {GAMES.filter((game) => game.collection === "lab").map((game) => {
            const { art, Icon, accent } = CARDS[game.id];
            return (
              <Link
                key={game.id}
                to="/games/$game"
                params={{ game: game.id }}
                className="mind-card"
                data-accent={accent}
                aria-label={`Play ${game.title}`}
              >
                <img src={art} alt="" width={768} height={512} />
                <div className="mind-card-body">
                  <div className="mind-card-heading">
                    <Icon size={24} aria-hidden />
                    <h2>{game.title}</h2>
                  </div>
                  <p>{game.description}</p>
                  <span className="page-action">
                    Play <ArrowRight size={18} aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>
        <SparkQuest hard />
      </div>
    </div>
  );
}
