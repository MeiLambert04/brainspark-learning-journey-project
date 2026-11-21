# BrainSpark development and original brief

## Local development

Use Node.js 22.12 or newer and Bun for dependency installation.

```sh
bun install --frozen-lockfile
npm run dev -- --host 127.0.0.1 --port 5173
```

Open [http://localhost:5173](http://localhost:5173/). For a production build and a local smoke test, run:

```sh
npm run build
HOST=127.0.0.1 PORT=3000 npm start
```

Deploy the generated `.output` directory to a Node.js host and run `node .output/server/index.mjs` from the deployment root. Set `HOST` and `PORT` to the values your host requires.

## Cloudflare Workers and GitHub

Use a Cloudflare Worker to host the site and run its server routes. Workers Builds can watch GitHub and publish changes automatically. [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)

1. Review the deployment pull request and merge the version you want to publish to `main`. Cloudflare builds the branch on GitHub, so local edits need to be committed and pushed first.
2. In Cloudflare, open **Workers & Pages → Create application → GitHub**. Sign in to GitHub, then grant the Cloudflare app access to `MeiLambert04/brainspark-learning-journey-project` using **Only select repositories**. If a Worker called `brainspark` already exists, open that Worker and connect the repo under **Settings → Build**. [Cloudflare GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)
3. Enter the settings below and select **Save and Deploy**. Regular pushes to `main` will trigger a build and deploy. Enable branch previews in the Worker's build settings if you want shareable review links for other branches. [Build settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
4. Open the `workers.dev` address Cloudflare shows under the Worker. Check the homepage, Game Center, and a direct lesson link before sharing the address. Progress saves per browser and site address, so the hosted site starts with its own progress.

| Setting | Value |
| --- | --- |
| Worker name | `brainspark` |
| Production branch | `main` |
| Root directory | Repository root (default) |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npm run deploy:cloudflare` |
| Preview command, if enabled | `npm exec -- wrangler preview --config dist/cloudflare/server/wrangler.json` |

The build creates a Worker and its static files under `dist/cloudflare`. To test the Worker locally, use `bun install --frozen-lockfile`, then `npm run build:cloudflare` and `npm run preview:cloudflare`.

For the first public release, leave `OPENAI_API_KEY` unset. School walkthroughs, games, and lessons work without it. Sparky's optional open-ended chat should have usage controls before a live key is added to the public site.

### Optional Sparky AI chat

The helper wardrobe and tips work without credentials. To enable chat for local development, put an OpenAI API key in the ignored `.env.local` file as `OPENAI_API_KEY`. Use `OPENAI_MODEL` to override the default `gpt-4.1-mini`. In a hosted environment, set the key as a server-side secret. A configured chat sends the conversation and the selected grade to OpenAI.

## Moving an existing Lovable project

1. The app ships with original replacement artwork. The [homepage illustration](../src/assets/brainspark-hero.webp) covers the former hero images, and the [lightbulb icon](../public/favicon.png) serves as the favicon and pairs with the BrainSpark wordmark in the header. If access returns, save any project chats, design files, or original uploads you want to archive before disconnecting. The original asset manifests are in Git history. [Private Lovable project](https://lovable.dev/projects/2d5a6d92-561e-5b24-82f9-03bac63a032b)
2. If the site is already live, deploy and verify the Node.js build on your new host before switching a domain or unpublishing the old site. Progress and helper outfits are stored in each browser under the site's origin. If the URL's origin changes, existing saves stay at the old origin. Keeping the same HTTPS domain and port preserves those saves.
3. After exporting and verifying what you need, have a project owner or admin open **Project settings → Git → GitHub** in Lovable and choose **Disconnect** for this project. The existing GitHub repo and history are retained. Lovable creates a separate repository if you reconnect later. [Lovable's GitHub disconnect instructions](https://docs.lovable.dev/integrations/github#disconnect-a-project-from-a-github-repository)

## Original project brief

I’m building BrainSpark, an educational platform for Kindergarten through Grade 12. Use my attached BrainSpark concept deck as the primary product and design reference.

Before writing code, analyze the concept and create a practical implementation plan.

The platform should combine structured school lessons, educational games, creative projects, life skills, financial literacy, coding, AI education, nature exploration, and guided critical thinking.

Please plan the following:

A polished homepage with nine learning categories and intuitive navigation.

A grade-selection experience covering Kindergarten through Grade 12.

A consistent design system that evolves from playful for younger students to more mature for teenagers.

One complete learning journey: lesson, practice questions, quiz, educational game, and a reflection activity.

A student progress dashboard showing completed activities, skills practiced, weekly goals, and next steps.

A future roadmap for an AI tutor, creative studio, project gallery, life simulator, and additional learning modules.

DESIGN DIRECTION:
Create an original, premium-quality educational experience. Use modern typography, attractive illustrations, colorful but balanced accents, rounded cards, generous spacing, subtle animations, and responsive layouts. Avoid a generic corporate dashboard or a page filled with text.

IMPORTANT REQUIREMENTS:

Prioritize a working prototype over a large collection of unfinished features.

Distinguish functional features from visual placeholders.

Do not invent API integrations or claim that features work when they do not.

Protect student privacy and use age-appropriate content.

Use fictional financial data and do not require real cryptocurrency wallets or transactions.

Plan for mobile, tablet, and desktop screens.

Keep the architecture modular so additional subjects, games, and grade levels can be added later.

First, explain the recommended architecture, page structure, student journey, design system, and implementation phases. Identify any important unanswered questions and ask me before making major assumptions.

Do not start implementation until the plan has been presented.
