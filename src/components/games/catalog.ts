export type Collection = "calm" | "lab";
export const GAMES = [
  {
    id: "nature-match",
    title: "Nature Match",
    collection: "calm",
    theme: "leaves",
    skill: "Memory & attention",
    description: "Turn over woodland cards. Find the little things that belong together.",
  },
  {
    id: "build-balance",
    title: "Build & Balance",
    collection: "calm",
    theme: "stones",
    skill: "Shapes & spatial thinking",
    description: "Start with a sturdy stone, then build a peaceful tower, one shape at a time.",
  },
  {
    id: "calm-coloring",
    title: "Calm Coloring",
    collection: "calm",
    theme: "color",
    skill: "Creativity & expression",
    description: "Choose a color and bring a little garden to life. Every color belongs.",
  },
  {
    id: "story-builder",
    title: "Story Builder",
    collection: "calm",
    theme: "story",
    skill: "Imagination & language",
    description: "A curious friend. A beautiful place. Where will your story go?",
  },
  {
    id: "puzzle-paths",
    title: "Puzzle Paths",
    collection: "calm",
    theme: "puzzle",
    skill: "Focus & problem solving",
    description: "Piece together a quiet mountain scene. Take all the time you need.",
  },
  {
    id: "breath-focus",
    title: "Breath & Focus",
    collection: "calm",
    theme: "bloom",
    skill: "Mindfulness & self-awareness",
    description: "Breathe gently with a flower. Pause, bloom, and find your own rhythm.",
  },
  {
    id: "logic-quest",
    title: "Logic Quest",
    collection: "lab",
    theme: "logic",
    skill: "Patterns & reasoning",
    description: "Follow the patterns, crack the woodland codes, and open a hidden door.",
  },
  {
    id: "create-design",
    title: "Create & Design",
    collection: "lab",
    theme: "design",
    skill: "Art & creative thinking",
    description: "Turn a blank canvas into a world of your own. Make a map, a pattern, anything.",
  },
  {
    id: "strategy-trails",
    title: "Strategy Trails",
    collection: "lab",
    theme: "strategy",
    skill: "Planning & decision making",
    description: "Grow a thriving forest village. Balance your supplies and plan each move.",
  },
  {
    id: "word-explorer",
    title: "Word Explorer",
    collection: "lab",
    theme: "words",
    skill: "Vocabulary & discovery",
    description: "Untangle nature words and discover the meaning behind each one.",
  },
  {
    id: "science-lab",
    title: "Science Lab",
    collection: "lab",
    theme: "science",
    skill: "Experiments & observation",
    description: "What helps a seed grow? Change one thing, make a prediction, and investigate.",
  },
  {
    id: "adventure-creator",
    title: "Adventure Creator",
    collection: "lab",
    theme: "adventure",
    skill: "Storytelling & choices",
    description:
      "Chart an adventure through the wild. Your choices shape the journey and its ending.",
  },
] as const;
export type GameId = (typeof GAMES)[number]["id"];
export type SceneTheme = (typeof GAMES)[number]["theme"];
export function getGame(id: string) {
  return GAMES.find((game) => game.id === id);
}
