export const MIND_LEVELS = [
  { id: "explore", label: "Explore", ages: "Ages 9–11" },
  { id: "challenge", label: "Challenge", ages: "Ages 12–13" },
  { id: "expert", label: "Expert", ages: "Ages 14–15" },
] as const;

export type MindLevel = (typeof MIND_LEVELS)[number]["id"];
export type MindGameProps = { level?: MindLevel };

export const LOGIC_CHALLENGES = {
  challenge: [
    {
      clue: "Two different steps alternate. Which value unlocks the dial?",
      sequence: "4 · 7 · 14 · 17 · 34 · ?",
      options: ["37", "51", "68"],
      answer: "37",
      why: "The steps alternate between adding 3 and doubling. After 34, add 3.",
    },
    {
      clue: "A key sits in one box. Exactly one of these labels is true.",
      sequence: "A: In B. · B: Not in B. · C: In C.",
      options: ["Box A or B", "Only box C", "Any box"],
      answer: "Box A or B",
      why: "The first two labels are opposites, so one is already true. The third must be false, which rules out C.",
    },
    {
      clue: "Each letter advances two places, wrapping around at Z. Decode DBXG.",
      sequence: "A → C · Y → A",
      options: ["BZVE", "BZXE", "FXZI"],
      answer: "BZVE",
      why: "Reverse the shift by moving back twice: D→B, B→Z, X→V, G→E.",
    },
    {
      clue: "A red book arrived before a gold book. A teal book arrived after the gold book. Which book was in the middle?",
      sequence: "Red < Gold < Teal",
      options: ["Red", "Gold", "Teal"],
      answer: "Gold",
      why: "Gold is after red and before teal, so it must be in the middle.",
    },
  ],
  expert: [
    {
      clue: "There are two interleaved sequences. Complete the lock code.",
      sequence: "2 · 30 · 5 · 26 · 8 · 22 · ?",
      options: ["11", "18", "24"],
      answer: "11",
      why: "Odd positions grow by 3 (2, 5, 8, 11). Even positions fall by 4 (30, 26, 22).",
    },
    {
      clue: "One guide always tells the truth and the other always lies. Ask either guide one question to find the safe door.",
      sequence: "Left door · Right door",
      options: [
        "Which door would the other guide call safe?",
        "Which door do you call safe?",
        "Are you the truthful guide?",
      ],
      answer: "Which door would the other guide call safe?",
      why: "Both guides point to the unsafe door when asked this. Take the opposite door.",
    },
    {
      clue: "A code leaves remainder 2 when divided by 3, and remainder 2 when divided by 5.",
      sequence: "10 < code < 20",
      options: ["13", "16", "17"],
      answer: "17",
      why: "17 = 3×5 + 2 and 17 = 5×3 + 2, so it satisfies both conditions.",
    },
    {
      clue: "Every violet tile is numbered. Some numbered tiles are square. What must follow?",
      sequence: "Violet ⊆ Numbered",
      options: [
        "Some violet tiles are square",
        "A violet tile cannot be unnumbered",
        "All numbered tiles are violet",
      ],
      answer: "A violet tile cannot be unnumbered",
      why: "Being violet is enough to guarantee a number. The shape information does not establish overlap with violet tiles.",
    },
  ],
};

export const WORD_CHALLENGES = {
  challenge: [
    {
      word: "ESTUARY",
      mix: "TYUREAS",
      clue: "Where a river meets the sea and fresh and salt water mix.",
      fact: "Try using estuary to describe a place on a map.",
    },
    {
      word: "CONTOUR",
      mix: "TOORCNU",
      clue: "An outline or line showing the shape of a land surface.",
      fact: "On a map, a contour line joins places at the same elevation.",
    },
    {
      word: "EVIDENCE",
      mix: "CEDENIEV",
      clue: "Information that helps support or challenge a claim.",
      fact: "Good investigators ask whether their evidence fits more than one explanation.",
    },
    {
      word: "SYMMETRY",
      mix: "YMMYSRET",
      clue: "A balanced arrangement where parts correspond across a line or around a point.",
      fact: "A folded paper design can have mirror symmetry.",
    },
  ],
  expert: [
    {
      word: "BIODIVERSITY",
      mix: "VISYBOEDIRTI",
      clue: "The variety of living things in a place or across the planet.",
      fact: "Biodiversity can describe variety within a species, among species, and among ecosystems.",
    },
    {
      word: "HYPOTHESIS",
      mix: "STYOHPSHIE",
      clue: "A proposed explanation that can be tested.",
      fact: "A testable hypothesis helps you decide which evidence to gather.",
    },
    {
      word: "ARCHIPELAGO",
      mix: "GLORAPIACHE",
      clue: "A group or chain of islands.",
      fact: "Many island chains have formed through volcanic activity, though there are other origins.",
    },
    {
      word: "CORRELATION",
      mix: "TORIRONCALE",
      clue: "A relationship in which two quantities tend to vary together.",
      fact: "A correlation alone does not establish which quantity causes the other to change.",
    },
  ],
};

