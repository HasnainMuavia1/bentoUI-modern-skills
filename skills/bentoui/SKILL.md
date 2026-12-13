---
name: bentoui
description: bentoUI, the bento theme for web app screens. Use it to restyle, audit or make responsive every page of an app in the bento theme. The theme means Satoshi font everywhere, separated rounded bento tiles on a grey canvas, inverted pill actions, Hugeicons, real brand logos, compact charts and a warm bottom glow. Use it when the user mentions bento, bentoUI, the bento theme or grid, Satoshi, or asks to make all pages or screens consistent, modern or responsive (mobile, tablet, laptop), or to "work in a loop" so no page is missed. It visits every route the router defines at phone, tablet and desktop widths. On each page it audits, fixes and re-checks, and it records progress in a ledger until every page is done. Visual changes only, never functionality.
---

# bentoUI

This skill brings every page of an app to one bento look and makes each page responsive. It works page by page in a loop, keeping a ledger, so no page is skipped.

## The standard: what the reference app shipped

The bento theme is not a mood board. It is the system shipped in a production Next.js 16 + Tailwind v4 + shadcn app (about 140 screens). The standards files below record that implementation, with exact class strings and values. Every page you touch must match them. When a rule and the standards disagree, **the standards win**.

**Read these before any change:**

| File | What it holds | When |
|---|---|---|
| `references/bento-rules.md` | One-page checklist, plus what the reviewer rejected before | Keep open the whole run |
| `references/standards-shell.md` | Type scale, colour use, framed shell (header, search pill, sidebar, canvas), breakpoints, mobile, motion, dark mode, with exact class strings | Before touching layout, type, colour or responsiveness |
| `references/standards-components.md` | Buttons, inputs, searchable selects, date picker, menus, dialogs and sheets, toasts, tabs, the universal data table (with phone card mode), row actions, forms, rich-text toolbar, charts, KPI cards, icons, logos, empty and loading states, with exact class strings | Before touching any component |
| `references/bento-prompt-v2.json` | The full spec (the enhanced JSON prompt) | For any rule not covered above |

**Start from the shipped tokens instead of re-inventing them:**
- `assets/bento-charts.tsx`: drop-in bento charts (bars, lines, donuts, rank lists, status breakdowns, gauges, rings, progress bars, sparklines), responsive and dependency-free.
- `assets/bento-tokens.css`: drop-in Tailwind v4 tokens (Satoshi, light and dark palette, inverted pill, radii, shadows, motion, spacing, bento canvas, soft controls, warm wash, legibility floor, 44px touch areas, dashboard scaling). Copy it in after `@import "tailwindcss"`. Load Satoshi with the Fontshare `<link>` in the root layout, not an `@import` inside this file.
- The component recipes in `references/standards-components.md` (data table, dialogs, forms, charts and so on) are the reference implementation: build or restyle each component to that recipe. When a project has its own version, restyle it to match; don't swap it out wholesale if that would change behaviour.
- **Logos:** any brand, provider, marketplace or payment name is shown with its real logo, never as plain text. Keep logos in `public/logos/` as webp, record where each came from in `public/logos/SOURCES.md`, and use only logos the project is allowed to use.

**Known leftovers are work items.** The "Known gaps" (shell) and "Known leftovers" (components) sections list the drift that real projects pick up: legacy icon imports, an off-radius confirm dialog, raw hex in a status pill, chart labels under 12px, stray accent text colour, list pages that never declared their phone card layout. Look for the same drift in the project you are working on and fix it when the loop reaches the page that shows it.

**Hard rules for the whole run:**
- Change visuals only. Never touch routes, permissions, API calls, data, validation or logic. Add no features, widgets or fake data.
- Satoshi is mandatory. A page is not done if any visible text renders in another face.
- Commit, push or open PRs only when the user says so.
- Match the standard: same classes, radii, tokens, icons and logos as the standards files. Don't invent a new style for one page.
- Fix the shared component before the page. One fix in `DataTable`, `Dialog` or the shell fixes many pages. Patch a single page only when the problem is really local to it.

**Paths.** `<skill-dir>` below is the folder that holds this `SKILL.md` (for example `~/.claude/skills/bentoui`, `~/.codex/skills/bentoui` or `.agents/skills/bentoui`). Use the real path when you run a command.

## 1. Set up (once per run)

1. **Find the app root.** It is the folder holding `src/app` or `app` .
2. **Build the ledger from the router:**
   ```bash
   python3 <skill-dir>/scripts/pages.py init --root <app-root>
   python3 <skill-dir>/scripts/pages.py status --root <app-root>
   ```
   - It lists every `page.tsx` (Next.js) or route file (React Router), not just what the menu shows.
   - It keeps earlier statuses, so re-running `init` after a break resumes the run.
   - Add `.bentoui/` to the app's `.gitignore` if `init` says so.
