import { Link } from "@tanstack/react-router";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import type { GAMES } from "./catalog";
import { MIND_LEVELS, type MindGameProps, type MindLevel } from "./mind-levels";
import "./mind-lab.css";

const SOUND_KEY = "brainspark-mind-lab-sound";
type LabGame = Extract<(typeof GAMES)[number], { collection: "lab" }>;

export function MindLabGame({
  game,
  Player,
}: {
  game: LabGame;
  Player: ComponentType<MindGameProps>;
}) {
  const [level, setLevel] = useState<MindLevel>("explore");
  const [sound, setSound] = useState(false);
  const context = useRef<AudioContext | null>(null);
  const enabled = useRef(false);

  useEffect(() => {
    try {
      enabled.current = localStorage.getItem(SOUND_KEY) === "on";
      setSound(enabled.current);
    } catch {
      // Sound remains optional when storage is blocked.
    }
    return () => {
      void context.current?.close().catch(() => undefined);
      context.current = null;
    };
  }, []);

  function toggleSound() {
    const next = !enabled.current;
    enabled.current = next;
    setSound(next);
    if (!next) void context.current?.suspend().catch(() => undefined);
    try {
      localStorage.setItem(SOUND_KEY, next ? "on" : "off");
    } catch {
      // The sound preference remains available until leaving the page.
    }
  }

  async function playSound() {
    if (!enabled.current || !window.AudioContext) return;
    try {
      const audio = (context.current ??= new AudioContext());
      if (audio.state === "suspended") await audio.resume();
      if (!enabled.current || audio.state !== "running") return;
      const now = audio.currentTime;
      const note = audio.createOscillator();
      const volume = audio.createGain();
      note.type = "sine";
      note.frequency.value = 392;
      volume.gain.setValueAtTime(0, now);
      volume.gain.linearRampToValueAtTime(0.035, now + 0.025);
      volume.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      note.connect(volume).connect(audio.destination);
      note.start(now);
      note.stop(now + 0.2);
    } catch {
      // Gameplay does not depend on audio support.
    }
  }

  return (
    <div className="bs-games mind-lab">
      <div className="bs-wrap">
        <nav className="mind-nav" aria-label="Game navigation">
          <Link to="/mind-lab">
            <ArrowLeft size={18} aria-hidden /> All Mind Lab games
          </Link>
        </nav>
        <header className="mind-game-heading">
          <p>Mind Lab · Ages 9–15</p>
          <h1>{game.title}</h1>
          <div>{game.skill} · Untimed</div>
        </header>
        <div className="mind-controls">
          <fieldset>
            <legend>Difficulty</legend>
            <div className="mind-levels">
              {MIND_LEVELS.map(({ id, label, ages }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={level === id}
                  onClick={() => setLevel(id)}
                >
                  <strong>{label}</strong>
                  <small>{ages}</small>
                </button>
              ))}
            </div>
          </fieldset>
          <button type="button" className="mind-sound" aria-pressed={sound} onClick={toggleSound}>
            {sound ? <Volume2 size={19} aria-hidden /> : <VolumeX size={19} aria-hidden />} Sound
            effects
          </button>
        </div>
        <p className="mind-reset-note">Changing difficulty starts a fresh round.</p>
        <section
          className="bs-board"
          aria-label={game.title}
          onClick={(event) => {
            if ((event.target as Element).closest("button:not(:disabled)")) void playSound();
          }}
        >
          <Player key={level} level={level} />
        </section>
      </div>
    </div>
  );
}
