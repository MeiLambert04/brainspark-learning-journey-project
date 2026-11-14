import { useRef, useState } from "react";
import { Scene } from "./Scene";
import { download, PALETTE, Status, Swatches } from "./shared";

const NATURE = [
  { icon: "🍃", name: "leaf" },
  { icon: "🦋", name: "butterfly" },
  { icon: "🌼", name: "flower" },
  { icon: "🐢", name: "turtle" },
  { icon: "🐚", name: "shell" },
  { icon: "🌳", name: "tree" },
];
function shuffled<T>(items: T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}
export function NatureMatch() {
  const [cards, setCards] = useState([0, 1, 2, 3, 4, 5, 2, 4, 0, 5, 1, 3]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [message, setMessage] = useState("Choose two cards to see what’s hiding.");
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
            : `A pair of ${NATURE[cards[index]!]!.name}s! Choose two more.`,
        );
      } else
        setMessage(
          "Two different discoveries. Look closely, then turn them over when you’re ready.",
        );
    } else setMessage(`You found a ${NATURE[cards[index]!]!.name}. Can you find its pair?`);
  }
  return (
    <>
      <h2>Find the woodland pairs</h2>
      <p className="bs-instruction">
        Tap two cards. Remember their pictures and look for a match. There’s no rush.
      </p>
      <div className="bs-memory">
        {cards.map((item, i) => {
          const visible = open.includes(i) || matched.includes(i);
          return (
            <button
              key={i}
              data-open={visible}
              data-matched={matched.includes(i)}
              aria-label={
                visible
                  ? `Card ${i + 1}: ${NATURE[item]!.name}${matched.includes(i) ? ", matched" : ""}`
                  : `Card ${i + 1}: face down`
              }
              disabled={matched.includes(i) || (mismatch && !open.includes(i))}
              onClick={() => flip(i)}
            >
              {visible ? (
                <span aria-hidden="true">{NATURE[item]!.icon}</span>
              ) : (
                <span aria-hidden="true">❧</span>
              )}
            </button>
          );
        })}
      </div>
      <Status>
        {message} {matched.length / 2} of 6 pairs found.
      </Status>
      <div className="bs-actions">
        {mismatch && (
          <button
            className="bs-btn"
            onClick={() => {
              setOpen([]);
              setMessage("Choose another pair.");
            }}
          >
            Turn these over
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
  { name: "Large oval", width: 240 },
  { name: "Wide oval", width: 205 },
  { name: "Medium oval", width: 170 },
  { name: "Small oval", width: 135 },
  { name: "Tiny oval", width: 100 },
];
export function BuildBalance() {
  const [stack, setStack] = useState<number[]>([]);
  const [message, setMessage] = useState("Which stone would make a sturdy base?");
  function add(index: number) {
    if (stack.includes(index)) return;
    const top = stack.at(-1);
    if (top !== undefined && STONES[index]!.width >= STONES[top]!.width) {
      setMessage(
        "That stone is wider than the one below. Try a smaller stone, or undo your last one.",
      );
      return;
    }
    const next = [...stack, index];
    setStack(next);
    setMessage(
      next.length === 5
        ? "A beautifully balanced tower! Big at the bottom, small at the top."
        : "It balances! Which smaller stone comes next?",
    );
  }
  return (
    <>
      <h2>A little tower of calm</h2>
      <p className="bs-instruction">
        Tap a stone to stack it. Place wider stones below smaller ones so your tower balances.
      </p>
      <div className="bs-stack" aria-label={`Tower with ${stack.length} stones`}>
        {stack.map((index) => (
          <div
            key={index}
            className="bs-stone"
            style={{ width: `${STONES[index]!.width}px`, maxWidth: "90%" }}
          >
            {STONES[index]!.name}
          </div>
        ))}
      </div>
      <div className="bs-options">
        {[2, 0, 4, 1, 3].map((i) => (
          <button className="bs-option" key={i} onClick={() => add(i)} disabled={stack.includes(i)}>
            {STONES[i]!.name}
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
            setMessage("There’s room to try a different stone.");
          }}
        >
          Undo stone
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setStack([]);
            setMessage("A fresh start. Try the largest stone first.");
          }}
        >
          Start again
        </button>
      </div>
    </>
  );
}

export function CalmColoring() {
  const [color, setColor] = useState(PALETTE[0]!.value);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Record<string, string>[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  function paint(id: string) {
    setHistory([...history, fills]);
    setFills({ ...fills, [id]: color });
  }
  const petals = [-60, -30, 0, 30, 60];
  return (
    <>
      <h2>Your own little garden</h2>
      <p className="bs-instruction">
        Choose a color, then tap a leaf, petal, or pot to fill it. Keyboard explorers can Tab to
        each shape and press Enter.
      </p>
      <Swatches color={color} onChange={setColor} />
      <div className="bs-canvas">
        <svg ref={svgRef} viewBox="0 0 520 420" role="group" aria-label="Garden coloring picture">
          <rect width="520" height="420" fill="#fffdf5" />
          <path d="M260 345V172" stroke="#4f7160" strokeWidth="7" />
          {[-1, 1].map((side) => (
            <path
              key={side}
              d={`M260 292Q${260 + side * 125} 286 ${260 + side * 120} 208Q${260 + side * 10} 202 260 292`}
              fill={fills[`leaf${side}`] || "#fffdf5"}
              stroke="#37594f"
              strokeWidth="3"
              role="button"
              tabIndex={0}
              aria-label={`Color ${side === -1 ? "left" : "right"} leaf`}
              onClick={() => paint(`leaf${side}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  paint(`leaf${side}`);
                }
              }}
              style={{ cursor: "pointer" }}
            />
          ))}
          {petals.map((angle, i) => (
            <path
              key={angle}
              d="M260 205Q190 125 260 45Q330 125 260 205"
              transform={`rotate(${angle} 260 205)`}
              fill={fills[`petal${i}`] || "#fffdf5"}
              stroke="#37594f"
              strokeWidth="3"
              role="button"
              tabIndex={0}
              aria-label={`Color petal ${i + 1}`}
              onClick={() => paint(`petal${i}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  paint(`petal${i}`);
                }
              }}
              style={{ cursor: "pointer" }}
            />
          ))}
          <path
            d="M189 334h142l-20 66H209Z"
            fill={fills["pot"] || "#fffdf5"}
            stroke="#37594f"
            strokeWidth="3"
            role="button"
            tabIndex={0}
            aria-label="Color flowerpot"
            onClick={() => paint("pot")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                paint("pot");
              }
            }}
            style={{ cursor: "pointer" }}
          />
          <path
            d="M56 402q18-45 36 0m326 0q18-45 36 0"
            fill="none"
            stroke="#94a97c"
            strokeWidth="3"
          />
        </svg>
      </div>
      <Status>
        {Object.keys(fills).length
          ? `${Object.keys(fills).length} garden shapes colored. Your colors make it yours.`
          : "Your garden is ready for its first color."}
      </Status>
      <div className="bs-actions">
        <button
          className="bs-btn"
          onClick={() => {
            if (svgRef.current)
              download(
                new XMLSerializer().serializeToString(svgRef.current),
                "my-brainspark-garden.svg",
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

export function StoryBuilder() {
  const [friend, setFriend] = useState("a curious fox");
  const [place, setPlace] = useState("a quiet forest");
  const [find, setFind] = useState("a little seed");
  const [ending, setEnding] = useState("");
  const story = `One gentle morning, ${friend} explored ${place}. Beside the path lay ${find}. “I wonder what I can do with this,” said our friend. ${ending || "What happened next? That part belongs to you."}`;
  return (
    <>
      <h2>Every adventure starts with you</h2>
      <p className="bs-instruction">
        Choose a friend, a place, and a discovery. Tell someone your ending, or write it below.
      </p>
      <Scene theme="story" className="bs-story-scene" />
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="bs-field">
          A friend
          <select value={friend} onChange={(e) => setFriend(e.target.value)}>
            <option>a curious fox</option>
            <option>a kind turtle</option>
            <option>a brave little explorer</option>
          </select>
        </label>
        <label className="bs-field">
          A place
          <select value={place} onChange={(e) => setPlace(e.target.value)}>
            <option>a quiet forest</option>
            <option>a sunny garden</option>
            <option>a peaceful beach</option>
          </select>
        </label>
        <label className="bs-field">
          A discovery
          <select value={find} onChange={(e) => setFind(e.target.value)}>
            <option>a little seed</option>
            <option>a tiny map</option>
            <option>a shiny shell</option>
          </select>
        </label>
      </div>
      <p className="bs-story-text" aria-live="polite">
        {story}
      </p>
      <label className="bs-field">
        What happened next?
        <textarea
          rows={3}
          maxLength={1500}
          value={ending}
          onChange={(e) => setEnding(e.target.value)}
          placeholder="They decided to…"
        />
      </label>
      <div className="bs-actions">
        <button className="bs-btn" onClick={() => download(story, "my-brainspark-story.txt")}>
          Save my story
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setFriend("a curious fox");
            setPlace("a quiet forest");
            setFind("a little seed");
            setEnding("");
          }}
        >
          New story
        </button>
      </div>
    </>
  );
}

export function PuzzlePaths() {
  const [tiles, setTiles] = useState([3, 1, 7, 0, 5, 2, 8, 4, 6]);
  const [selected, setSelected] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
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
  return (
    <>
      <h2>Piece together a peaceful place</h2>
      <p className="bs-instruction">
        Tap one piece, then another to swap them. Make the mountain picture whole. Turn on numbers
        for a little help.
      </p>
      <div className="bs-puzzle">
        {tiles.map((tile, i) => (
          <button
            key={i}
            className="bs-tile"
            aria-label={`Position ${i + 1}, picture piece ${tile + 1}`}
            aria-pressed={selected === i}
            disabled={solved}
            onClick={() => choose(i)}
          >
            <div style={{ position: "absolute", inset: 0 }}>
              <Scene theme="story" className={`bs-piece-${tile}`} />
            </div>
            <style>{`.bs-piece-${tile}{left:${-(tile % 3) * 100}%;top:${-Math.floor(tile / 3) * 100}%}`}</style>
            {hint && <span aria-hidden="true">{tile + 1}</span>}
          </button>
        ))}
      </div>
      <Status>
        {solved
          ? "The picture is whole! You made a beautiful mountain view."
          : selected === null
            ? "Choose a piece to begin."
            : "Now choose a second piece to swap."}
      </Status>
      <div className="bs-actions">
        <button
          className="bs-btn bs-btn-secondary"
          aria-pressed={hint}
          onClick={() => setHint(!hint)}
        >
          {hint ? "Hide numbers" : "Show number hint"}
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setTiles(shuffled([0, 1, 2, 3, 4, 5, 6, 7, 8]));
            setSelected(null);
          }}
        >
          New puzzle
        </button>
      </div>
      {hint && (
        <p className="bs-mini-note">
          Arrange 1, 2, 3 across the top; 4, 5, 6 in the middle; and 7, 8, 9 along the bottom.
        </p>
      )}
    </>
  );
}