3. **List every chart.** Run `rg -l "recharts|echarts|chart.js|<svg|Donut|Gauge|Sparkline|Chart" src` and restyle the shared chart components to `references/standards-components.md` §13 before the page loop (or copy `assets/bento-charts.tsx`). Charts are part of "done" on every page that shows one; verify them with sample numbers at 390, 768 and 1440, since local data is often all zeros.
4. **Confirm Satoshi is wired in.** The root layout must link the Fontshare stylesheet, and `--font-ui` must start with `"Satoshi"`. Fix this first if either is missing.
5. **Start the app.** Use the dev server (for example `pnpm dev`, or `docker compose up -d`; use the project's local seed account). Open it in a browser you can drive (in Claude Code: the built-in browser pane or Claude in Chrome; in other agents: their browser or Playwright MCP), since it is a localhost page. Sign in with the local seed account only, never a production credential.

## 2. The loop: repeat until `next` prints ALL PAGES DONE

```bash
python3 <skill-dir>/scripts/pages.py next --root <app-root>
```

For the page it returns:

1. **Open it.**
   - Dynamic routes (`[id]`, `:id`): open the list page and click the first row to get a real record.
   - If the list is empty, mark the page `issue` with the note "no data". Move on, and come back after seeding.
2. **Check each width: 390, 768, 1024, 1440.** Also check 360 if 390 is tight, and 1280 for dense pages. At each width:
   - Set the viewport (`resize_window` with width and height, for example 390x844, 768x1024, 1024x768, 1440x900), then reload.
   - Run `scripts/audit.js`: read the file and pass its full text to the browser's JavaScript tool. The JSON it returns lists rule violations:
     - `font-not-satoshi`
     - `page-horizontal-scroll`
     - `element-past-viewport`
     - `text-under-Npx`
     - `input-under-16px-on-phone`
     - `tap-target-under-44px`
     - `legacy-lucide-icon`
     - `brand-name-without-logo`
     - `dialog-radius-below-bento`
     - `img-missing-alt`
     - `duplicate-breadcrumb`, `breadcrumb-current-not-bold`
     - `content-on-canvas`
     - `second-brand-colour`
     - `page-not-filling-viewport`
   - Take a screenshot and judge it against `bento-rules.md`, especially the "rejected before" list. The audit cannot see design quality: tile separation, chart size, spacing, a page looking like a different template.
   - Open the page's dialogs, dropdowns, date pickers, filters and drawer, then audit and screenshot them too. Most inconsistencies hide there.
3. **Dark mode.** Repeat the screenshot and audit at 390 and 1440.
   - **Hierarchy check (every page, no need to ask):** is the main content on white tiles, is there exactly one breadcrumb trail with a bold current item, do state and the primary action carry colour, does a workspace page (calendar, board, chat) reach the bottom of the canvas, are filters and date navigation visible pills? (standards-shell §4.4-4.6, standards-components §18.)
   - **After each shared fix, re-run the consistency sweep** (standards-components §19) and fix new hits without asking.
4. **Fix.** Edit the shared component or token first, then the page. Keep every prop, handler and data path unchanged.
5. **Re-check** the widths that failed until the audit is clean and the screenshot looks right. If a check fails three times on the same thing, mark the page `issue` with a note and move on; the final sweep comes back to it.
6. **Record:**
   ```bash
   python3 <skill-dir>/scripts/pages.py widths <route> 390,768,1024,1440 --root <app-root>
   python3 <skill-dir>/scripts/pages.py mark <route> done --root <app-root>
   ```
   - Use `mark <route> issue --note "..."` when something is left.
   - Use `skip` only for redirect-only or catch-all routes, with a note.
7. **Every 5 pages:**
   - Run the type check and lint (`pnpm exec tsc --noEmit`, `pnpm lint` in the app root).
   - Fix anything you broke.
   - Print `pages.py status` so the user sees progress.

Keep looping in the same turn. The ledger lives on disk, so a context summary or a new session picks up where it stopped: run `init`, then `next`. For a long unattended run the user can type `/loop /bentoui continue`.

## 3. Final sweep (after ALL PAGES DONE)

1. Return to every `issue` page and finish it, or explain why it cannot be finished.
2. Re-open the shell pages: the dashboard, one list, one detail, one form, one dialog. Check them at 390 and 1440 so later shared fixes did not regress earlier pages.
3. Search the code for leftovers. Each hit is either fixed or explained:
   - `rg "from \"lucide-react\"" src` (legacy icons)
   - `rg "font-family" src --glob '!globals.css'` (components setting their own font)
   - `rg "#[0-9a-fA-F]{6}" src/components src/app --glob '*.tsx'` (raw colours)
4. Run the type check and lint once more.
5. **Report to the user:**
   - pages done out of the total
   - the shared components changed
   - per-page fixes worth knowing
   - anything left as `issue`, with the reason
   - what was not verified, for example dynamic pages that had no data

## Bringing bentoUI to a new project

The ledger and audit work on any Next.js App Router or React Router app.
1. Copy `assets/bento-tokens.css` in after `@import "tailwindcss"`, and add the Fontshare Satoshi `<link>` to the root layout.
2. Build the shell (framed header with centred search pill, white sidebar card with the inverted active pill, collapsible rail, `.bento-canvas` main panel, phone dock and drawer) from `references/standards-shell.md`, keeping the project's own routes, navigation items and permissions.
3. Move every list onto the universal data table recipe, and every form onto card sections with a title column (`references/standards-components.md`).
4. Add real logos for every brand the app names.
5. Run the loop.

A Shopify embedded app that uses Polaris keeps Polaris: there, apply only the type and spacing rules that Polaris allows.
