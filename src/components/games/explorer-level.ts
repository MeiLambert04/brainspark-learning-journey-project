export const EXPLORER_LEVELS = [
  { id: "sprout", label: "Sprout", ageLabel: "Ages 4–5" },
  { id: "bloom", label: "Bloom", ageLabel: "Age 6" },
  { id: "trail", label: "Trail", ageLabel: "Age 7" },
] as const;

export type ExplorerLevel = (typeof EXPLORER_LEVELS)[number]["id"];
export type ExplorerGameProps = { level?: ExplorerLevel };

export const EXPLORER_INSTRUCTIONS = {
  "nature-match": "Tap two cards. Look for two pictures that match.",
  "build-balance": "Tap a piece to add it. Put the widest piece at the bottom.",
  "calm-coloring": "Pick a picture and a color. Tap a shape to paint it.",
  "story-builder": "Pick a friend, a place, and something to find.",
  "puzzle-paths": "Tap one piece, then another to swap them and finish the picture.",
  "breath-focus": "When you’re ready, tap to let the flower open and rest. Breathe gently.",
};
