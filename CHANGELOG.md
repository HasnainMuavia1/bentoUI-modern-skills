# Changelog

## 1.3.3

- Auth screens: split layout (bordered form tile with logo and Back pill, black brand panel with a grain gradient). Unbuilt social sign-in is disabled with a "Coming soon" tooltip.
- Landing and public pages: white page with black grain bands, a shared full-width header and black footer, hero without a box, animated SVG illustrations for role cards, legal pages on the same shell.
- New rules against boxes and glows on public pages and against invented proof (logos, testimonials, numbers).
- Public pages use white tokens (no grey canvas inside previews); pricing switch and plan cards; AI prompt box and chat replay; no giant footer wordmark.

## 1.3.2

- AI assistant mark animated everywhere from the shared `Icon` (breathing ring, orbiting orb, thinking arc, glow); typing greeting with a brand caret.

## 1.3.1

- Landing pages: every section kept and built from bento tiles (pill header, hero tile, heading tiles, mixed-span feature grid with one accent tile, pricing tiles, dark CTA tile, footer tile). New rule against grey section bands.
- Auth screens: one large centred card, no showcase grid; 48px login fields.

## 1.3.0 · 2026-12-13

Hierarchy, workspace pages and a consistency sweep the loop runs on its own.

- standards-shell §4.4 breadcrumbs: one trail per page, complete, current page bold with `aria-current`.
- §4.5 detail pages: hero / details / content / tabs / side-panel tiles, colour for state and the primary action (60-30-10), three text tiers, pill state chips.
- §4.6 workspace pages (calendars, boards, chat, editors) fill the viewport on desktop; reading pages keep natural height.
- §4.7 auth pages and setup wizards: form tile plus a bento showcase tile.
- standards-components §18 calendars and date navigation: bento month grid, hatched non-working days, a month filter with a picker.
- §19 consistency sweep: searches and their fixes for popovers, spinners, skeletons, chips, callouts, semantic money colours, second brand colours for AI, gradients, glows, button radius overrides, `bg-white`, glyph icons and faint filter pills.
- audit.js: `duplicate-breadcrumb`, `breadcrumb-current-not-bold`, `content-on-canvas`, `second-brand-colour`, `page-not-filling-viewport`.
- SKILL.md: hierarchy check and consistency sweep are part of every loop step, without asking.
- README: chart schemes gallery (five brand colours, light and dark).
- `bento-charts.tsx`: average pill with formatted values, ticks hidden near it, gauge mixes with the card colour.
- Collapse toggle moves to the **top** of the sidebar; a current panel icon replaces the old glyph; rail icons 22px, stroke 2.1, brand colour, centred; the assistant icon is always brand-coloured with a reduced-motion-safe "thinking" animation.
- Fill-the-viewport as a global shell rule (`app-main` last tile grows) plus `page-not-filling-viewport` in the audit.
- Kanban columns and chat panes are white tiles; one 36px toolbar control height; title and icon actions on one row.
- Disabled states are solid neutrals (no faded brand); page tabs are a white pill track with a solid brand active tab; filter rows use filter pills only; fields and inner panels inside tiles are white.
- Collaboration and security: `main` protected (PRs only, one code-owner approval, resolved threads, required checks, no force-push or deletion); SECURITY.md with private vulnerability reporting; CODEOWNERS; Dependabot for Actions; CodeQL; workflows on least-privilege tokens with Actions pinned to commit SHAs; squash merges with automatic branch deletion.

## 1.2.0 · 2026-12-13

Charts are now part of the restyle, with code to do it.

- `assets/bento-charts.tsx`: dependency-free React + SVG bento charts (bars, lines, donut, breakdown, rank list, status breakdown, segment meter, tick gauge, progress ring, progress bar, sparkline, legend). Type-checked against a real Next.js 16 + Tailwind v4 app.
- Section 13 opens with "charts are part of every restyle", a search command to find every chart, and a 15-point bento chart checklist: pill columns on hatched tracks, one brand highlight with glow, average line, lines on the same track grammar, inverted tooltips, thick rounded donuts with real gaps, rank lists, status breakdowns, tick gauges, small marks, motion.
- Responsive chart rules (390 / 768 / 1440): measured pixels, colliding labels hidden, tooltips flipped and clamped (with the `calc(-100%)` placement bug called out), wider gutter for the Avg pill.
- "Rejected before": charts left in the old style.
- `bg-hatch` also gets a faint base fill.

## 1.1.0 · 2026-12-13

Lessons from restyling a large app (98 pages) with an orange brand.

- Brand-coloured variant: when the user names a brand colour it replaces inverted for primary actions, the active nav item, selected segments, switches and the focus ring, with contrast-checked shades (orange example given).
- Fields and soft controls are white with a visible `--border-strong` edge everywhere; the grey fill inside cards is gone (it read as disabled).
- Segmented controls: chosen option is a solid brand pill on a white bordered track (`segGroup` / `segItem`).
- Medium (500) is the body weight for UI text; sidebar labels 85% foreground, bold section headings.
- Shell: header always shows the product mark, no duplicate workspace block in the sidebar, collapse toggle pinned to the sidebar bottom, one back control per page, roomier account name.
- Warm wash is optional and off for warm brands.
- New "rejected before" entries for each of the above.
- README: install steps for every major AI agent (skills CLI, Claude Code, Claude.ai, Codex, Cursor, Copilot, Gemini CLI, OpenCode, and a no-install prompt).
- `SKILL.md`: script paths are relative to the skill folder, so the skill works outside Claude Code.

## 1.0.0 · 2026-12-08

First public release.

- `bentoui` skill: standards from the reference app redesign, the page ledger (`pages.py`) and the in-browser audit (`audit.js`).
- Shell, component and checklist standards with exact class strings.
- Drop-in Tailwind v4 tokens (`bento-tokens.css`).
- JSON prompt v2.1.
- Claude Code plugin and marketplace manifests.
