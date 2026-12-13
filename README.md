<div align="center">

<img src="docs/logo.png" alt="bentoUI logo" width="96" height="96" />

# bentoUI · Modern Skills

**A production-tested bento design system, packaged as a Claude Code skill.**<br/>
Satoshi type, separated rounded tiles, inverted pill actions, real brand logos, compact charts,<br/>
and a responsive audit loop that visits **every page** of your app until none is left.

<p>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-0B7A71?style=flat-square" /></a>
  <img alt="Claude Code plugin" src="https://img.shields.io/badge/Claude%20Code-plugin%20%2B%20skill-171717?style=flat-square&logo=anthropic&logoColor=white" />
  <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-171717?style=flat-square" />
  <img alt="Font: Satoshi" src="https://img.shields.io/badge/font-Satoshi-171717?style=flat-square" />
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
  <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-16A34A?style=flat-square" /></a>
</p>

<p>
  <a href="#-install">Install</a> ·
  <a href="#-gallery">Gallery</a> ·
  <a href="#-how-the-loop-works">How it works</a> ·
  <a href="#-the-design-system-at-a-glance">Design system</a> ·
  <a href="#-the-json-prompt">JSON prompt</a> ·
  <a href="#-contributing">Contributing</a> ·
  <a href="#-credits">Credits</a>
</p>

<img src="docs/screenshots/hero.webp" alt="bentoUI dashboard on desktop and phone" width="100%" />

<sub>A fictional demo workspace rendered with the bentoUI tokens. Every name and number on this page is made up.</sub>

</div>

---

## <img src="https://api.iconify.design/hugeicons/magic-wand-01.svg?color=%230B7A71" width="22" align="top" /> Why bentoUI

Most "make it modern" prompts give you one pretty dashboard and 100 pages that still look like 2015. **bentoUI is different:**

- **It is a real, shipped system, not a mood board.** Every rule, radius, colour and class string comes from a production redesign of a 140-screen web app, written down as rules and class strings.
- **It misses no page.** The skill reads your router, builds a ledger of every route, and loops page by page at phone, tablet, laptop and desktop widths until the ledger is empty.
- **It checks, not guesses.** An in-browser audit catches non-Satoshi text, sideways scrolling, tiny text, inputs that make iOS zoom, tap targets under 44px, legacy icons and brand names that should be logos.
- **Visual changes only.** Routes, permissions, API calls, data and logic are never touched.

## <img src="https://api.iconify.design/hugeicons/layers-01.svg?color=%230B7A71" width="22" align="top" /> Features

<table>
<tr>
<td width="50%" valign="top">

<img src="https://api.iconify.design/hugeicons/text-font.svg?color=%230B7A71" width="20" align="top" /> **Satoshi everywhere**<br/>
One face for text, inputs, tables, charts, dialogs and toasts. Regular for text, Medium for titles. Nothing under 12px.

</td>
<td width="50%" valign="top">

<img src="https://api.iconify.design/hugeicons/grid-view.svg?color=%230B7A71" width="20" align="top" /> **True bento separation**<br/>
Header, sidebar and content are separate rounded tiles on a calm grey canvas, never one flat sheet.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/sidebar-left.svg?color=%230B7A71" width="20" align="top" /> **Framed app shell**<br/>
Centred search pill, white sidebar card, inverted near-black active pill, and a collapsible icon rail with tooltips.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/table-02.svg?color=%230B7A71" width="20" align="top" /> **One universal data table**<br/>
Pill tabs with counts, a View menu (columns, sort, export), and rows that become cards on phones.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/chart-histogram.svg?color=%230B7A71" width="20" align="top" /> **Compact bento charts**<br/>
Hatched columns, segment meters, tick gauges and a dot-matrix map, all in tiles of different shapes.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/smart-phone-01.svg?color=%230B7A71" width="20" align="top" /> **Responsive by default**<br/>
Bottom dock with a raised primary action, drawer navigation, bottom-sheet dialogs, 16px inputs, 44px targets.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/moon-02.svg?color=%230B7A71" width="20" align="top" /> **Light and dark**<br/>
Every token has a dark twin; badges and pills stay readable; the warm glow halves at night.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/paint-brush-02.svg?color=%230B7A71" width="20" align="top" /> **Warm "temperature" glow**<br/>
A barely-there amber wash rising from the bottom of the dashboard, sidebar and chart cards.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/repeat.svg?color=%230B7A71" width="20" align="top" /> **Loop with a ledger**<br/>
Progress lives on disk, so a long run survives breaks and new sessions. Pair it with `/loop` for unattended runs.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/checkmark-badge-01.svg?color=%230B7A71" width="20" align="top" /> **Automated audit**<br/>
Ten checks run in the page itself and return JSON, so "done" means verified, not "looks fine to me".

