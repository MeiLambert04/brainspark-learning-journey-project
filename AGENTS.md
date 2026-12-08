<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the default Nitro build output in `dist/` and the start script pointed at `dist/server/index.mjs`; Lovable deploys `dist/`, not Nitro's default `.output/`.
- Set Nitro's public output to `client/` inside the selected output directory; hosting serves CSS, scripts, images, and public files from that directory, not Nitro's default `public/`.
- Use Nitro's `cloudflare-module` preset for published builds; the hosting loader requires a Worker `fetch` export, which `node-server` does not provide.
- Keep dashboard suggestion selection in a pure helper using saved activity dates and the curriculum's year order, so recency and grade-plan sequencing can be tested independently of the UI.
- Derive the activity portfolio from unique saved module steps and retain completion dates without a history cap; count an achievement only for a five-step completed journey, so displayed totals reflect actual device-local work.
- Sparky's chat route delegates to a server-only AI Gateway adapter and exposes its stream through the chat UI; do not gate it on a separate provider key because the gateway manages credentials.
- Reuse the shared narration control and question narration helper across lessons and assessments so speech follows the active language without revealing answers or hints.
