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
- Use Nitro's `cloudflare-module` preset for published builds; the hosting loader requires a Worker `fetch` export, which `node-server` does not provide.
- Keep dashboard suggestion selection in a pure helper using saved activity dates and the curriculum's year order, so recency and grade-plan sequencing can be tested independently of the UI.
- Derive the activity portfolio from unique saved module steps and retain completion dates without a history cap; count an achievement only for a five-step completed journey, so displayed totals reflect actual device-local work.