</td>
</tr>
</table>

## <img src="https://api.iconify.design/hugeicons/dashboard-square-01.svg?color=%230B7A71" width="22" align="top" /> Gallery

> All screens below are a **fictional demo workspace** built from the bentoUI tokens, Satoshi and Hugeicons. They show the theme, not any real product.

### Dashboard: light and dark

<table>
<tr>
<td><img src="docs/screenshots/dashboard-light.webp" alt="Dashboard, light mode" /></td>
<td><img src="docs/screenshots/dashboard-dark.webp" alt="Dashboard, dark mode" /></td>
</tr>
</table>

Separate tiles for header, sidebar and canvas, an inverted active pill, a warm glow rising from the bottom, and charts in tiles of different shapes.

### <img src="https://api.iconify.design/hugeicons/chart-histogram.svg?color=%230B7A71" width="22" align="top" /> Up close: bento charts

<img src="docs/screenshots/charts.webp" alt="Bento charts: hatched columns, tick gauge, segment meters, dot heatmap, progress list" />

<details>
<summary><b>Same charts in dark mode</b></summary>
<br/>
<img src="docs/screenshots/charts-dark.webp" alt="Bento charts in dark mode" />
</details>

<table>
<tr>
<td width="25%" valign="top"><b>Hatched columns</b><br/><sub>Solid actuals over a hatched target, one highlighted best day, a dashed average with its own label.</sub></td>
<td width="25%" valign="top"><b>Tick gauge</b><br/><sub>An inverted tile, 40 ticks, a goal marker and two stat chips. No donut, no 3D.</sub></td>
<td width="25%" valign="top"><b>Segment meters</b><br/><sub>A stacked strip for the total, then one dotted meter per row in the chart palette.</sub></td>
<td width="25%" valign="top"><b>Dot heatmap</b><br/><sub>Round cells in one hue with opacity steps, plus three summary chips.</sub></td>
</tr>
</table>

### <img src="https://api.iconify.design/hugeicons/paint-board.svg?color=%230B7A71" width="22" align="top" /> Any brand colour: chart schemes

The same chart code with only `--primary` and the chart tokens swapped. Light and dark.

<table>
<tr><td><img src="docs/screenshots/schemes/charts-ember.webp" alt="Charts in an orange scheme" /></td><td><img src="docs/screenshots/schemes/charts-iris.webp" alt="Charts in an indigo scheme" /></td></tr>
<tr><td><img src="docs/screenshots/schemes/charts-lagoon.webp" alt="Charts in a teal scheme" /></td><td><img src="docs/screenshots/schemes/charts-grove.webp" alt="Charts in a green scheme" /></td></tr>
<tr><td><img src="docs/screenshots/schemes/charts-ember-dark.webp" alt="Orange scheme, dark mode" /></td><td><img src="docs/screenshots/schemes/charts-iris-dark.webp" alt="Indigo scheme, dark mode" /></td></tr>
</table>

<table>
<tr><td><img src="docs/screenshots/schemes/bars-rosewood.webp" alt="Bar chart, rose scheme" /></td><td><img src="docs/screenshots/schemes/bars-lagoon-dark.webp" alt="Bar chart, teal scheme, dark" /></td><td><img src="docs/screenshots/schemes/bars-grove-dark.webp" alt="Bar chart, green scheme, dark" /></td></tr>
</table>

