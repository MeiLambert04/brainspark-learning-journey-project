import { useState } from "react";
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
export function LogicQuest() {
  const [level, setLevel] = useState(0);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const puzzle = LOGIC_PUZZLES[level];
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
        Clue {level + 1} of {LOGIC_PUZZLES.length}
      </h2>
      <p className="bs-instruction">{puzzle.clue} Try an idea—you can always try another.</p>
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
            {level === 4 ? "Open the door" : "Next clue"}
          </button>
        </div>
      )}
    </>
  );
}

export function CreateDesign() {
  const [color, setColor] = useState(PALETTE[0]!.value);
  const [cells, setCells] = useState<string[]>(Array(144).fill("#fff8e8"));
  const [history, setHistory] = useState<string[][]>([]);
  const [title, setTitle] = useState("My quiet world");
  function paint(i: number) {
    if (cells[i] === color) return;
    setHistory([...history.slice(-49), cells]);
    setCells(cells.map((value, index) => (index === i ? color : value)));
  }
  function save() {
    const rects = cells
      .map(
        (value, i) =>
          `<rect x="${(i % 12) * 40}" y="${Math.floor(i / 12) * 40}" width="40" height="40" fill="${value}"/>`,
      )
      .join("");
    download(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480">${rects}</svg>`,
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
      <div className="bs-pixel-grid" role="group" aria-label={title || "Pixel canvas"}>
        {cells.map((value, i) => (
          <button
            key={i}
            className="bs-pixel"
            style={{ background: value }}
            aria-label={`Row ${Math.floor(i / 12) + 1}, column ${(i % 12) + 1}: ${PALETTE.find((c) => c.value === value)?.name || "Cream"}`}
            onClick={() => paint(i)}
          />
        ))}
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
            setCells(Array(144).fill("#fff8e8"));
          }}
        >
          Clear canvas
        </button>
      </div>
      <p className="bs-mini-note">
        Idea starter: draw a river connecting two forests. What would you add to help visitors
        cross?
      </p>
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
export function villageMove(state: Village, action: string): { state: Village; message: string } {
  const next = { ...state, turn: state.turn + 1 };
  if (action === "gather") {
    next.wood += 2;
    return {
      state: next,
      message: "You gathered 2 fallen branches, leaving living trees to grow.",
    };
  }
  if (action === "forage") {
    next.food += 2;
    return { state: next, message: "You gathered 2 baskets of food, leaving some for wildlife." };
  }
  if (action === "garden" && state.wood >= 2) {
    next.wood -= 2;
    next.gardens++;
    return { state: next, message: "A new garden! Rest to harvest one basket per garden." };
  }
  if (action === "home" && state.wood >= 3 && state.food >= 2) {
    next.wood -= 3;
    next.food -= 2;
    next.homes++;
    return { state: next, message: "A welcoming home is ready." };
  }
  if (action === "water" && state.wood >= 2) {
    next.wood -= 2;
    next.water++;
    return { state: next, message: "A rain collector will help the village care for its water." };
  }
  if (action === "rest") {
    next.food += state.gardens;
    return {
      state: next,
      message: state.gardens
        ? `Your gardens grew ${state.gardens} baskets of food.`
        : "A peaceful rest. Build a garden to grow food while you rest.",
    };
  }
  return { state, message: "You need more supplies for that plan. Gather wood or forage first." };
}
export function StrategyTrails() {
  const [village, setVillage] = useState<Village>(START_VILLAGE);
  const [message, setMessage] = useState("Every choice is a step toward a thriving village.");
  const [history, setHistory] = useState<Village[]>([]);
  const won = village.homes >= 2 && village.gardens >= 2 && village.water >= 1;
  function act(action: string) {
    const result = villageMove(village, action);
    if (result.state !== village) setHistory([...history, village]);
    setVillage(result.state);
    setMessage(result.message);
  }
  return (
    <>
      <h2>Grow a thoughtful forest village</h2>
      <p className="bs-instruction">
        Build <strong>2 homes, 2 gardens, and 1 rain collector</strong>. Gather supplies and plan in
        any order. There is no turn limit.
      </p>
      <div className="bs-stats">
        <span>🪵 Wood: {village.wood}</span>
        <span>🍎 Food: {village.food}</span>
        <span>Choices made: {village.turn}</span>
      </div>
      <div className="bs-map" aria-label="Village map">
        {[
          "🌲",
          ...Array(village.homes).fill("🏡"),
          ...Array(village.gardens).fill("🌱"),
          ...Array(village.water).fill("💧"),
          "🌲",
          "🌳",
          "🌲",
        ]
          .slice(0, 12)
          .map((icon, i) => (
            <div
              key={i}
              aria-label={
                icon === "🏡"
                  ? "Home"
                  : icon === "🌱"
                    ? "Garden"
                    : icon === "💧"
                      ? "Rain collector"
                      : "Forest"
              }
            >
              {icon}
            </div>
          ))}
      </div>
      <p className="bs-mini-note">
        Village: {village.homes}/2 homes · {village.gardens}/2 gardens · {village.water}/1 rain
        collector. A home uses 3 wood + 2 food; a garden or rain collector uses 2 wood.
      </p>
      <div className="bs-options">
        {!won && (
          <>
            <button className="bs-option" onClick={() => act("gather")}>
              Gather wood +2
            </button>
            <button className="bs-option" onClick={() => act("forage")}>
              Forage food +2
            </button>
            <button className="bs-option" disabled={village.wood < 2} onClick={() => act("garden")}>
              Plant garden · 2 wood
            </button>
            <button
              className="bs-option"
              disabled={village.wood < 3 || village.food < 2}
              onClick={() => act("home")}
            >
              Build home · 3 wood + 2 food
            </button>
            <button className="bs-option" disabled={village.wood < 2} onClick={() => act("water")}>
              Collect rain · 2 wood
            </button>
            <button className="bs-option" onClick={() => act("rest")}>
              Rest & harvest
            </button>
          </>
        )}
      </div>
      <Status>
        {won
          ? "Your village has homes, gardens, and water. You planned a wonderful place to grow together!"
          : message}
      </Status>
      <div className="bs-actions">
        <button
          className="bs-btn bs-btn-secondary"
          disabled={!history.length}
          onClick={() => {
            setVillage(history.at(-1)!);
            setHistory(history.slice(0, -1));
            setMessage("A chance to try a different plan.");
          }}
        >
          Undo choice
        </button>
        <button
          className="bs-btn bs-btn-secondary"
          onClick={() => {
            setVillage(START_VILLAGE);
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
export function WordExplorer() {
  const [level, setLevel] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");
  const word = WORDS[level];
  if (!word)
    return (
      <div className="bs-finish">
        <h2>A whole world of new words.</h2>
        <p>
          You discovered forest, habitat, orbit, pollen, and canopy. Which word could you use in a
          story?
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
        Word discovery {level + 1} of {WORDS.length}
      </h2>
      <p className="bs-instruction">{word.clue} Tap the letters in order to build the word.</p>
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
type Trial = { light: number; water: number; growth: number; prediction: string };
export function ScienceLab() {
  const [light, setLight] = useState(4);
  const [water, setWater] = useState(4);
  const [prediction, setPrediction] = useState("");
  const [trials, setTrials] = useState<Trial[]>([]);
  const [growth, setGrowth] = useState(0);
  return (
    <>
      <h2>What helps a seed grow?</h2>
      <p className="bs-instruction">
        Make a prediction, choose sunlight and water, then run a pretend growing day. Try changing
        just one setting to compare results.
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
          <button
            className="bs-btn"
            onClick={() => {
              const result = plantGrowth(light, water);
              setGrowth(result);
              setTrials([...trials, { light, water, growth: result, prediction }]);
            }}
          >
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
        {trials.length
          ? `Experiment ${trials.length}: ${growth} growth units. ${growth === 0 ? "The seed needs a different balance of sunlight and water." : growth >= 5 ? "A strong growing day. Compare with another setting." : "Some growth! What happens if you change one setting?"}`
          : "Ready to investigate. Your prediction can be a sentence or an idea you say aloud."}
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
                        `Trial ${i + 1}: light=${t.light}, water=${t.water}, growth=${t.growth}. Prediction: ${t.prediction}`,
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
                setGrowth(0);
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
        This is a simplified model: water near 4 units and sunlight up to 6 units help this pretend
        plant. Real plants have different needs, and growth takes time. This model leaves out soil,
        temperature, and plant species.
      </p>
    </>
  );
}

type AdventureNode = { text: string; options: { label: string; next: string }[]; ending?: boolean };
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
export function AdventureCreator() {
  const [name, setName] = useState("River");
  const [node, setNode] = useState("start");
  const [trail, setTrail] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const current = ADVENTURE[node]!;
  const story = [
    `${name || "The explorer"}’s forest adventure`,
    ...trail.map((id) => ADVENTURE[id]!.text),
    current.text,
    note,
  ].join("\n\n");
  return (
    <>
      <h2>{name || "Your explorer"}’s forest adventure</h2>
      <p className="bs-instruction">
        Shape a story through your choices. Explore another path whenever you like.
      </p>
      <Scene theme="adventure" className="bs-story-scene" />
      <label className="bs-field">
        Name your explorer
        <input type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
      </label>
      <p className="bs-story-text" aria-live="polite">
        {current.text}
      </p>
      {current.ending ? (
        <>
          <h2>
            {node === "team" ? "The power of working together" : "The power of gentle observation"}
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
