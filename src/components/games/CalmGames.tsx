import { NarrationButton } from "@/components/learn/SpeakButton";
import { useRef, useState, type CSSProperties } from "react";
import {
  createLucideIcon,
  Flower2,
  Leaf,
  Shell,
  Sprout,
  TreeDeciduous,
  Turtle,
} from "lucide-react";
import puzzleArtwork from "@/assets/little-explorers/puzzle.webp";
import storyArtwork from "@/assets/little-explorers/story.webp";
import type { ExplorerGameProps } from "./explorer-level";
import { download, PALETTE, Status, Swatches } from "./shared";

const Butterfly = createLucideIcon("Butterfly", [
  [
    "path",
    {
      d: "M12 10C10 5 6 3 3.5 4.5 1.5 5.7 2.5 11 7 12c-5 1-4 7-1 7 2.5 0 4.5-2 6-5 1.5 3 3.5 5 6 5 3 0 4-6-1-7 4.5-1 5.5-6.3 3.5-7.5C18 3 14 5 12 10Z",
      key: "wings",
    },
  ],
  ["path", { d: "M12 9v7m0-7c-.2-1.1-1-2.1-2-2.5M12 9c.2-1.1 1-2.1 2-2.5", key: "body" }],
]);

const NATURE = [
  { Icon: Leaf, name: "leaf", colors: "fill-[#d2e5a7] text-[#406939]" },
  { Icon: Butterfly, name: "butterfly", colors: "fill-[#f8bd66] text-[#80471e]" },
  { Icon: Flower2, name: "flower", colors: "fill-[#f5cae3] text-[#8b4169]" },
  { Icon: Turtle, name: "turtle", colors: "fill-[#a9ded0] text-[#285e54]" },
  { Icon: Shell, name: "shell", colors: "fill-[#f6d0b1] text-[#85523b]" },
  { Icon: TreeDeciduous, name: "tree", colors: "fill-[#c4dcae] text-[#3d6546]" },
];
function shuffled<T>(items: T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}
const MATCH_DECKS = {
  sprout: [0, 1, 2, 1, 2, 0],
  bloom: [0, 1, 2, 3, 2, 0, 3, 1],
  trail: [0, 1, 2, 3, 4, 5, 2, 4, 0, 5, 1, 3],
};

