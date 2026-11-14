import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Leaf, VolumeX, Clock, Heart } from "lucide-react";
import { GAMES, type Collection } from "./catalog";
import { Scene } from "./Scene";
import "./games.css";

export function GameCollection({ collection }: { collection: Collection }) {
  const calm = collection === "calm";
  return (
    <div className="bs-games">
      <div className={`bs-wrap ${calm ? "" : "bs-lab"}`}>
        <div className="bs-breadcrumb">
          <Link to="/">
            <ArrowLeft size={15} className="inline" /> BrainSpark home
          </Link>
          <span aria-hidden="true">/</span>
          <span>Play & explore</span>
        </div>
        <header className="bs-hero">
          <div className="bs-collection-switch" aria-label="Game collections">
            <Link to="/little-explorers" aria-current={calm ? "page" : undefined}>
              Calm Play · K–3
            </Link>
            <Link to="/mind-lab" aria-current={!calm ? "page" : undefined}>
              Mind Lab · 3–7
            </Link>
          </div>
          <span className="bs-eyebrow">
            {calm ? "Little Explorers · Kindergarten–Grade 3" : "Curious minds · Grades 3–7"}
          </span>
          <h1>
            {calm ? (
              <>
                Small discoveries.
                <br />
                <em>Wonderful possibilities.</em>
              </>
            ) : (
              <>
                Welcome to <em>Mind Lab.</em>
              </>
            )}
          </h1>
          <p className="bs-subtitle">
            {calm
              ? "Six gentle games for growing minds. A little nature, a little imagination, and plenty of room to go at your own pace."
              : "Follow your curiosity. Solve a mystery, build a world, or try an experiment—there’s more than one way to be brilliant."}
          </p>
          <div className="bs-promise">
            <span>
              <VolumeX size={16} /> Sound-free
            </span>
            <span>
              <Clock size={16} /> No timers
            </span>
            <span>
              <Leaf size={16} /> Gentle, steady play
            </span>
          </div>
        </header>
        <section className="bs-grid" aria-label={calm ? "Calm Play games" : "Mind Lab games"}>
          {GAMES.filter((game) => game.collection === collection).map((game) => (
            <Link
              key={game.id}
              to="/games/$game"
              params={{ game: game.id }}
              className="bs-card"
              aria-label={`Play ${game.title}`}
            >
              <div className="bs-card-art">
                <Scene theme={game.theme} />
                <h2 className="bs-card-title">{game.title}</h2>
              </div>
              <div className="bs-card-body">
                <span className="bs-skill">{game.skill}</span>
                <p>{game.description}</p>
                <span className="bs-play-link">
                  Let’s explore <ArrowRight size={19} />
                </span>
              </div>
            </Link>
          ))}
        </section>
        <aside className="bs-care-note">
          <Heart size={24} className="shrink-0 mt-1" />
          <p>
            <strong>Made for your own pace.</strong> No scores to chase, no countdowns, no flashing
            effects. Explore together or independently. Grade 3 learners are welcome in either
            collection. Games start fresh when you leave; you can download artwork and stories to
            keep them.
          </p>
        </aside>
      </div>
    </div>
  );
}