export type AdventureNode = {
  text: string;
  options: { label: string; next: string }[];
  ending?: boolean;
  endingTitle?: string;
};

export const EXTRA_ADVENTURES = {
  challenge: {
    title: "The missing harbor light",
    nodes: {
      start: {
        text: "A foggy harbor has lost its guiding lamp. At low tide, three footprints lead away from the tower.",
        options: [
          { label: "Read the keeper’s tide chart", next: "chart" },
          { label: "Follow the footprints to the workshop", next: "workshop" },
        ],
      },
      chart: {
        text: "The chart shows when the causeway will flood. An old bell can warn boats until the lamp is fixed.",
        options: [
          { label: "Organize a bell signal from shore", next: "bell" },
          { label: "Take the higher path to the workshop", next: "workshop" },
        ],
      },
      workshop: {
        text: "The lamp’s lens is here, wrapped for a repair. The apprentice says the keeper thought it was still in the tower.",
        options: [
          { label: "Help test the repaired lens", next: "lens" },
          { label: "Send a messenger and set up the bell", next: "bell" },
        ],
      },
      bell: {
        text: "Your crew rings a steady pattern from shore. The boats find their way, and the keeper publishes a backup signal plan.",
        options: [],
        ending: true,
        endingTitle: "A harbor that listens",
      },
      lens: {
        text: "The apprentice tests the lens on dry land before reinstalling it. The lamp lights again, and you add the repair record to the harbor journal.",
        options: [],
        ending: true,
        endingTitle: "A light worth sharing",
      },
    } satisfies Record<string, AdventureNode>,
  },
  expert: {
    title: "The last page of the sky atlas",
    nodes: {
      start: {
        text: "A sky atlas predicts a rare moonrise, but its final map is missing. The archive and the observatory disagree about where to look.",
        options: [
          { label: "Check the original archive notes", next: "archive" },
          { label: "Compare sightings at the observatory", next: "scope" },
        ],
      },
      archive: {
        text: "The archive mentions two towers with the same name. One overlooked a lake that has since dried.",
        options: [
          { label: "Compare the old shoreline with the current map", next: "lake" },
          { label: "Ask an astronomer to verify the date", next: "scope" },
        ],
      },
      scope: {
        text: "The sightings suggest the observation was made a day earlier than the atlas says. A copied note may have lost its date.",
        options: [
          { label: "Check the copied dates against the originals", next: "lake" },
          { label: "Record the disagreement and invite other observers", next: "observatory" },
        ],
      },
      lake: {
        text: "A stone marker at the dry lake matches the map’s sketch. The librarian can verify the clue, but the moonrise is soon.",
        options: [
          { label: "Publish a provisional map with its uncertainty", next: "map" },
          { label: "Wait for verification and arrange two viewing parties", next: "observatory" },
        ],
      },
      map: {
        text: "Your provisional map helps visitors find the moonrise. Your notes also make clear where new evidence could change the story.",
        options: [],
        ending: true,
        endingTitle: "The map with a question mark",
      },
      observatory: {
        text: "The viewing groups compare their sketches. Together they turn one fragile record into a shared, well-checked atlas.",
        options: [],
        ending: true,
        endingTitle: "A sky atlas for everyone",
      },
    } satisfies Record<string, AdventureNode>,
  },
};
