# Our TRD

**BrainSpark · Hecho en Osa 2026**  
Demo Day walkthrough for Nature Match and the Grade 3 lemonade stand lesson.

Product requirements: [BrainSpark PRD](https://github.com/MeiLambert04/brainspark-learning-journey-project/blob/main/PRD%20%281%29.md).

## 1. Our system

```mermaid
flowchart LR
    Front["Game and lesson screens"] --> Rules["Match cards and check lesson answers"]
    Rules <--> Data["Bundled content and browser progress"]
```

- **Front:** Game Center leads to Little Explorers and Nature Match. The Grade 3 School page leads to the lemonade stand lesson and its five steps.
- **Data:** Game and lesson content ship with the app. The browser holds the current matching round in memory and saves play preferences and lesson progress locally.
- **Rules:** Nature Match compares two selected cards and waits for the player after a mismatch. The lesson marks each finished step, advances learners through the journey, and shows a completion message after they save a reflection.

## 2. Screens

1. **Home** (`/`) links to Game Center.
2. **Game Center** (`/categories/game-center`) links to Little Explorers and Mind Lab.
3. **Little Explorers** (`/little-explorers`) shows play levels and six games.
4. **Nature Match** (`/games/nature-match`) shows instructions, the card board, feedback, and replay on one screen.
5. **Grades and School** (`/grades`, `/categories/school`) let the learner choose Grade 3, Week 23, and Day 1.
6. **Lemonade stand lesson overview** (`/learn/school-3-w23d1`) shows the five steps and the learner’s progress.
7. **Lesson steps** (`/learn/school-3-w23d1/lesson`, then `practice`, `quiz`, `game`, and `reflect`) cover costs, prices, and profit and finish with a saved reflection.

## 3. Data

| What information? | Where does it come from? | Who updates it? | How often? |
|---|---|---|---|
| Game catalog, instructions, and levels | Source files and bundled art | Makers | When games change |
| Selected cards and matches | Current React component state | Player actions | At each turn, reset for a fresh round |
| Level, quiet mode, and sound preferences | Browser storage | Player | When a setting changes |
| Lesson text, questions, and answers | Bundled Grade 3 curriculum | Maker | When lesson content changes |
| Lesson progress, quiz score, reflection, selected grade, and language | Browser storage | Learner actions | As the learner uses the site |

## 4. Level and tools

- **The Stack:** The demo uses bundled data (Starter behavior). A hosted URL would make it Public. The two demo paths run without a shared database or live data feed.
- **Built with:** React and TypeScript, TanStack Start/Router, Tailwind and game CSS, Vite, and a Nitro Node server. Bun installs dependencies; Vitest runs the tests.

## 5. Files

| File | What it does |
|---|---|
| `src/routes/little-explorers.tsx` | Loads the collection screen. |
| `src/routes/games.$game.tsx` | Resolves the game ID and picks a player. An unknown ID returns a not-found response. |
| `src/components/games/LittleExplorers.tsx` | Sets up the young learner’s game screen, preferences, and optional audio. |
| `src/components/games/catalog.ts` and `src/components/games/explorer-level.ts` | List available games, play levels, and instructions. |
| `src/components/games/CalmGames.tsx` | Implements Nature Match and the other calm games. |
| `src/components/games/Games.test.tsx` | Checks game behavior, including beginner matches and mismatch recovery. |
| `src/content/curriculum/subjects/elementary.ts` | Defines the lemonade stand material and answer explanations. |
| `src/routes/learn.$module.$step.tsx` and `src/components/learn/Steps.tsx` | Route learners through the five steps and show feedback and completion. |
| `src/lib/progress.tsx` | Saves lesson progress, quiz scores, and reflections in the browser. |

## 6. Done when (our tests)

1. When I open Little Explorers with fresh settings, Sprout and Quiet mode are on.
2. When I open Nature Match on a phone-sized screen, I can read the instructions and reach all six cards.
3. When I pick two different pictures in Sprout, the game waits for me to choose **Try another pair**. Completed pairs stay matched. At levels with face-down cards, the button reads **Turn these over**.
4. When I match all three pairs, a completion message appears. **New woodland** resets the round.
5. When I open an unknown game URL, I see a not-found response.
6. When I open the Grade 3 lemonade stand lesson, I see a worked example where 20 coins in sales minus 8 in costs leaves 12 coins in profit.
7. When I finish the lesson, practice, quiz, and challenge, each step is recorded. The reflection can be saved after I pick a mood and enter a response, and the screen shows **Journey complete!**. Reloading the overview shows my saved progress.

Run `npm test` for the component and application tests. Try the full path from the homepage in a phone browser before presenting.

## 7. Where it lives

- Local: [http://127.0.0.1:5173/](http://127.0.0.1:5173/)
- Production: Run `npm run build` to produce `.output` and `npm start` to serve it with Node.js.
- Live demo: [Team: Add the address judges should use.]

## 8. What we don't know yet

- Which live address will judges use?
- Does the full walkthrough fit the available demo time on a phone?

**Checked by mentor:** [Team: Add after review.]
