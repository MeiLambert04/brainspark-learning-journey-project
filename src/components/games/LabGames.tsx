import { NarrationButton } from "@/components/learn/SpeakButton";
import { useState, type CSSProperties } from "react";
import { Droplets, House, Sprout, TreePine, UserRound } from "lucide-react";
import {
  EXTRA_ADVENTURES,
  LOGIC_CHALLENGES,
  WORD_CHALLENGES,
  type AdventureNode,
  type MindGameProps,
  type MindLevel,
} from "./mind-levels";
import { Scene } from "./Scene";
import { download, PALETTE, Status, Swatches } from "./shared";

export const LOGIC_PUZZLES = [
  {
    clue: "Each stepping stone adds the same amount. Which number comes next?",
    sequence: "3 · 6 · 9 · ?",
    options: ["10", "12", "15"],
    answer: "12",
    why: "Each number increases by 3: 3, 6, 9, 12.",
  },
  {
    clue: "Look for a repeating group of shapes.",
    sequence: "△ ○ ○ △ ○ ○ △ ?",
    options: ["△", "□", "○"],
    answer: "○",
    why: "The group triangle, circle, circle repeats.",
  },
  {
    clue: "The forest doubles its seeds each season.",
    sequence: "2 · 4 · 8 · ?",
    options: ["10", "12", "16"],
    answer: "16",
    why: "Each number is twice the one before it. 8 × 2 = 16.",
  },
  {
    clue: "Three friends carry acorns. Fox has more than Turtle. Owl has more than Fox. Who has the most?",
    sequence: "Turtle < Fox < ?",
    options: ["Turtle", "Owl", "Fox"],
    answer: "Owl",
    why: "Owl has more than Fox, and Fox has more than Turtle, so Owl has the most.",
  },
  {
    clue: "The gaps between these numbers grow by one each time.",
    sequence: "1 · 3 · 6 · 10 · ?",
    options: ["12", "14", "15"],
    answer: "15",
    why: "The jumps are +2, +3, +4, then +5. 10 + 5 = 15.",
  },
];
export function LogicQuest({ level: difficulty = "explore" }: MindGameProps) {
  const puzzles = difficulty === "explore" ? LOGIC_PUZZLES : LOGIC_CHALLENGES[difficulty];
  const [level, setLevel] = useState(0);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const puzzle = puzzles[level];
  if (!puzzle)
    return (
      <div className="bs-finish">
        <Scene theme="logic" className="bs-story-scene" />
        <h2>The woodland door is open.</h2>
        <p>
          You explored number patterns, shapes, and logical clues. Patience opens possibilities.
        </p>
        <button
          className="bs-btn"
          onClick={() => {
            setLevel(0);
            setAnswer("");
            setMessage("");
          }}
        >
          Explore the clues again
        </button>
      </div>
    );
  const correct = answer === puzzle.answer;
  return (
    <>
      <h2>
        Clue {level + 1} of {puzzles.length}
      </h2>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="bs-instruction">{puzzle.clue} Try an idea—you can always try another.</p>
        <NarrationButton lang="en" text={[puzzle.clue, puzzle.sequence, ...puzzle.options].join(". ")} />
      </div>
      <div className="bs-sequence">{puzzle.sequence}</div>
      <div className="bs-options">
        {puzzle.options.map((value) => (
          <button
            className="bs-option"
            key={value}
            aria-pressed={answer === value}
            disabled={correct}
            onClick={() => {
              setAnswer(value);
              setMessage(
                value === puzzle.answer
                  ? puzzle.why
                  : "That doesn’t quite fit yet. Look at the pattern and try another idea.",
              );
            }}
          >
            {value}
          </button>
        ))}
      </div>
      <Status>{message}</Status>
      {correct && (
        <div className="bs-actions">
          <button
            className="bs-btn"
            onClick={() => {
              setLevel(level + 1);
              setAnswer("");
              setMessage("");
            }}
          >
            {level === puzzles.length - 1 ? "Open the door" : "Next clue"}
          </button>
        </div>
      )}
    </>
  );
}

