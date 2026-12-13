# Changelog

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
