# BrainSpark game collections — review guide

This branch adds `/little-explorers` (Calm Play, K–3), `/mind-lab` (grades 3–7),
and `/games/:game`. Grade 3 can choose either collection. Grades 8–12 are outside
this change. Home and footer links lead into the collections; existing learning,
grade, progress, helper, category, and roadmap pages retain their content.

The design follows the supplied references with navy, turquoise, cream, soft gold,
rounded illustrated cards, and local nature-themed vector artwork. The artwork
is a simplified illustration treatment rather than a photographic reproduction.

## What to try

| Collection | Game | Review action |
| --- | --- | --- |
| K–3 | Nature Match | Reveal a mismatch, turn it over yourself, then find all six pairs. |
| K–3 | Build & Balance | Place a small stone first, try a larger one, undo, and build a full tower. |
| K–3 | Calm Coloring | Select colors, fill garden shapes, undo, and save an SVG picture. |
| K–3 | Story Builder | Choose a friend, setting, and discovery; add an ending and save the story. |
| K–3 | Puzzle Paths | Swap two tiles at a time; use number hints to complete the picture. |
| K–3 | Breath & Focus | Move through gentle breathing prompts manually; rest whenever you like. |
| 3–7 | Logic Quest | Retry an incorrect answer and solve five clues to open the door. |
| 3–7 | Create & Design | Color a 12×12 pixel canvas, undo, clear, and save the artwork as SVG. |
| 3–7 | Strategy Trails | Gather resources and build two homes, two gardens, and a rain collector. |
| 3–7 | Word Explorer | Build five words with letter tiles; request hints and undo letters. |
| 3–7 | Science Lab | Predict, vary sunlight and water, compare trials, and save the notebook. |
| 3–7 | Adventure Creator | Explore both endings, go back to change a choice, and save a final chapter. |

## Behavior and limits

- No sound, gameplay timers, flashing effects, automatic breathing cycles, or
  score pressure. Matching mismatches wait for the learner to turn them over.
- Touch and keyboard controls, visible focus, labelled shapes and tiles,
  text feedback, and live status announcements are included.
- Responsive card grids use three, two, or one columns according to screen width.
- Sessions are held in memory and restart when leaving a game. Downloads preserve
  artwork, stories, or experiment notes. No accounts or new backend are required.
- New game text is English. Existing English/Spanish learning pages and language
  selection remain intact.
- Science Lab explicitly describes its plant-growth model as simplified. It is
  an experiment in comparing inputs, not an accurate biology simulator.

## Validation

```sh
npm install --package-lock=false
npm test
npm run build
npx tsc --noEmit
```

Validation completed: 33 tests passed across six files, including 15 new game
interaction/rule tests; production build and TypeScript checks passed. The
standalone review bundle also passed DOM checks for navigation into and out of
all twelve games. A rendered browser/mobile screenshot review remains outstanding
because the session does not expose the required managed browser tool.

This branch is for review. Do not merge or publish until the owner has reviewed
and approved the result.