const DESIGN_PROJECTS = {
  explore: { size: 12, prompt: "Draw a river connecting two forests. How could visitors cross?" },
  challenge: {
    size: 14,
    prompt: "Design a garden with mirror symmetry. Try drawing one half with Mirror brush.",
  },
  expert: {
    size: 16,
    prompt:
      "Design a town map. Use colors for land, water, paths, and buildings, then explain how they connect.",
  },
};

export function CreateDesign({ level = "explore" }: MindGameProps) {
  const { size, prompt } = DESIGN_PROJECTS[level];
  const [mirror, setMirror] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [color, setColor] = useState(PALETTE[0]!.value);
  const [cells, setCells] = useState<string[]>(Array(size * size).fill("#fff8e8"));
  const [history, setHistory] = useState<string[][]>([]);
  const [title, setTitle] = useState("My quiet world");
  function paint(i: number) {
    const opposite = Math.floor(i / size) * size + (size - 1 - (i % size));
    const painted = mirror ? [i, opposite] : [i];
    if (painted.every((index) => cells[index] === color)) return;
    setHistory([...history.slice(-49), cells]);
    setCells(cells.map((value, index) => (painted.includes(index) ? color : value)));
  }
  function save() {
    const rects = cells
      .map(
        (value, i) =>
          `<rect x="${(i % size) * 40}" y="${Math.floor(i / size) * 40}" width="40" height="40" fill="${value}"/>`,
      )
      .join("");
    download(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size * 40} ${size * 40}">${rects}</svg>`,
      "brainspark-pixel-world.svg",
      "image/svg+xml",
    );
  }
  return (
    <>
      <h2>A small canvas. Unlimited possibilities.</h2>
      <p className="bs-instruction">
        Choose a color and tap squares to make a pixel landscape, a map, or a pattern. Use the cream
        color as an eraser.
      </p>
      <Swatches color={color} onChange={setColor} />
      <label className="bs-field">
        Name your creation
        <input
          type="text"
          maxLength={80}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <div className="bs-options" aria-label="Canvas tools" role="group">
        <button className="bs-option" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          Larger squares
        </button>
        {level !== "explore" && (
          <button className="bs-option" aria-pressed={mirror} onClick={() => setMirror(!mirror)}>
            Mirror brush
          </button>
        )}
        {level === "expert" && (
          <button
            className="bs-option"
            aria-pressed={!showGrid}
            onClick={() => setShowGrid(!showGrid)}
          >
            Hide grid lines
          </button>
        )}
      </div>
      <div className="mind-canvas-scroll">
        <div
          className="bs-pixel-grid"
          role="group"
          aria-label={title || "Pixel canvas"}
          style={
            {
              "--mind-grid-size": size,
              "--mind-grid-min": zoom ? `${size * 40}px` : "0px",
            } as CSSProperties
          }
        >
          {cells.map((value, i) => (
            <button
              key={i}
              className="bs-pixel"
              style={{ background: value, borderColor: showGrid ? undefined : "transparent" }}
              aria-label={`Row ${Math.floor(i / size) + 1}, column ${(i % size) + 1}: ${PALETTE.find((c) => c.value === value)?.name || "Cream"}`}
              onClick={() => paint(i)}
            />
          ))}
        </div>
      </div>
      <div className="bs-actions">
        <button className="bs-btn" onClick={save}>
          Save artwork
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          disabled={!history.length}
          onClick={() => {
            setCells(history.at(-1)!);
            setHistory(history.slice(0, -1));
          }}
        >
          Undo
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setHistory([...history.slice(-49), cells]);
            setCells(Array(size * size).fill("#fff8e8"));
          }}
        >
          Clear canvas
        </button>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="bs-mini-note">{prompt}</p>
        <NarrationButton lang="en" text={prompt} />
      </div>
    </>
  );
}