### <img src="https://api.iconify.design/hugeicons/analytics-up.svg?color=%230B7A71" width="22" align="top" /> KPI tiles

<img src="docs/screenshots/kpis.webp" alt="KPI tiles with icon chips and delta pills" />

Round tinted icon chips, a large Medium-weight number, and a green or orange delta pill.

### <img src="https://api.iconify.design/hugeicons/puzzle.svg?color=%230B7A71" width="22" align="top" /> Components

<table>
<tr>
<td><img src="docs/screenshots/components.webp" alt="Buttons, chips, tabs, form fields, menu, toast and dialog in light mode" /></td>
</tr>
<tr>
<td><img src="docs/screenshots/components-dark.webp" alt="The same components in dark mode" /></td>
</tr>
</table>

Inverted pill for the main action, outline and ghost for the rest, tinted status chips, segmented tabs, 16px inputs with a 16.8px radius, a 20px menu, a toast and a confirm dialog.

### <img src="https://api.iconify.design/hugeicons/star.svg?color=%230B7A71" width="22" align="top" /> Icons

<img src="docs/screenshots/icons.webp" alt="Hugeicons stroke set in soft tinted chips" />

One stroke weight from [Hugeicons](https://hugeicons.com) everywhere, set in soft tinted chips.

### <img src="https://api.iconify.design/hugeicons/table-02.svg?color=%230B7A71" width="22" align="top" /> Universal data table

<img src="docs/screenshots/data-table.webp" alt="Data table with pill tabs, search, filters and View menu" />

Pill tabs with counts, a search pill, one Filters pill, one View menu, uppercase headers, soft dividers, status chips and pill pagination.

### <img src="https://api.iconify.design/hugeicons/smart-phone-01.svg?color=%230B7A71" width="22" align="top" /> Phones and tablets

<img src="docs/screenshots/mobile-trio.webp" alt="Phone screens: list as cards, navigation drawer, dark dashboard" />

<table>
<tr>
<td width="34%"><img src="docs/screenshots/mobile-dashboard.webp" alt="Phone dashboard" /></td>
<td><img src="docs/screenshots/tablet-dashboard.webp" alt="Tablet dashboard" /></td>
</tr>
</table>

Table rows become cards, the sidebar becomes a drawer, and a floating dock keeps the main action one tap away.

## <img src="https://api.iconify.design/hugeicons/package-02.svg?color=%230B7A71" width="22" align="top" /> Install

bentoUI follows the open [Agent Skills](https://agentskills.io) format: one folder with a `SKILL.md`, plus `references/`, `scripts/` and `assets/`. Any agent that reads skills can use it, and any other AI can use the JSON prompt.

| Agent | Fastest way |
|---|---|
| <img src="https://api.iconify.design/hugeicons/command-line.svg?color=%230B7A71" width="16" align="top" /> **Any skills-aware agent** | `npx skills add HasnainMuavia1/bentoUI-modern-skills` |
| <img src="https://api.iconify.design/hugeicons/ai-brain-01.svg?color=%230B7A71" width="16" align="top" /> **Claude Code** | Plugin marketplace, or copy to `~/.claude/skills/` |
| <img src="https://api.iconify.design/hugeicons/ai-chat-02.svg?color=%230B7A71" width="16" align="top" /> **Claude.ai / Claude Desktop** | Upload `bentoui.zip` under Settings → Capabilities → Skills |
| <img src="https://api.iconify.design/hugeicons/code.svg?color=%230B7A71" width="16" align="top" /> **OpenAI Codex CLI** | Copy to `~/.codex/skills/` |
| <img src="https://api.iconify.design/hugeicons/cursor-magic-selection-02.svg?color=%230B7A71" width="16" align="top" /> **Cursor** | Copy to `.cursor/skills/` (project) or `~/.cursor/skills/` |
| <img src="https://api.iconify.design/hugeicons/github-01.svg?color=%230B7A71" width="16" align="top" /> **GitHub Copilot (VS Code agent mode)** | Copy to `.github/skills/` |
| <img src="https://api.iconify.design/hugeicons/star.svg?color=%230B7A71" width="16" align="top" /> **Gemini CLI** | Copy to `~/.gemini/skills/` |
| <img src="https://api.iconify.design/hugeicons/source-code.svg?color=%230B7A71" width="16" align="top" /> **OpenCode, Goose, Amp, Windsurf, Cline and others** | `npx skills add …` or copy to `.agents/skills/` |
| <img src="https://api.iconify.design/hugeicons/chat-bot.svg?color=%230B7A71" width="16" align="top" /> **ChatGPT, Gemini web, v0, Bolt, Lovable** | Paste the JSON prompt |

> Skill folders differ a little between tool versions. If a path below is not picked up, check your agent's docs for "skills" and drop the same `bentoui` folder there.

### 1. One command for every agent (recommended)

The open [`skills`](https://skills.sh) CLI detects the agents on your machine and installs the skill into each of them:

```bash
npx skills add HasnainMuavia1/bentoUI-modern-skills
```

Pick specific agents, or install for your user instead of the project:

```bash
npx skills add HasnainMuavia1/bentoUI-modern-skills -a claude-code -a codex -a cursor -a gemini-cli -a github-copilot -a opencode
```

```bash
npx skills add HasnainMuavia1/bentoUI-modern-skills -g
```

### 2. Claude Code

As a plugin:

```bash
claude plugin marketplace add HasnainMuavia1/bentoUI-modern-skills
```

```bash
claude plugin install bentoui@bentoui-modern-skills
```

Or inside a session: `/plugin marketplace add HasnainMuavia1/bentoUI-modern-skills`, then `/plugin install bentoui@bentoui-modern-skills`.

Or copy the folder (see step 4 for the clone):

```bash
mkdir -p ~/.claude/skills && cp -R bentoUI-modern-skills/skills/bentoui ~/.claude/skills/
```

Start a new session and run `/bentoui`, or just ask for the bento theme.

### 3. Claude.ai and Claude Desktop

1. Build the zip from a clone (step 4):
   ```bash
   cd bentoUI-modern-skills/skills && zip -r ../bentoui.zip bentoui
   ```
2. In Claude, open **Settings → Capabilities**, turn on **Code execution**, then under **Skills** choose **Upload skill** and pick `bentoui.zip`.
3. Ask Claude to "use the bentoUI skill" on your screens or code. The page loop needs a browser it can drive, so the full loop works best in Claude Code.

### 4. Copy by hand (Codex, Cursor, Copilot, Gemini CLI and others)

Clone once:

```bash
git clone https://github.com/HasnainMuavia1/bentoUI-modern-skills.git
```

Then copy `skills/bentoui` to the folder your agent reads:

| Agent | Your user (all projects) | One project |
|---|---|---|
| Claude Code | `~/.claude/skills/bentoui` | `.claude/skills/bentoui` |
| OpenAI Codex CLI | `~/.codex/skills/bentoui` | `.agents/skills/bentoui` |
| Cursor | `~/.cursor/skills/bentoui` | `.cursor/skills/bentoui` |
| GitHub Copilot | `~/.copilot/skills/bentoui` | `.github/skills/bentoui` |
| Gemini CLI | `~/.gemini/skills/bentoui` | `.gemini/skills/bentoui` |
| OpenCode | `~/.config/opencode/skills/bentoui` | `.opencode/skills/bentoui` |
| Anything else | | `.agents/skills/bentoui` |

For example, for Codex:

```bash
mkdir -p ~/.codex/skills && cp -R bentoUI-modern-skills/skills/bentoui ~/.codex/skills/
```

**Agents without skill support** (older Cursor rules, Windsurf rules, Cline, Aider): copy the folder into your project, then add one line to `AGENTS.md`, `.cursorrules`, `.windsurfrules` or `CONVENTIONS.md`:

```text
For any UI work, follow skills/bentoui/SKILL.md and the files it links to.
```

### 5. Any AI chat (no install)

Paste [`prompts/bento-ui-prompt.json`](prompts/bento-ui-prompt.json) into ChatGPT, Gemini, Claude, v0, Bolt, Lovable or any coding agent. It is the complete spec as one structured prompt; add one line such as "Apply this to my dashboard page" and your code.

### Requirements for the page loop

- **Python 3** for `scripts/pages.py` (the route ledger).
- **Your app running locally** (`pnpm dev` or similar).
- **A browser the agent can drive** for `scripts/audit.js`: Claude Code's built-in browser or Claude in Chrome, a Playwright or Chrome DevTools MCP server in other agents. Without one, the agent can still apply the standards from the docs; only the automatic audit is skipped.

## <img src="https://api.iconify.design/hugeicons/mouse-left-click-01.svg?color=%230B7A71" width="22" align="top" /> Usage

```text
/bentoui
```

Or just ask in plain words, and the skill starts by itself:

- "Make every page of this app bento and responsive. Work in a loop, miss no page."
- "Audit the settings pages at phone and tablet widths in the bento theme."
- "Bring the bento theme to this new Next.js project."
- For long unattended runs: `/loop /bentoui continue`

The ledger can also be driven by hand (paths shown for Claude Code; use your agent's skill folder):

```bash
python3 ~/.claude/skills/bentoui/scripts/pages.py init   --root ./frontend   # find every route
python3 ~/.claude/skills/bentoui/scripts/pages.py next   --root ./frontend   # the next page to do
python3 ~/.claude/skills/bentoui/scripts/pages.py mark "/dashboard" done --root ./frontend
python3 ~/.claude/skills/bentoui/scripts/pages.py status --root ./frontend   # progress
```

## <img src="https://api.iconify.design/hugeicons/repeat.svg?color=%230B7A71" width="22" align="top" /> How the loop works

```mermaid
flowchart LR
    A[Read the router] --> B[Ledger of every page]
    B --> C{Next page?}
    C -- yes --> D[Open at 390 / 768 / 1024 / 1440]
    D --> E[Run the audit + screenshot]
    E --> F[Fix shared component first,<br/>then the page]
    F --> G{Clean at every width<br/>and in dark mode?}
    G -- no --> E
    G -- yes --> H[Mark done]
    H --> C
    C -- none left --> I[Final sweep:<br/>leftovers, typecheck, lint]
```

**What the audit checks** (`skills/bentoui/scripts/audit.js`, runs in the page, read-only):

| Check | Why |
|---|---|
| `font-not-satoshi`, `satoshi-not-loaded` | Satoshi is part of the theme; one stray face breaks it |
| `page-horizontal-scroll`, `element-past-viewport` | No sideways page scroll at any width |
| `text-under-12px` / `text-under-13px` | Legibility floor on desktop and on phones and touch screens |
| `input-under-16px-on-phone` | Smaller inputs make iOS Safari zoom on focus |
| `tap-target-under-44px` | WCAG 2.5.5 and Apple HIG touch targets |
| `nowrap-text-overflowing` | Text spilling out of pills and cells |
| `legacy-lucide-icon` | One icon family (Hugeicons) per screen |
| `brand-name-without-logo` | Real logos, never plain-text brand names |
| `dialog-radius-below-bento` | Dialogs follow the bento radius scale |
| `img-missing-alt` | Accessible images |

## <img src="https://api.iconify.design/hugeicons/palette.svg?color=%230B7A71" width="22" align="top" /> The design system at a glance

**Colour**

| Role | Light | Dark |
|---|---|---|
| Canvas | ![](https://img.shields.io/badge/-%23F4F4F6-F4F4F6?style=flat-square) | ![](https://img.shields.io/badge/-%2309090B-09090B?style=flat-square) |
| Card / tile | ![](https://img.shields.io/badge/-%23FFFFFF-FFFFFF?style=flat-square) | ![](https://img.shields.io/badge/-%2318181B-18181B?style=flat-square) |
| Text | ![](https://img.shields.io/badge/-%23141414-141414?style=flat-square) | ![](https://img.shields.io/badge/-%23FAFAFA-FAFAFA?style=flat-square) |
| Inverted action pill | ![](https://img.shields.io/badge/-%23171717-171717?style=flat-square) | ![](https://img.shields.io/badge/-%23F5F5F6-F5F5F6?style=flat-square) |
| Accent (links, focus, chart-1) | ![](https://img.shields.io/badge/-%230B7A71-0B7A71?style=flat-square) | ![](https://img.shields.io/badge/-%232DD4BF-2DD4BF?style=flat-square) |
| Success / Warning / Danger / Info | ![](https://img.shields.io/badge/-%2316A34A-16A34A?style=flat-square) ![](https://img.shields.io/badge/-%23D97706-D97706?style=flat-square) ![](https://img.shields.io/badge/-%23DC2626-DC2626?style=flat-square) ![](https://img.shields.io/badge/-%232563EB-2563EB?style=flat-square) | same hues, lifted |

**Radius**

| Element | Radius |
|---|---|
| Main canvas panel | 28px (sm) · 32px (lg) |
| Cards, tiles, sidebar card, dialogs | 28px · KPI cards 24px on phones |
| Dropdowns, popovers, flyouts | 20px |
| Inputs, menu items | `rounded-xl` (about 17px) |
| Buttons, nav items, chips, search | pill |

**Type** (Satoshi, `tabular-nums` for every figure)

| Role | Size / weight |
|---|---|
| Dashboard greeting | 28 → 32px · Medium · -0.035em |
| Page title | 25.6px · Medium · -0.03em |
| Card title | 20.8px · Medium · -0.03em |
| KPI value | 18 → 30px · Medium · -0.04em |
| Body | 16px phones · 15px from 768px |
| Labels / captions | 13px / 12px, never tighter tracking |

**Breakpoints**

| Width | Behaviour |
|---|---|
| < 640 | Phone header, stacked page headers, bottom-sheet dialogs |
| < 768 or touch | 16px inputs, 13–14px small text, 44px targets |
| < 1024 | Sidebar becomes a drawer, floating dock appears |
| 1024–1499 | Dashboard scales down to fit small laptops |
| ≥ 2200 | Dashboard scales up for very wide monitors |

Everything above ships as one drop-in file: [`skills/bentoui/assets/bento-tokens.css`](skills/bentoui/assets/bento-tokens.css) (Tailwind v4).

## <img src="https://api.iconify.design/hugeicons/file-01.svg?color=%230B7A71" width="22" align="top" /> The JSON prompt

[`prompts/bento-ui-prompt.json`](prompts/bento-ui-prompt.json) (v2.1) is the full spec in one structured prompt. It started as a universal "enterprise UI transformation" prompt and grew with everything that redesign shipped:

- `typography_system`, `color_system`, `border_radius_system`, `elevation_system`, `layout_system`
- `application_shell`, `data_tables`, `forms_and_workflows`, `overlays_and_feedback`, `data_visualization`
- `responsive_design` with check widths, phone, tablet and laptop rules
- `implementation_standard`: what was actually built, area by area
- `page_coverage_loop`: how to make sure no page is missed
- `review_feedback_lessons`: what reviewers rejected ("too AI", messy, text instead of logos, oversized charts)
- `known_leftovers_backlog`: the kinds of drift to hunt for

## <img src="https://api.iconify.design/hugeicons/folder-01.svg?color=%230B7A71" width="22" align="top" /> Repository structure

```text
bentoUI-modern-skills/
├── .claude-plugin/
│   ├── plugin.json              # Claude Code plugin manifest
│   ├── marketplace.json         # lets /plugin install this repo
│   └── icon.png
├── skills/bentoui/
│   ├── SKILL.md                 # the skill: standards + the page loop
│   ├── references/
│   │   ├── bento-rules.md       # one-page checklist
│   │   ├── standards-shell.md   # type, colour, shell, breakpoints, motion, dark mode
│   │   ├── standards-components.md  # every component recipe with class strings
│   │   └── bento-prompt-v2.json # the full spec
│   ├── scripts/
│   │   ├── pages.py             # route discovery + progress ledger
│   │   └── audit.js             # in-browser audit, returns JSON
│   └── assets/bento-tokens.css  # drop-in Tailwind v4 tokens
├── prompts/bento-ui-prompt.json # the JSON prompt for any AI tool
└── docs/screenshots/            # gallery
```

## <img src="https://api.iconify.design/hugeicons/rocket-01.svg?color=%230B7A71" width="22" align="top" /> Roadmap

- [ ] More stacks: Vite + React Router, Remix, Nuxt, SvelteKit
- [ ] A shadcn registry so components install with one command
- [ ] Optional accent presets (graphite, ocean, violet, sunset)
- [ ] Visual regression snapshots per page in the ledger
- [ ] Eval suite for the skill (`claude plugin eval`)

Have an idea? [Open an issue](https://github.com/HasnainMuavia1/bentoUI-modern-skills/issues/new/choose) or start a [discussion](https://github.com/HasnainMuavia1/bentoUI-modern-skills/discussions).

## <img src="https://api.iconify.design/hugeicons/user-group.svg?color=%230B7A71" width="22" align="top" /> Contributing

Contributions are very welcome: new component recipes, stack support, audit checks, screenshots, typo fixes. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started, and please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## <img src="https://api.iconify.design/hugeicons/award-01.svg?color=%230B7A71" width="22" align="top" /> Credits

bentoUI stands on the work of these people and projects. Thank you.

| What | By | Licence | Used for |
|---|---|---|---|
| [Satoshi](https://www.fontshare.com/fonts/satoshi) | Indian Type Foundry, via Fontshare | [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl) | The only typeface. Loaded from Fontshare, not bundled here. |
| [Hugeicons](https://hugeicons.com) (free set) | Hugeicons | MIT ([`@hugeicons/core-free-icons`](https://www.npmjs.com/package/@hugeicons/core-free-icons)) | Icons in the theme, the screenshots and this README. |
| [Iconify](https://iconify.design) | Vjacheslav Trushkin and contributors | MIT | Serves the Hugeicons shown in this README. |
| [Tailwind CSS](https://tailwindcss.com) | Tailwind Labs | MIT | `bento-tokens.css` is written for Tailwind v4. |
| [shadcn/ui](https://ui.shadcn.com) | shadcn | MIT | Component structure the recipes build on. |
| [Base UI](https://base-ui.com) | MUI | MIT | Headless primitives under the shadcn components. |
| [Next.js](https://nextjs.org) | Vercel | MIT | The page loop's route discovery targets the App Router. |
| [Playwright](https://playwright.dev) | Microsoft | Apache-2.0 | Rendering the screenshots. |
| [ImageMagick](https://imagemagick.org) and [libwebp](https://developers.google.com/speed/webp) | ImageMagick Studio; Google | ImageMagick License; BSD-3-Clause | Composing and compressing the gallery images. |
| [Shields.io](https://shields.io) | Shields.io contributors | CC0 | Badges at the top. |
| [Claude Code](https://claude.com/claude-code) | Anthropic | Anthropic terms | The plugin and skill format bentoUI ships in. |

All names, companies, people and numbers in the screenshots are fictional; any resemblance to real ones is a coincidence. Product, brand and company names mentioned in the docs (for example in the logo rules) are trademarks of their owners and are used only to describe compatibility.

## <img src="https://api.iconify.design/hugeicons/agreement-02.svg?color=%230B7A71" width="22" align="top" /> License

[MIT](LICENSE) © 2026 Hasnain Muavia.

Third-party fonts, icons and tools keep their own licences; see [Credits](#-credits).

## <img src="https://api.iconify.design/hugeicons/github-01.svg?color=%230B7A71" width="22" align="top" /> Author

**Hasnain Muavia** · [@HasnainMuavia1](https://github.com/HasnainMuavia1)

If bentoUI helps you ship a calmer, cleaner product, please ⭐ the repo. It helps others find it.
