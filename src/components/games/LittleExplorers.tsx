import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Flower2,
  Layers3,
  Puzzle,
  Palette,
  Sprout,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import balance from "@/assets/mind-balance.jpg";
import breath from "@/assets/mind-breath.jpg";
import coloring from "@/assets/mind-coloring.jpg";
import match from "@/assets/mind-match.jpg";
import puzzle from "@/assets/mind-puzzle.jpg";
import story from "@/assets/mind-story.jpg";
import { GAMES } from "./catalog";
import {
  EXPLORER_INSTRUCTIONS,
  EXPLORER_LEVELS,
  type ExplorerGameProps,
  type ExplorerLevel,
} from "./explorer-level";
import "./games.css";
import "./little-explorers.css";

type ExplorerGame = Extract<(typeof GAMES)[number], { collection: "calm" }>;

const CARDS = {
  "nature-match": { art: match, icon: Sprout },
  "build-balance": { art: balance, icon: Layers3 },
  "calm-coloring": { art: coloring, icon: Palette },
  "story-builder": { art: story, icon: BookOpen },
  "puzzle-paths": { art: puzzle, icon: Puzzle },
  "breath-focus": { art: breath, icon: Flower2 },
};

type Preferences = {
  level: ExplorerLevel;
  quiet: boolean;
  sounds: boolean;
};

const DEFAULTS: Preferences = { level: "sprout", quiet: true, sounds: false };
const STORAGE_KEY = "brainspark-little-explorers-v1";

function usePreferences() {
  const [preferences, setPreferences] = useState(DEFAULTS);

  useEffect(() => {
    try {
      const saved: Partial<Preferences> | null = JSON.parse(
        localStorage.getItem(STORAGE_KEY) ?? "null",
      );
      if (saved) {
        setPreferences({
          level: EXPLORER_LEVELS.find(({ id }) => id === saved.level)?.id ?? DEFAULTS.level,
          quiet: typeof saved.quiet === "boolean" ? saved.quiet : DEFAULTS.quiet,
          sounds: saved.sounds === true,
        });
      }
    } catch {
      // Play is still available when storage is blocked.
    }
  }, []);

  function update(changes: Partial<Preferences>) {
    const next = { ...preferences, ...changes };
    setPreferences(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Keep the setting for this visit.
    }
  }

  return { preferences, update };
}

function ExplorerSettings({ preferences, update }: ReturnType<typeof usePreferences>) {
  return (
    <div className="explorer-settings">
      <fieldset>
        <legend>Play level</legend>
        <div className="explorer-levels">
          {EXPLORER_LEVELS.map(({ id, label, ageLabel }) => (
            <button
              key={id}
              type="button"
              className="bs-option"
              aria-pressed={preferences.level === id}
              onClick={() => update({ level: id })}
            >
              <strong>{label}</strong>
              <small>{ageLabel}</small>
            </button>
          ))}
        </div>
      </fieldset>
      <div className="explorer-sound">
        <button
          type="button"
          className="bs-option"
          aria-pressed={preferences.quiet}
          onClick={() => update({ quiet: !preferences.quiet })}
        >
          <VolumeX aria-hidden size={19} /> Quiet mode
        </button>
        <button
          type="button"
          className="bs-option"
          aria-pressed={!preferences.quiet && preferences.sounds}
          disabled={preferences.quiet}
          onClick={() => update({ sounds: !preferences.sounds })}
        >
          <Volume2 aria-hidden size={19} /> Sound effects
        </button>
      </div>
    </div>
  );
}

function useExplorerAudio({ quiet, sounds }: Preferences) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  const context = useRef<AudioContext | null>(null);
  const activeSpeech = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const speech = window.speechSynthesis;
    if (!speech) return;
    const findVoice = () =>
      setVoice(
        speech.getVoices().find(({ lang, localService }) => localService && /^en\b/i.test(lang)),
      );
    findVoice();
    speech.addEventListener("voiceschanged", findVoice);
    return () => {
      speech.removeEventListener("voiceschanged", findVoice);
      if (activeSpeech.current) speech.cancel();
    };
  }, []);

  useEffect(() => {
    if (quiet && activeSpeech.current) {
      activeSpeech.current = null;
      window.speechSynthesis.cancel();
    }
    if ((quiet || !sounds) && context.current?.state === "running") {
      void context.current.suspend().catch(() => undefined);
    }
  }, [quiet, sounds]);

  useEffect(
    () => () => {
      void context.current?.close().catch(() => undefined);
      context.current = null;
    },
    [],
  );

  function read(text: string) {
    if (quiet || !voice || typeof SpeechSynthesisUtterance === "undefined") return;
    const speech = window.speechSynthesis;
    if (activeSpeech.current) speech.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.78;
    utterance.volume = 0.5;
    activeSpeech.current = utterance;
    const finish = () => {
      if (activeSpeech.current === utterance) activeSpeech.current = null;
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    speech.speak(utterance);
  }

  async function chime() {
    if (quiet || !sounds || activeSpeech.current || !window.AudioContext) return;
    try {
      const audio = (context.current ??= new window.AudioContext());
      if (audio.state === "suspended") await audio.resume();
      if (audio.state !== "running") return;
      const start = audio.currentTime;
      const tone = audio.createOscillator();
      const envelope = audio.createGain();
      tone.type = "sine";
      tone.frequency.value = 440;
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(0.045, start + 0.035);
      envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
      tone.connect(envelope).connect(audio.destination);
      tone.start(start);
      tone.stop(start + 0.25);
    } catch {
      // A browser without audio access can still play every game.
    }
  }

  return { canRead: Boolean(voice), read, chime };
}