export type Village = {
  wood: number;
  food: number;
  gardens: number;
  homes: number;
  water: number;
  turn: number;
};
export const START_VILLAGE: Village = { wood: 4, food: 4, gardens: 0, homes: 0, water: 0, turn: 0 };
const VILLAGE_LEVELS = {
  explore: { homes: 2, gardens: 2, water: 1, wood: 4, food: 4, yield: 2, homeWood: 3, homeFood: 2 },
  challenge: {
    homes: 2,
    gardens: 3,
    water: 2,
    wood: 3,
    food: 3,
    yield: 2,
    homeWood: 4,
    homeFood: 2,
  },
  expert: { homes: 3, gardens: 3, water: 2, wood: 2, food: 2, yield: 1, homeWood: 4, homeFood: 3 },
};

export function villageMove(
  state: Village,
  action: string,
  level: MindLevel = "explore",
  irrigatedGardens = 0,
): { state: Village; message: string } {
  const rules = VILLAGE_LEVELS[level];
  const next = { ...state, turn: state.turn + 1 };
  if (action === "gather") {
    next.wood += rules.yield;
    return {
      state: next,
      message: `You collected ${rules.yield} wood from fallen branches.`,
    };
  }
  if (action === "forage") {
    next.food += rules.yield;
    return { state: next, message: `You gathered ${rules.yield} food, leaving some for wildlife.` };
  }
  if (action === "garden" && state.wood >= 2) {
    next.wood -= 2;
    next.gardens++;
    return { state: next, message: "A new garden! Rest to harvest one basket per garden." };
  }
  if (action === "home" && state.wood >= rules.homeWood && state.food >= rules.homeFood) {
    next.wood -= rules.homeWood;
    next.food -= rules.homeFood;
    next.homes++;
    return { state: next, message: "A welcoming home is ready." };
  }
  if (action === "water" && state.wood >= 2) {
    next.wood -= 2;
    next.water++;
    return { state: next, message: "A rain collector will help the village care for its water." };
  }
  if (action === "rest") {
    const harvest = state.gardens + irrigatedGardens;
    next.food += harvest;
    return {
      state: next,
      message: state.gardens
        ? `Your gardens grew ${harvest} baskets of food.${irrigatedGardens ? ` Nearby rain collectors added ${irrigatedGardens}.` : ""}`
        : "A peaceful rest. Build a garden to grow food while you rest.",
    };
  }
  return { state, message: "You need more supplies for that plan. Gather wood or forage first." };
}
const PLOT_ICONS = { forest: TreePine, home: House, garden: Sprout, water: Droplets };
const PLOT_NAMES = {
  forest: "Protected forest",
  home: "Home",
  garden: "Garden",
  water: "Rain collector",
};
type Plot = keyof typeof PLOT_ICONS | null;
const CLEARING: Plot[] = [
  "forest",
  null,
  null,
  "forest",
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  "forest",
];

