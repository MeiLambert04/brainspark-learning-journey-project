# EBrainSpark – Implementation Plan

Note: the concept deck did not arrive with the message. This plan uses the written brief only. If you re-attach the deck, the visual direction and category details will be adjusted to match it.

## Defaults assumed (questions were skipped)

- First complete journey: **Financial Literacy, Grades 3–5** ("Spark Coins: Needs vs. Wants & Budgeting"), using fictional coins only.
- Progress saved **on this device only**: no sign-up, no names, emails, or personal data collected. A nickname plus an emoji avatar is optional.
- Nine categories: School Lessons, Games, Creative Projects, Life Skills, Financial Literacy, Coding, AI Education, Nature Exploration, Critical Thinking.

## Page structure

```text
/                         Homepage: hero, nine category tiles, grade picker, "continue learning"
/grades                   Grade selection (K–12, grouped into 4 bands)
/categories/$category     Category page: modules by grade band (most show "Coming soon")
/learn/$module            Journey overview: 5 steps with progress
/learn/$module/lesson     Illustrated, chunked lesson (cards, not walls of text)
/learn/$module/practice   Practice questions with instant hints and feedback
/learn/$module/quiz       Scored quiz (5 questions) with a results screen
/learn/$module/game       "Budget Builder" game: drag items into a fictional coin budget
/learn/$module/reflect    Reflection prompts: emoji mood, short answer, "what I'd teach a friend"
/dashboard                Progress: completed activities, skills, weekly goal ring, next steps
/roadmap                  Future features, clearly labeled "Coming soon"
```

## Student journey

Pick a grade → homepage adapts to that grade band → choose a category → open a module → Lesson → Practice → Quiz → Game → Reflection → celebration screen → the dashboard updates with skills earned and a suggested next step.

## Design system

- Grade bands drive the theme through one setting on the page:
  - **K–2 "Sprout"**: big rounded shapes, bright colors, large type, bouncy motion
  - **3–5 "Explorer"**: playful but more structured
  - **6–8 "Navigator"**: calmer colors, tighter spacing
  - **9–12 "Pro"**: mature, editorial, deep tones with neon accents
- Typography: Fredoka (display, younger bands) or Space Grotesk (older bands), with Nunito Sans for body text.
- Each category has its own accent color and a generated illustration.
- Rounded cards, generous spacing, subtle hover lift, step transitions, confetti when a step is completed. Animations respect the device's reduced-motion setting.
- Layouts for mobile (single column, bottom nav), tablet (2-column), and desktop (3-column, top nav).

## Functional vs placeholder


| Functional                                                                                | Visual placeholder ("Coming soon")                         |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Grade selection and theme switching                                                       | Modules in the other 8 categories                          |
| Full Financial Literacy journey (5 steps)                                                 | AI Tutor, Creative Studio, Project Gallery, Life Simulator |
| Scoring, hints, the game                                                                  | Parent/teacher views, accounts                             |
| Dashboard with real saved progress                                                        | Saving across devices                                      |
| No AI or outside services are connected, and nothing is labeled as working when it isn't. | &nbsp;                                                     |


## Privacy and safety

No accounts, tracking, or chat. Reflection answers stay on the device and can be cleared with a "Reset my progress" button. All content is age-appropriate and all money is fictional.

## Implementation phases

1. **Foundation**: design system, grade-band themes, layout and navigation, illustrations.
2. **Homepage and grades**: hero, category tiles, grade picker, category pages.
3. **Learning journey**: lesson, practice, quiz, game, and reflection for the first module.
4. **Dashboard**: activity history, skills, weekly goal, next steps.
5. **Roadmap page and polish**: responsive checks, accessibility, page titles and descriptions.
6. **Later (not in this build)**: Lovable Cloud accounts with parental consent (COPPA), and an AI tutor through the Lovable AI Gateway with safety filters.

## Technical details

- Content lives in typed data files: `src/content/categories.ts`, `src/content/grades.ts`, `src/content/modules/<id>.ts`. A module defines its lesson cards, questions, quiz, game config, and reflection prompts, so new subjects and grades are added as data with no new pages.
- Reusable step components (`LessonPlayer`, `QuestionSet`, `Quiz`, `ReflectionForm`) plus a game registry (`games/budget-builder`) keyed by id.
- Progress store: a small React context saved to localStorage and read after the page loads to avoid layout flashes. It is designed so it can later be swapped for Lovable Cloud.
- Theme: a `data-band` attribute on `<html>` switches the CSS token sets in `styles.css`.
- Tests: quiz scoring, budget-game rules, and how progress is calculated.

## Open questions (answer anytime; defaults above apply until then)

1. Can you re-attach the concept deck?
2. Should the first journey be a different subject or grade?
3. Do you want accounts now or later?
4. Should the content be in English only, or also Spanish?