export function LittleExplorersCollection() {
  const settings = usePreferences();
  return (
    <div className="bs-games bs-little bs-calm-collection">
      <div className="bs-wrap">
        <nav className="bs-breadcrumb" aria-label="Game navigation">
          <Link to="/categories/$category" params={{ category: "game-center" }}>
            <ArrowLeft size={18} className="inline" aria-hidden /> Game Center
          </Link>
          <Link to="/mind-lab">Mind Lab</Link>
        </nav>
        <header className="explorer-hero">
          <Link to="/" className="explorer-brand">
            <img src="/favicon.png" alt="" width={96} height={96} />
            <span>
              Brain<span>Spark</span>
            </span>
          </Link>
          <div className="explorer-hero-heading">
            <div className="explorer-title">
              <Sprout aria-hidden />
              <h1>Calm Play Games</h1>
              <Sprout aria-hidden />
            </div>
            <p>
              Little Explorers <span aria-hidden>·</span> Ages 4–7
            </p>
          </div>
        </header>
        <section className="bs-grid" aria-label="Little Explorers games">
          {GAMES.filter((game) => game.collection === "calm").map((game) => {
            const { art, icon: Icon } = CARDS[game.id];
            return (
              <Link
                key={game.id}
                to="/games/$game"
                params={{ game: game.id }}
                className="bs-card explorer-card"
                aria-label={`Play ${game.title}`}
              >
                <div className="explorer-card-art">
                  <img src={art} alt="" />
                  <h2>{game.title}</h2>
                </div>
                <div className="explorer-card-caption">
                  <Icon className="explorer-card-icon" size={35} strokeWidth={1.7} aria-hidden />
                  <p>{EXPLORER_INSTRUCTIONS[game.id]}</p>
                  <ArrowRight className="explorer-play-arrow" size={22} aria-hidden />
                </div>
              </Link>
            );
          })}
        </section>
        <ExplorerSettings {...settings} />
      </div>
    </div>
  );
}

export function LittleExplorerGame({
  game,
  Player,
}: {
  game: ExplorerGame;
  Player: ComponentType<ExplorerGameProps>;
}) {
  const settings = usePreferences();
  const { preferences } = settings;
  const { canRead, read, chime } = useExplorerAudio(preferences);

  return (
    <div className="bs-games bs-little">
      <div className="bs-wrap">
        <nav className="bs-breadcrumb" aria-label="Game navigation">
          <Link to="/little-explorers">
            <ArrowLeft size={18} className="inline" aria-hidden /> All Little Explorers games
          </Link>
        </nav>
        <header className="bs-game-heading explorer-game-heading">
          <div>
            <h1>{game.title}</h1>
            <p>{EXPLORER_INSTRUCTIONS[game.id]}</p>
          </div>
          {canRead && (
            <button
              className="bs-btn"
              type="button"
              disabled={preferences.quiet}
              onClick={() => read(EXPLORER_INSTRUCTIONS[game.id])}
            >
              <Volume2 size={20} aria-hidden /> Hear instructions
            </button>
          )}
        </header>
        <ExplorerSettings {...settings} />
        <section
          className="bs-board"
          aria-label={game.title}
          onClick={(event) => {
            if ((event.target as Element).closest("button, [role=button]")) void chime();
          }}
          onKeyDown={(event) => {
            if (
              (event.key === "Enter" || event.key === " ") &&
              (event.target as Element).matches('[role="button"]:not(button)')
            ) {
              void chime();
            }
          }}
        >
          <Player key={`${game.id}-${preferences.level}`} level={preferences.level} />
        </section>
      </div>
    </div>
  );
}