export function StrategyTrails({ level = "explore" }: MindGameProps) {
  const rules = VILLAGE_LEVELS[level];
  const start = { ...START_VILLAGE, wood: rules.wood, food: rules.food };
  const [village, setVillage] = useState<Village>(start);
  const [plots, setPlots] = useState(CLEARING);
  const irrigatedGardens =
    level === "explore"
      ? 0
      : plots.filter((plot, i) => {
          if (plot !== "garden") return false;
          const adjacent = [i - 4, i + 4];
          if (i % 4 > 0) adjacent.push(i - 1);
          if (i % 4 < 3) adjacent.push(i + 1);
          return adjacent.some((spot) => plots[spot] === "water");
        }).length;
  const [selected, setSelected] = useState<number | null>(null);
  const [message, setMessage] = useState("Choose where you want to build or gather supplies.");
  const [history, setHistory] = useState<{ village: Village; plots: Plot[] }[]>([]);
  const won =
    village.homes >= rules.homes &&
    village.gardens >= rules.gardens &&
    village.water >= rules.water;

  function act(action: string) {
    const result = villageMove(village, action, level, irrigatedGardens);
    if (result.state !== village) {
      setHistory([...history, { village, plots }]);
      if (action === "home" || action === "garden" || action === "water") {
        const spot = selected ?? plots.indexOf(null);
        setPlots(plots.map((plot, i) => (i === spot ? action : plot)));
        setSelected(null);
      }
      setVillage(result.state);
    }
    setMessage(result.message);
  }

  return (
    <>
      <h2>Grow a thoughtful forest village</h2>
      <p className="bs-instruction">
        Build{" "}
        <strong>
          {rules.homes} homes, {rules.gardens} gardens, and {rules.water}{" "}
          {rules.water === 1 ? "rain collector" : "rain collectors"}
        </strong>
        . Pick an open plot to place your next building, or let the game choose one. Protect the
        forest and gather supplies at your own pace.
      </p>
      <div className="bs-stats">
        <span>Wood: {village.wood}</span>
        <span>Food: {village.food}</span>
        <span>Choices made: {village.turn}</span>
      </div>
      <div className="bs-map mind-plots" role="group" aria-label="Village map">
        {plots.map((plot, i) => {
          const Icon = plot ? PLOT_ICONS[plot] : null;
          return (
            <button
              type="button"
              key={i}
              data-empty={plot === null}
              aria-pressed={selected === i}
              aria-label={`Plot ${i + 1}: ${plot ? PLOT_NAMES[plot] : "open land"}`}
              disabled={Boolean(plot) || won}
              onClick={() => setSelected(selected === i ? null : i)}
            >
              {Icon ? <Icon size={27} aria-hidden /> : <span aria-hidden>{i + 1}</span>}
            </button>
          );
        })}
      </div>
      {level !== "explore" && (
        <p className="bs-mini-note">
          Put a rain collector next to a garden to get more food at harvest. Watered gardens:{" "}
          {irrigatedGardens}.
        </p>
      )}
      <p className="bs-mini-note">
        Village: {village.homes}/{rules.homes} homes · {village.gardens}/{rules.gardens} gardens ·{" "}
        {village.water}/{rules.water} water. Home: {rules.homeWood} wood + {rules.homeFood} food.
        Garden and collector: 2 wood each.
      </p>
      {!won && (
        <div className="bs-options">
          <button className="bs-option" onClick={() => act("gather")}>
            Gather wood +{rules.yield}
          </button>
          <button className="bs-option" onClick={() => act("forage")}>
            Forage food +{rules.yield}
          </button>
          <button
            className="bs-option"
            disabled={village.wood < 2 || village.gardens >= rules.gardens}
            onClick={() => act("garden")}
          >
            Plant garden · 2 wood
          </button>
          <button
            className="bs-option"
            disabled={
              village.wood < rules.homeWood ||
              village.food < rules.homeFood ||
              village.homes >= rules.homes
            }
            onClick={() => act("home")}
          >
            Build home · {rules.homeWood} wood + {rules.homeFood} food
          </button>
          <button
            className="bs-option"
            disabled={village.wood < 2 || village.water >= rules.water}
            onClick={() => act("water")}
          >
            Collect rain · 2 wood
          </button>
          <button className="bs-option" onClick={() => act("rest")}>
            Rest &amp; harvest
          </button>
        </div>
      )}
      <Status>
        {won ? "Your village has homes, gardens, and water. Your plan is complete!" : message}
      </Status>
      <div className="bs-actions">
        <button
          className="bs-btn bs-btn-secondary"
          disabled={!history.length}
          onClick={() => {
            const last = history.at(-1)!;
            setVillage(last.village);
            setPlots(last.plots);
            setSelected(null);
            setHistory(history.slice(0, -1));
            setMessage("A chance to try a different plan.");
          }}
        >
          Undo choice
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setVillage(start);
            setPlots(CLEARING);
            setSelected(null);
            setHistory([]);
            setMessage("A fresh clearing and a new plan.");
          }}
        >
          New village
        </button>
      </div>
    </>
  );
}