export function NatureMatch({ level = "trail" }: ExplorerGameProps) {
  const faceUp = level === "sprout";
  const [cards, setCards] = useState(MATCH_DECKS[level]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [message, setMessage] = useState(
    faceUp ? "Find two pictures that look the same." : "Choose two cards to see what’s hiding.",
  );
  const mismatch = open.length === 2 && cards[open[0]!] !== cards[open[1]!];
  function flip(index: number) {
    if (open.includes(index) || matched.includes(index) || mismatch) return;
    const next = [...open, index];
    setOpen(next);
    if (next.length === 2) {
      if (cards[next[0]!] === cards[next[1]!]) {
        const found = [...matched, ...next];
        setMatched(found);
        setOpen([]);
        setMessage(
          found.length === cards.length
            ? "You found every pair! What lovely noticing."
            : "You found a pair! Choose two more.",
        );
      } else
        setMessage(
          faceUp
            ? "Those pictures are different. Try another pair."
            : "Two different discoveries. Look closely, then turn them over when you’re ready.",
        );
    } else setMessage(`You found a ${NATURE[cards[index]!]!.name}. Can you find its pair?`);
  }
  return (
    <>
      <h2>Find the woodland pairs</h2>
      <p className="bs-instruction">
        {faceUp ? "Tap two matching pictures." : "Tap two cards to find a pair. Take your time."}
      </p>
      <div className="bs-memory" style={{ "--memory-columns": faceUp ? 3 : 4 } as CSSProperties}>
        {cards.map((item, i) => {
          const visible = faceUp || open.includes(i) || matched.includes(i);
          const { Icon, name, colors } = NATURE[item]!;
          return (
            <button
              key={i}
              data-open={visible}
              data-matched={matched.includes(i)}
              aria-pressed={open.includes(i)}
              aria-label={
                visible
                  ? `Card ${i + 1}: ${name}${matched.includes(i) ? ", matched" : ""}`
                  : `Card ${i + 1}: face down`
              }
              disabled={matched.includes(i) || (mismatch && !open.includes(i))}
              onClick={() => flip(i)}
            >
              {visible ? (
                <Icon
                  className={`bs-memory-picture ${colors}`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              ) : (
                <Sprout className="bs-memory-cover" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
      <Status>{message}</Status>
      <div className="bs-actions">
        {mismatch && (
          <button
            className="bs-btn"
            onClick={() => {
              setOpen([]);
              setMessage("Choose another pair.");
            }}
          >
            {faceUp ? "Try another pair" : "Turn these over"}
          </button>
        )}
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setCards(shuffled(cards));
            setOpen([]);
            setMatched([]);
            setMessage("A new woodland! Choose two cards.");
          }}
        >
          New woodland
        </button>
      </div>
    </>
  );
}

const STONES = [
  { name: "Large stone", width: 240, color: "#aab8a5", radius: "50%" },
  { name: "Wide wood block", width: 205, color: "#dabb91", radius: "8px" },
  { name: "Medium stone", width: 170, color: "#c8b7d1", radius: "48%" },
  { name: "Small wood block", width: 135, color: "#e5c59e", radius: "8px" },
  { name: "Tiny oval", width: 100, color: "#e3b4a3", radius: "50%" },
];
const STACK_PIECES = { sprout: [0, 2, 4], bloom: [2, 0, 4, 1], trail: [2, 0, 4, 1, 3] };

export function BuildBalance({ level = "trail" }: ExplorerGameProps) {
  const pieces = STACK_PIECES[level];
  const [stack, setStack] = useState<number[]>([]);
  const [message, setMessage] = useState("Which piece would make a sturdy base?");
  function add(index: number) {
    if (stack.includes(index)) return;
    const top = stack.at(-1);
    if (top !== undefined && STONES[index]!.width >= STONES[top]!.width) {
      setMessage(
        "That piece is wider than the one below. Try a smaller piece, or move the top one.",
      );
      return;
    }
    const next = [...stack, index];
    setStack(next);
    setMessage(
      next.length === pieces.length
        ? "A beautifully balanced tower! Big at the bottom, small at the top."
        : "It balances! Which smaller piece comes next?",
    );
  }
  return (
    <>
      <h2>A little tower of calm</h2>
      <p className="bs-instruction">
        Tap a piece to stack it. Put wider pieces below smaller ones.
      </p>
      <div className="bs-stack" aria-label={`Tower with ${stack.length} pieces`}>
        {stack.map((index) => (
          <div
            key={index}
            className="bs-stone"
            style={{
              width: `${STONES[index]!.width}px`,
              maxWidth: "90%",
              background: STONES[index]!.color,
              borderRadius: STONES[index]!.radius,
            }}
          >
            {STONES[index]!.name}
          </div>
        ))}
      </div>
      <div className="bs-options">
        {pieces.map((i) => (
          <button
            className="bs-option explorer-stack-option"
            key={i}
            onClick={() => add(i)}
            disabled={stack.includes(i)}
            aria-label={STONES[i]!.name}
          >
            <span
              className="explorer-stack-sample"
              aria-hidden
              style={{
                width: STONES[i]!.width / 4,
                background: STONES[i]!.color,
                borderRadius: STONES[i]!.radius,
              }}
            />
            {level !== "sprout" && STONES[i]!.name}
          </button>
        ))}
      </div>
      <Status>{message}</Status>
      <div className="bs-actions">
        <button
          className="bs-btn bs-btn-secondary"
          disabled={!stack.length}
          onClick={() => {
            setStack(stack.slice(0, -1));
            setMessage("There’s room to try a different piece.");
          }}
        >
          Undo piece
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setStack([]);
            setMessage("A fresh start. Try the largest piece first.");
          }}
        >
          Start again
        </button>
      </div>
    </>
  );
}

type ColorRegion = {
  id: string;
  label: string;
  path: string;
  transform?: string;
  detail?: boolean;
};

const PICTURES: { id: string; title: string; icon: string; regions: ColorRegion[] }[] = [
  {
    id: "garden",
    title: "Flower",
    icon: "🌼",
    regions: [
      { id: "stem", label: "stem", path: "M252 175H268V350H252Z", detail: true },
      { id: "leaf-left", label: "left leaf", path: "M255 295Q126 296 139 209Q239 201 255 295Z" },
      { id: "leaf-right", label: "right leaf", path: "M265 289Q397 292 381 200Q280 197 265 289Z" },
      ...[-60, -30, 0, 30, 60].map((angle, i) => ({
        id: `petal-${i}`,
        label: `petal ${i + 1}`,
        path: "M260 205Q190 125 260 45Q330 125 260 205Z",
        transform: `rotate(${angle} 260 205)`,
        detail: i === 1 || i === 3,
      })),
      {
        id: "center",
        label: "flower center",
        path: "M260 159A40 40 0 1 1 260 239A40 40 0 1 1 260 159Z",
      },
      { id: "pot", label: "flowerpot", path: "M185 326H335L316 397H204Z" },
    ],
  },
  {
    id: "rabbit",
    title: "Rabbit",
    icon: "🐇",
    regions: [
      { id: "tail", label: "tail", path: "M337 251A35 35 0 1 1 337 321A35 35 0 1 1 337 251Z" },
      {
        id: "body",
        label: "body",
        path: "M179 346C127 296 168 217 236 218C323 215 346 284 334 344Z",
      },
      {
        id: "ear-left",
        label: "left ear",
        path: "M193 175C128 120 141 53 167 53C197 51 221 125 226 163Z",
      },
      {
        id: "ear-right",
        label: "right ear",
        path: "M230 161C234 92 260 49 286 60C315 73 287 141 272 176Z",
      },
      {
        id: "head",
        label: "head",
        path: "M139 200C141 141 296 134 301 206C309 272 154 284 139 200Z",
      },
      {
        id: "nose",
        label: "nose",
        path: "M205 222Q220 198 236 222Q221 245 205 222Z",
        detail: true,
      },
      {
        id: "paw",
        label: "paw",
        path: "M223 316C236 283 303 287 299 335C285 355 229 357 223 316Z",
        detail: true,
      },
    ],
  },
  {
    id: "hills",
    title: "Mountain",
    icon: "🏔️",
    regions: [
      { id: "sky", label: "sky", path: "M0 0H520V420H0Z" },
      { id: "sun", label: "sun", path: "M389 44A48 48 0 1 1 389 140A48 48 0 1 1 389 44Z" },
      { id: "mountains", label: "mountains", path: "M0 298L155 73L266 221L344 147L520 317Z" },
      { id: "summit", label: "snowy peak", path: "M102 151L155 73L212 149L160 131Z", detail: true },
      { id: "meadow", label: "meadow", path: "M0 420V267Q191 345 520 253V420Z" },
      {
        id: "stream",
        label: "stream",
        path: "M282 308L334 302Q305 342 397 420H305Q222 354 282 308Z",
      },
    ],
  },
];

export function CalmColoring({ level = "trail" }: ExplorerGameProps) {
  const [picture, setPicture] = useState(PICTURES[0]!);
  return (
    <>
      <h2>Pick a picture</h2>
      <div className="bs-options" role="group" aria-label="Choose a picture">
        {PICTURES.map((option) => (
          <button
            key={option.id}
            className="bs-option"
            aria-pressed={picture.id === option.id}
            onClick={() => setPicture(option)}
          >
            <span className="explorer-choice-icon" aria-hidden>
              {option.icon}
            </span>{" "}
            {option.title}
          </button>
        ))}
      </div>
      <PaintPicture key={picture.id} picture={picture} level={level} />
    </>
  );
}

function PaintPicture({
  picture,
  level,
}: {
  picture: (typeof PICTURES)[number];
  level: NonNullable<ExplorerGameProps["level"]>;
}) {
  const [color, setColor] = useState(PALETTE[0]!.value);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Record<string, string>[]>([]);
  const svg = useRef<SVGSVGElement>(null);
  const detailed = level !== "sprout";

  function paint(id: string) {
    if (fills[id] === color) return;
    setHistory([...history, fills]);
    setFills({ ...fills, [id]: color });
  }

  return (
    <>
      <p className="bs-instruction mt-4">Pick a color. Tap a shape to paint.</p>
      <Swatches
        color={color}
        onChange={setColor}
        colors={
          level === "sprout"
            ? PALETTE.slice(0, 4)
            : level === "bloom"
              ? PALETTE.slice(0, 6)
              : PALETTE
        }
      />
      <div className="bs-canvas">
        <svg
          ref={svg}
          viewBox="0 0 520 420"
          role="group"
          aria-label={`${picture.title} coloring picture`}
        >
          <rect width="520" height="420" fill="#fffdf5" />
          {!detailed && picture.id === "garden" && (
            <path d="M260 175V350" stroke="#7c9c75" strokeWidth="10" />
          )}
          {picture.regions
            .filter((region) => detailed || !region.detail)
            .map(({ id, label, path, transform }) => (
              <path
                key={id}
                d={path}
                transform={transform}
                fill={fills[id] ?? "#fffdf5"}
                stroke="#37594f"
                strokeWidth="3"
                role="button"
                tabIndex={0}
                aria-label={`Color ${label}`}
                onClick={() => paint(id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    paint(id);
                  }
                }}
              />
            ))}
          {picture.id === "rabbit" && (
            <path
              aria-hidden="true"
              pointerEvents="none"
              fill="#37594f"
              d="M184 205a7 7 0 1 0 0 .01ZM262 205a7 7 0 1 0 0 .01Z"
            />
          )}
        </svg>
      </div>
      <div className="bs-actions">
        <button
          className="bs-btn"
          onClick={() => {
            if (svg.current)
              download(
                new XMLSerializer().serializeToString(svg.current),
                `my-brainspark-${picture.id}.svg`,
                "image/svg+xml",
              );
          }}
        >
          Save picture
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          disabled={!history.length}
          onClick={() => {
            setFills(history.at(-1)!);
            setHistory(history.slice(0, -1));
          }}
        >
          Undo color
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          disabled={!Object.keys(fills).length}
          onClick={() => {
            setHistory([...history, fills]);
            setFills({});
          }}
        >
          Clear picture
        </button>
      </div>
    </>
  );
}

const STORY_CHOICES = [
  {
    label: "A friend",
    items: [
      { icon: "🦊", name: "Fox", phrase: "a curious fox" },
      { icon: "🐢", name: "Turtle", phrase: "a kind turtle" },
      { icon: "🐇", name: "Rabbit", phrase: "a brave rabbit" },
      { icon: "🦉", name: "Owl", phrase: "a thoughtful owl" },
    ],
  },
  {
    label: "A place",
    items: [
      { icon: "🌲", name: "Forest", phrase: "a quiet forest" },
      { icon: "🌻", name: "Garden", phrase: "a sunny garden" },
      { icon: "🏖️", name: "Beach", phrase: "a peaceful beach" },
      { icon: "⛰️", name: "Mountain", phrase: "a misty mountain" },
    ],
  },
  {
    label: "A discovery",
    items: [
      { icon: "🌱", name: "Seed", phrase: "a little seed" },
      { icon: "🗺️", name: "Map", phrase: "a tiny map" },
      { icon: "🐚", name: "Shell", phrase: "a shiny shell" },
      { icon: "🪶", name: "Feather", phrase: "a soft feather" },
    ],
  },
];

export function StoryBuilder({ level = "trail" }: ExplorerGameProps) {
  const [choices, setChoices] = useState([0, 0, 0]);
  const [ending, setEnding] = useState("");
  const maxOptions = level === "sprout" ? 2 : level === "bloom" ? 3 : 4;
  const [friend, place, find] = STORY_CHOICES.map(({ items }, i) => items[choices[i]!]!.phrase);
  const story =
    level === "sprout"
      ? `In ${place}, ${friend} found ${find}. What happened next?`
      : `One gentle morning, ${friend} explored ${place}. Beside the path lay ${find}. “I wonder what I can do with this,” said our friend. ${ending || "What happened next? That part belongs to you."}`;

  function pick(group: number, choice: number) {
    setChoices(choices.map((value, index) => (index === group ? choice : value)));
  }

  return (
    <>
      <h2>Make a little story</h2>
      <div className="explorer-story-options">
        {STORY_CHOICES.map(({ label, items }, group) => (
          <fieldset key={label}>
            <legend>{label}</legend>
            <div className="bs-options">
              {items.slice(0, maxOptions).map(({ name, icon }, choice) => (
                <button
                  key={name}
                  className="bs-option explorer-story-choice"
                  aria-label={name}
                  aria-pressed={choices[group] === choice}
                  onClick={() => pick(group, choice)}
                >
                  <span className="explorer-choice-icon" aria-hidden>
                    {icon}
                  </span>
                  {level !== "sprout" && name}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="bs-story-text" aria-live="polite">
        {level === "sprout" && (
          <p className="explorer-story-icons" aria-hidden>
            {STORY_CHOICES.map(({ items }, group) => (
              <span key={group}>{items[choices[group]!]!.icon}</span>
            ))}
          </p>
        )}
        <p>{story}</p>
      </div>
      {level === "trail" && (
        <div className="flex flex-wrap items-start gap-3">
          <label className="bs-field min-w-0 flex-1">
            What happened next?
            <textarea
              rows={3}
              maxLength={1000}
              value={ending}
              onChange={(event) => setEnding(event.target.value)}
              placeholder="They decided to…"
            />
          </label>
          <NarrationButton lang="en" text="What happened next?" />
        </div>
      )}
      <div className="bs-actions">
        <button className="bs-btn" onClick={() => download(story, "my-brainspark-story.txt")}>
          Save my story
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setChoices([0, 0, 0]);
            setEnding("");
          }}
        >
          New story
        </button>
      </div>
    </>
  );
}

const PUZZLES = {
  sprout: { columns: 2, order: [0, 2, 1, 3], picture: "story" },
  bloom: { columns: 3, order: [3, 1, 5, 0, 2, 4], picture: "puzzle" },
  trail: { columns: 3, order: [3, 1, 7, 0, 5, 2, 8, 4, 6], picture: "story" },
} as const;

export function PuzzlePaths({ level = "trail" }: ExplorerGameProps) {
  const { columns, order, picture } = PUZZLES[level];
  const rows = order.length / columns;
  const artwork = picture === "story" ? storyArtwork : puzzleArtwork;
  const [tiles, setTiles] = useState<number[]>([...order]);
  const [selected, setSelected] = useState<number | null>(null);
  const [hint, setHint] = useState(level === "sprout");
  const solved = tiles.every((tile, i) => tile === i);

  function choose(i: number) {
    if (solved) return;
    if (selected === null) {
      setSelected(i);
      return;
    }
    const next = [...tiles];
    [next[selected], next[i]] = [next[i]!, next[selected]!];
    setTiles(next);
    setSelected(null);
  }

  function newPuzzle() {
    const next = shuffled(tiles);
    if (next.every((tile, i) => tile === i)) [next[0], next[1]] = [next[1]!, next[0]!];
    setTiles(next);
    setSelected(null);
  }

  return (
    <>
      <h2>Put the picture together</h2>
      {level === "sprout" && (
        <img
          className="explorer-puzzle-preview"
          src={artwork}
          alt="Picture to make, a fox beside a book in the forest"
        />
      )}
      <div className="bs-puzzle" style={{ "--puzzle-columns": columns } as CSSProperties}>
        {tiles.map((tile, i) => (
          <button
            key={i}
            className="bs-tile"
            style={{ aspectRatio: (3 / 2) * (rows / columns) }}
            aria-label={`Position ${i + 1}, picture piece ${tile + 1}`}
            aria-pressed={selected === i}
            disabled={solved}
            onClick={() => choose(i)}
          >
            <div className="absolute inset-0" aria-hidden>
              <img
                src={artwork}
                alt=""
                draggable={false}
                style={{
                  width: `${columns * 100}%`,
                  height: `${rows * 100}%`,
                  left: `${-(tile % columns) * 100}%`,
                  top: `${-Math.floor(tile / columns) * 100}%`,
                }}
              />
            </div>
            {hint && <span aria-hidden="true">{tile + 1}</span>}
          </button>
        ))}
      </div>
      <Status>
        {solved
          ? "The picture is whole!"
          : selected === null
            ? "Pick a piece."
            : "Pick another piece to swap."}
      </Status>
      <div className="bs-actions">
        <button
          className="bs-btn bs-btn-secondary"
          aria-pressed={hint}
          onClick={() => setHint(!hint)}
        >
          {hint ? "Hide numbers" : "Show number hint"}
        </button>
        <button className="bs-btn bs-btn-secondary" onClick={newPuzzle}>
          New puzzle
        </button>
      </div>
      {hint && (
        <p className="bs-mini-note">
          Start with 1 in the top left. Follow the numbers across each row.
        </p>
      )}
    </>
  );
}

export function BreathFocus({ level = "trail" }: ExplorerGameProps) {
  const [phase, setPhase] = useState(0);
  const steps =
    level === "sprout"
      ? [
          "Sit somewhere comfy.",
          "Smell the flower. Breathe in gently.",
          "Blow softly. Breathe out.",
        ]
      : level === "bloom"
        ? [
            "Settle in. Let your shoulders feel soft.",
            "Breathe in gently. Watch the petals open.",
            "Breathe out softly. Watch the petals rest.",
          ]
        : [
            "Settle in. Notice your feet or the place you’re sitting.",
            "Breathe in gently. Notice how the air feels.",
            "Breathe out softly. Listen for a sound near you.",
          ];
  return (
    <>
      <h2>A little room to breathe</h2>
      <p className="bs-instruction">
        Watch the flower. Keep breathing gently. Tap when you’re ready.
      </p>
      <div className="bs-breath">
        <svg
          viewBox="0 0 480 300"
          role="img"
          aria-label={phase === 1 ? "An open flower" : "A resting flower"}
        >
          <rect width="480" height="300" rx="24" fill="#d9e8df" />
          <ellipse cx="240" cy="256" rx="125" ry="11" fill="#accac0" />
          <g className="explorer-breath-petals" data-open={phase === 1}>
            {[-65, -35, 0, 35, 65].map((rotation, i) => (
              <path
                key={rotation}
                d="M240 248Q155 145 240 40Q325 145 240 248"
                transform={`rotate(${rotation} 240 248)`}
                fill={["#7eafa0", "#b2c7a0", "#e5c884", "#c8b5b4", "#7eafa0"][i]}
                stroke="#688e7e"
                strokeWidth="2"
              />
            ))}
          </g>
        </svg>
      </div>
      <Status>{steps[phase]}</Status>
      <div className="bs-actions">
        <button className="bs-btn" onClick={() => setPhase(phase === 1 ? 2 : 1)}>
          {phase === 0
            ? "Begin gently"
            : phase === 1
              ? "Ready to breathe out"
              : "Ready to breathe in"}
        </button>
        <button className="bs-btn bs-btn-secondary" onClick={() => setPhase(0)}>
          Rest & reset
        </button>
      </div>
      <p className="bs-mini-note">You can stop at any time.</p>
    </>
  );
}