export function BreathFocus() {
  const [phase, setPhase] = useState(0);
  const [blooms, setBlooms] = useState(0);
  const steps = [
    "Settle in. Let your shoulders feel soft.",
    "Breathe in gently, as if smelling a flower.",
    "Breathe out softly, as if cooling warm soup.",
  ];
  return (
    <>
      <h2>A little room to breathe</h2>
      <p className="bs-instruction">
        Sit comfortably. Breathe normally and gently. Tap when you’re ready for the next
        step—there’s no counting or holding your breath.
      </p>
      <div className="bs-breath">
        <svg
          viewBox="0 0 480 300"
          role="img"
          aria-label={phase === 1 ? "An open flower" : "A resting flower"}
        >
          <rect width="480" height="300" rx="24" fill="#d9e8df" />
          <ellipse cx="240" cy="256" rx="125" ry="11" fill="#accac0" />
          {[-65, -35, 0, 35, 65].map((rotation, i) => (
            <path
              key={rotation}
              d={
                phase === 1
                  ? "M240 248Q155 145 240 40Q325 145 240 248"
                  : "M240 248Q202 172 240 100Q278 172 240 248"
              }
              transform={`rotate(${rotation} 240 248)`}
              fill={["#7eafa0", "#b2c7a0", "#e5c884", "#c8b5b4", "#7eafa0"][i]}
              stroke="#688e7e"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>
      <Status>
        {steps[phase]}{" "}
        {blooms > 0
          ? `You’ve shared ${blooms} quiet ${blooms === 1 ? "breath" : "breaths"} with your flower.`
          : ""}
      </Status>
      <div className="bs-actions">
        <button
          className="bs-btn"
          onClick={() => {
            if (phase === 2) {
              setBlooms(blooms + 1);
              setPhase(1);
            } else setPhase(phase + 1);
          }}
        >
          {phase === 0
            ? "Begin gently"
            : phase === 1
              ? "Ready to breathe out"
              : "Ready to breathe in"}
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setPhase(0);
            setBlooms(0);
          }}
        >
          Rest & reset
        </button>
      </div>
      <p className="bs-mini-note">
        You can stop whenever you like. If you feel uncomfortable, return to your usual breathing
        and ask a trusted grown-up for help.
      </p>
    </>
  );
}