const WORDS = [
  {
    word: "FOREST",
    mix: "ROFEST",
    clue: "A large area filled with trees.",
    fact: "Forests provide habitats, store carbon, and help clean our air.",
  },
  {
    word: "HABITAT",
    mix: "BATITHA",
    clue: "The natural home of a plant or animal.",
    fact: "A habitat provides food, water, shelter, and space.",
  },
  {
    word: "ORBIT",
    mix: "BITRO",
    clue: "The path one object takes around another in space.",
    fact: "Earth follows an orbit around the Sun.",
  },
  {
    word: "POLLEN",
    mix: "LENPOL",
    clue: "Tiny grains that help flowering plants make seeds.",
    fact: "Bees carry pollen from flower to flower as they collect nectar.",
  },
  {
    word: "CANOPY",
    mix: "POCANY",
    clue: "The leafy roof formed by the tops of forest trees.",
    fact: "A forest canopy offers shelter and shade to many living things.",
  },
];
export function WordExplorer({ level: difficulty = "explore" }: MindGameProps) {
  const discoveries = difficulty === "explore" ? WORDS : WORD_CHALLENGES[difficulty];
  const [level, setLevel] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");
  const word = discoveries[level];
  if (!word)
    return (
      <div className="bs-finish">
        <h2>A whole world of new words.</h2>
        <p>
          You discovered {discoveries.map(({ word }) => word.toLowerCase()).join(", ")}. Which word
          could you use in a story?
        </p>
        <button
          className="bs-btn"
          onClick={() => {
            setLevel(0);
            setPicked([]);
            setChecked(false);
            setMessage("");
          }}
        >
          Explore again
        </button>
      </div>
    );
  const guess = picked.map((i) => word.mix[i]).join("");
  return (
    <>
      <h2>
        Word discovery {level + 1} of {discoveries.length}
      </h2>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="bs-instruction">{word.clue} Tap the letters in order to build the word.</p>
        <NarrationButton lang="en" text={`${word.clue} Tap the letters in order to build the word.`} />
      </div>
      <div
        className="bs-word-slots"
        aria-label={`Your word: ${guess || "empty"}`}
        aria-live="polite"
      >
        {guess || "· ".repeat(word.word.length)}
      </div>
      <div className="bs-options">
        {word.mix.split("").map((letter, i) => (
          <button
            className="bs-option"
            key={i}
            disabled={picked.includes(i) || checked}
            aria-label={`Letter ${letter}, tile ${i + 1}`}
            onClick={() => {
              setPicked([...picked, i]);
              setMessage("");
            }}
          >
            {letter}
          </button>
        ))}
      </div>
      <Status>{message}</Status>
      <div className="bs-actions">
        {checked ? (
          <button
            className="bs-btn"
            onClick={() => {
              setLevel(level + 1);
              setPicked([]);
              setChecked(false);
              setMessage("");
            }}
          >
            Next discovery
          </button>
        ) : (
          <>
            <button
              className="bs-btn"
              disabled={picked.length !== word.word.length}
              onClick={() => {
                if (guess === word.word) {
                  setChecked(true);
                  setMessage(`${word.word}! ${word.fact}`);
                } else
                  setMessage(
                    "Those letters aren’t quite in order yet. Clear a letter and try another arrangement.",
                  );
              }}
            >
              Check word
            </button>
            <button
              className="bs-btn bs-btn-secondary"
              disabled={!picked.length}
              onClick={() => {
                setPicked(picked.slice(0, -1));
                setMessage("");
              }}
            >
              Undo letter
            </button>
            <button
              className="bs-btn bs-btn-secondary"
              onClick={() => setMessage(`A small hint: this word starts with ${word.word[0]}.`)}
            >
              Give me a hint
            </button>
          </>
        )}
      </div>
    </>
  );
}

