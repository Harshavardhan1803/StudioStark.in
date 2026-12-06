<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Static frontend only: no backend, database or auth (user's brief). All content lives in `src/data/*.ts`.
- Portfolio entries reference media paths (`/media/...` under `public/media/<category>/`) or external URLs; never embed media in components.
- Never invent projects, contact details, bio facts or tool proficiency; empty data shows "Project coming soon" / hidden links.
- Motion: framer-motion for page/route entrances (keyed on pathname in __root, entrance only, no exit delay) and reveals; CSS keyframes/`press` utility for loops and button feedback — transform/opacity only, reduced-motion respected via MotionConfig + CSS media query. No React Three Fiber (CSS shapes suffice; keeps bundle light).
- Portfolio collections: configure each gallery's nullable Drive destination in `src/data/portfolioCollections.ts`; validate unique folder URLs before rendering external links, so placeholders cannot navigate. Keep project eligibility and comparison rules in `src/data/projectRules.ts` so gallery and dialog behavior stay consistent.
- Hero UI sounds: Web Audio synthesized in src/lib/sound.ts, muted by default, sessionStorage preference; no audio files (keeps bundle light, no autoplay).
- Theme: light/dark via .dark tokens in styles.css; class set pre-paint by themeInitScript (src/lib/theme.ts), saved in localStorage; switch uses View Transitions circle reveal. Use semantic tokens (bg-inverse for olive panels) so both themes work.

- Self-hosted image delivery: keep recovered originals in public/media and reference their root-relative URLs through src/data/imageAssets.ts; retain CDN pointers and checksum manifest as provenance so external hosts need no Lovable asset proxy.