export function plantGrowth(light: number, water: number) {
  return Math.max(0, Math.min(light, 6) - Math.abs(water - 4));
}
type Trial = {
  light: number;
  water: number;
  soil: number;
  temperature: number;
  growth: number;
  prediction: string;
};
export function ScienceLab({ level = "explore" }: MindGameProps) {
  const soilEnabled = level !== "explore";
  const heatEnabled = level === "expert";
  const [soil, setSoil] = useState(3);
  const [temperature, setTemperature] = useState(22);
  const [light, setLight] = useState(4);
  const [water, setWater] = useState(4);
  const [prediction, setPrediction] = useState("");
  const [trials, setTrials] = useState<Trial[]>([]);
  const latest = trials.at(-1);
  const previous = trials.at(-2);
  const growth = latest?.growth ?? 0;
  const changes =
    latest && previous
      ? [
          latest.light !== previous.light,
          latest.water !== previous.water,
          latest.soil !== previous.soil,
          latest.temperature !== previous.temperature,
        ].filter(Boolean).length
      : null;

  function runTrial() {
    const soilPenalty = soilEnabled ? Math.max(0, 3 - soil) : 0;
    const temperaturePenalty = heatEnabled
      ? Math.max(0, Math.ceil((Math.abs(temperature - 22) - 2) / 4))
      : 0;
    const result = Math.max(0, plantGrowth(light, water) - soilPenalty - temperaturePenalty);
    setTrials([...trials, { light, water, soil, temperature, growth: result, prediction }]);
  }
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2>What helps a seed grow?</h2>
        <NarrationButton lang="en" text="What helps a seed grow? Change one setting, then run an experiment." />
      </div>
      <p className="bs-instruction">
        Run a simulated growing day.{" "}
        {heatEnabled
          ? "Test temperature against soil nutrients, light, and water. Use one change per trial to isolate its effect."
          : soilEnabled
            ? "Test soil nutrients along with light and water. Change one factor between trials."
            : "Try changing just one light or water setting to compare results."}
      </p>
      <div className="bs-experiment">
        <div>
          <label className="bs-field">
            Sunlight: {light} units
            <input
              type="range"
              min="0"
              max="8"
              value={light}
              onChange={(e) => setLight(Number(e.target.value))}
            />
          </label>
          <label className="bs-field">
            Water: {water} units
            <input
              type="range"
              min="0"
              max="8"
              value={water}
              onChange={(e) => setWater(Number(e.target.value))}
            />
          </label>
          {soilEnabled && (
            <label className="bs-field">
              Soil nutrients: {soil} units
              <input
                type="range"
                min="0"
                max="6"
                value={soil}
                onChange={(e) => setSoil(Number(e.target.value))}
              />
            </label>
          )}
          {heatEnabled && (
            <label className="bs-field">
              Air temperature: {temperature} °C
              <input
                type="range"
                min="10"
                max="34"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
              />
            </label>
          )}
          <label className="bs-field">
            My prediction
            <input
              type="text"
              value={prediction}
              maxLength={180}
              onChange={(e) => setPrediction(e.target.value)}
              placeholder="I think the plant will…"
            />
          </label>
          <button className="bs-btn" onClick={runTrial}>
            Run experiment
          </button>
        </div>
        <div className="bs-plant">
          <svg viewBox="0 0 220 240" role="img" aria-label={`Seedling with ${growth} growth units`}>
            <path d="M40 195h140l-18 40H58Z" fill="#a18d67" />
            {growth > 0 ? (
              <>
                <path d={`M110 195V${180 - growth * 23}`} stroke="#4f7c55" strokeWidth="8" />
                {Array.from({ length: Math.ceil(growth / 2) }, (_, i) => (
                  <g key={i} transform={`translate(110 ${175 - i * 40})`}>
                    <path
                      d="M0 0Q-65-6-48-35Q-5-36 0 0M0 0Q65-6 48-35Q5-36 0 0"
                      fill="#82a668"
                      stroke="#527957"
                      strokeWidth="2"
                    />
                  </g>
                ))}
              </>
            ) : (
              <ellipse cx="110" cy="187" rx="12" ry="7" fill="#746a45" />
            )}
          </svg>
        </div>
      </div>
      <Status>
        {latest
          ? `Experiment ${trials.length}: ${growth} growth units. ${
              changes === 1
                ? "One variable changed. Compare the two results in your notebook."
                : changes === null
                  ? "Keep this as a starting point for your next trial."
                  : changes === 0
                    ? "The same settings give the same result in this model."
                    : "More than one variable changed. Try a trial that changes just one."
            }`
          : "Make a prediction, or say your idea aloud before you start."}
      </Status>
      {trials.length > 0 && (
        <>
          <div style={{ overflowX: "auto" }}>
            <table className="bs-results">
              <caption className="text-left font-bold my-3">Your experiment notebook</caption>
              <thead>
                <tr>
                  <th>Trial</th>
                  <th>Sunlight</th>
                  <th>Water</th>
                  {soilEnabled && <th>Soil</th>}
                  {heatEnabled && <th>Temperature</th>}
                  <th>Growth</th>
                  <th>Prediction</th>
                </tr>
              </thead>
              <tbody>
                {trials.map((t, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{t.light}</td>
                    <td>{t.water}</td>
                    {soilEnabled && <td>{t.soil}</td>}
                    {heatEnabled && <td>{t.temperature} °C</td>}
                    <td>{t.growth}</td>
                    <td>{t.prediction || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bs-actions">
            <button
              className="bs-btn bs-btn-secondary"
              onClick={() =>
                download(
                  trials
                    .map(
                      (t, i) =>
                        `Trial ${i + 1}: light=${t.light}, water=${t.water}${soilEnabled ? `, soil=${t.soil}` : ""}${heatEnabled ? `, temperature=${t.temperature} °C` : ""}, growth=${t.growth}. Prediction: ${t.prediction}`,
                    )
                    .join("\n"),
                  "brainspark-science-notebook.txt",
                )
              }
            >
              Save notebook
            </button>
            <button
              className="bs-btn bs-btn-secondary"
              onClick={() => {
                setTrials([]);
                setSoil(3);
                setTemperature(22);
                setLight(4);
                setWater(4);
                setPrediction("");
              }}
            >
              New investigation
            </button>
          </div>
        </>
      )}
      <p className="bs-mini-note">
        This simplified model represents one imaginary seedling. Real plants have different needs
        and grow over time. Each trial starts from the same baseline.
      </p>
    </>
  );
}

export const ADVENTURE: Record<string, AdventureNode> = {
  start: {
    text: "A stream has gone quiet near the forest village. You set off to discover why. At the trailhead, two paths appear.",
    options: [
      { label: "Follow the stream uphill", next: "stream" },
      { label: "Ask the woodland keeper", next: "keeper" },
    ],
  },
  stream: {
    text: "A fallen branch blocks a narrow channel. A nearby sign asks visitors to protect animal homes. What will you do?",
    options: [
      { label: "Look for animals before moving anything", next: "nest" },
      { label: "Return for the woodland keeper’s help", next: "team" },
    ],
  },
  keeper: {
    text: "The keeper tells you that the stream feeds a pond where frogs lay eggs. You borrow a map showing a safe path to the channel.",
    options: [
      { label: "Take the safe path with the map", next: "nest" },
      { label: "Invite the keeper to come along", next: "team" },
    ],
  },
  nest: {
    text: "Under the branch you notice a small frog sheltering. You can make room for the stream without disturbing its hiding place.",
    options: [
      { label: "Clear a small side channel carefully", next: "gentle" },
      { label: "Mark the spot and bring an expert", next: "team" },
    ],
  },
  team: {
    text: "You and the keeper check for wildlife, then clear a safe channel together. Water returns to the pond, and the village makes a plan to care for it.",
    options: [],
    ending: true,
  },
  gentle: {
    text: "A gentle trickle flows around the branch. The frog stays safe, and the pond begins to refill. Back in the village, you share what careful observation can do.",
    options: [],
    ending: true,
  },
};
const CHARACTER_COLORS = [
  { name: "Teal", value: "#219488" },
  { name: "Purple", value: "#7955ab" },
  { name: "Gold", value: "#a47825" },
  { name: "Orange", value: "#ae592f" },
];
const CHARACTER_ROLES = ["Naturalist", "Cartographer", "Inventor"];

export function AdventureCreator({ level = "explore" }: MindGameProps) {
  const adventure =
    level === "explore" ? { title: "Forest adventure", nodes: ADVENTURE } : EXTRA_ADVENTURES[level];
  const nodes: Record<string, AdventureNode> = adventure.nodes;
  const [role, setRole] = useState(CHARACTER_ROLES[0]!);
  const [outfit, setOutfit] = useState(CHARACTER_COLORS[0]!);
  const [name, setName] = useState("River");
  const [node, setNode] = useState("start");
  const [trail, setTrail] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const current = nodes[node]!;
  const story = [
    adventure.title,
    `${name || "The explorer"} · ${role} · ${outfit.name} outfit`,
    ...trail.map((id) => nodes[id]!.text),
    current.text,
    note,
  ].join("\n\n");
  return (
    <>
      <h2>{adventure.title}</h2>
      <p className="bs-instruction">
        Shape a story through your choices. Explore another path whenever you like.
      </p>
      <Scene theme="adventure" className="bs-story-scene" />
      <label className="bs-field">
        Name your explorer
        <input type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
      </label>
      <div className="mind-avatar">
        <UserRound size={55} color={outfit.value} aria-hidden />
        <div>
          <strong>
            {name || "Your explorer"} · {role}
          </strong>
          <fieldset>
            <legend>Character role</legend>
            <div className="bs-options">
              {CHARACTER_ROLES.map((choice) => (
                <button
                  key={choice}
                  className="bs-option"
                  type="button"
                  aria-pressed={role === choice}
                  onClick={() => setRole(choice)}
                >
                  {choice}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Outfit color</legend>
            <Swatches
              colors={CHARACTER_COLORS}
              color={outfit.value}
              onChange={(value) => {
                setOutfit(CHARACTER_COLORS.find((choice) => choice.value === value)!);
              }}
            />
          </fieldset>
        </div>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="bs-story-text min-w-0 flex-1" aria-live="polite">{current.text}</p>
        <NarrationButton lang="en" text={[current.text, ...current.options.map((option) => option.label)].join(". ")} />
      </div>
      {current.ending ? (
        <>
          <h2>
            {current.endingTitle ??
              (node === "team"
                ? "The power of working together"
                : "The power of gentle observation")}
          </h2>
          <label className="bs-field">
            Add your own final chapter
            <textarea
              rows={3}
              value={note}
              maxLength={2000}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What happened in the village next?"
            />
          </label>
          <button className="bs-btn" onClick={() => download(story, "my-brainspark-adventure.txt")}>
            Save adventure
          </button>
        </>
      ) : (
        <div className="bs-options">
          {current.options.map((option) => (
            <button
              className="bs-option"
              key={option.next}
              onClick={() => {
                setTrail([...trail, node]);
                setNode(option.next);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      <div className="bs-actions">
        <button
          className="bs-btn bs-btn-secondary"
          disabled={!trail.length}
          onClick={() => {
            setNode(trail.at(-1)!);
            setTrail(trail.slice(0, -1));
          }}
        >
          Back one choice
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setNode("start");
            setTrail([]);
            setNote("");
          }}
        >
          New adventure
        </button>
      </div>
    </>
  );
}
