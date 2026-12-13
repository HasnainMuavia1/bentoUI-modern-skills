# Bento standard: tokens, type, shell, mobile, motion, dark mode

This is the shipped bento redesign of the reference app, written down as rules. Every value comes from the code. Paths are relative to `frontend/`. The portable token file is `../assets/bento-tokens.css`.

When this file and `bento-rules.md` disagree, **this file reflects the code**. See "Known gaps" at the end.

---

## 1. Tokens in one paragraph

- **Canvas and tiles.** The canvas is `--background #f4f4f6` (dark `#131315`). Tiles are `--card #ffffff` (dark `#1b1b1e`).
- **Text.** Text is `--foreground #141414`; secondary text is `--muted-foreground #52525b` (dark `#c8c8d0`).
- **Inverted.** `--inverted #171717` with white text in light mode, flipping to `#f5f5f6` with `#141414` in dark mode.
- **Brand.** The teal (`--primary #0b7a71`, dark `#2cc5b7`) is also `--ring` and `--chart-1`.
- **Shadows.** Light: `--shadow-card 0 1px 2px rgba(0,0,0,.04)`. Dark: `none`.
- **Spacing:**
  - `--page-pad: clamp(.75rem, 2.5vw, 1.25rem)`
  - `--page-gap: clamp(.75rem, 2vw, 1rem)`
  - `--card-pad: clamp(1rem, 2.5vw, 1.25rem)`
  - `--touch-min: 2.75rem`

Source: `src/app/globals.css` (product blocks around lines 277 and 349, base tokens around 146-158).

---

## 2. Typography

**Font.** Satoshi is the default and must load everywhere.
- `src/app/layout.tsx` links `https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap` with preconnects to `api.fontshare.com` and `cdn.fontshare.com`.
- `--font-ui: "Satoshi", …`. Tailwind's `font-sans` and `font-heading` both read `--font-ui`.
- The font picker list is in `src/lib/ui/fonts.ts`. It is specific to the reference app; other projects ship Satoshi alone.

**Weights** (`globals.css` around line 172):

| Class | Weight | Use |
|---|---|---|
| `font-normal` | 400 | all running text |
| `font-medium` | 500 | titles, labels, emphasis |
| `font-semibold` | **500** on purpose: Satoshi has no 600 | buttons, active nav, badges |
| `font-bold` | 700 | tiny chips only (rank dots, `text-[10px] font-bold`) |

Light weights (`font-thin`, `font-extralight`, `font-light`) are forced back to 400 in the product.

**Tracking.**
- Body: `--tracking-body -0.005em`.
- Headings: `--tracking-heading -0.03em`, used as `tracking-title`.
- Big numbers and the greeting go tighter: `-0.035em` to `-0.04em`.
- Small text is never tracked tighter: the legibility floor resets it to 0.

**Body size.** Body text is 16px below 768px and 15px from 768px, with line height 1.5 (`globals.css` base layer, `body:has(.product)`).

**Role scale.** These tokens live in `@theme`:

| Token | Size |
|---|---|
| `text-caption` | 12 |
| `text-label` | 13 |
| `text-ui` | 14 |
| `text-body` | 15 |
| `text-lead` | 16 |
| `text-subtitle` | 18 |
| `text-title` | 20 |
| `text-display` | 22 |

**Recipes in use:**

| Role | Classes | Source |
|---|---|---|
| Page title (lists, forms, module pages) | `m-0 truncate text-[1.6rem] leading-8 font-medium tracking-title text-foreground` (`pageTitle`) | `src/lib/ui/surface.ts` |
| Dashboard greeting | `text-[1.75rem] sm:text-[2rem] leading-tight font-semibold tracking-[-0.035em]` | `src/components/app/app-header.tsx` (`AppPageHeading`) |
| Card title | `text-[1.3rem] leading-tight font-medium tracking-[-0.03em]` in a `mb-3.5 min-h-9` row, with the action on the right | `src/components/dashboard/shipping-analytics.tsx` (`Panel`) |
| KPI label | `text-[13px] sm:text-[0.95rem] leading-snug font-medium` (2-line clamp on phones, truncate from sm) | `src/components/dashboard/metric-strip.tsx` |
| KPI value | `text-[1.15rem] min-[400px]:text-[1.3rem] sm:text-[1.85rem] leading-none font-medium tracking-[-0.04em] tabular-nums` | same |
| Table header | `text-[11px] font-semibold tracking-[0.05em] uppercase text-muted-foreground` (the floor renders it at 12/13px) | `src/components/data-table/data-table.tsx` |
| Sidebar section heading | `text-[11px] font-medium tracking-[0.14em] uppercase text-sidebar-foreground/60` | `src/components/app/app-sidebar.tsx` |
| Nav item | `h-11 rounded-full px-4 text-ui leading-5 tracking-[-0.006em] font-medium` | same |
| Nav child | `h-9 px-2.5 text-label` | same |
| Badge | `min-h-6 rounded-full px-2.5 py-0.5 text-caption font-semibold` | `src/components/ui/badge.tsx` |
| Header search text | `text-[0.95rem]`, placeholder `text-muted-foreground/80` | `app-header.tsx` |
| Description / secondary | `text-sm text-muted-foreground` | `src/components/forms/form-page.tsx` |

**Numbers.** Every figure uses `tabular-nums` (or `.font-tabular`). Never set `font-family` in a component.

---

## 3. Colour usage

- **Inverted** (`bg-inverted text-inverted-foreground`) is the action colour. Use it for:
  - the primary button (`button.tsx` `default`: `bg-inverted font-semibold … hover:bg-inverted/85`)
  - the active sidebar pill (`bg-sidebar-primary`, which is `#171717` in light mode)
  - the raised New-order dock button
  - the neutral delta chip
  - selected chips and tabs
  - native checkbox, radio and range controls (`accent-color: var(--inverted)`)
- **Teal / primary** is for links (`variant="link"`: `text-primary`), focus rings (`--ring`) and `chart-1` only. Never use it for buttons, nav or large fills.
  - Commit `2263ffc7` moved leftover teal accents on about 30 screens to neutral.
  - The logo teal `#00b3a6` is for brand marks only: white text on it is 2.6:1.
- **Neutral** covers everything else: cards, menus, inputs, secondary and outline buttons, icon chips (`bg-muted text-foreground`, round).
- **Status:**
  - Use the tokens only: `success`, `warning`, `danger`, `info`, each with a `*-foreground` for text on a tint. Example: `bg-success/10 text-success-foreground`.
  - Commit `6563d44d` replaced raw red, green and amber with these tokens.
  - KPI delta chips are solid: `bg-chart-10` when better, `bg-chart-4` when worse, `bg-inverted` when neutral, all with `text-white dark:text-black` (`metric-strip.tsx`).
- **Soft controls take their fill from where they sit** (`globals.css` around line 1225):
  - `--control` is `var(--card)` (white) directly on `.bento-canvas`.
  - Inside anything `bg-card`, `bg-surface`, `bg-popover`, `[role=dialog]` or `[data-slot=card]`, it becomes `color-mix(foreground 6%, card)` (grey).
  - Always pair the fill with the hairline `border-(--control-edge)`.
  - Recipe: `border border-(--control-edge) bg-control hover:bg-control-hover`. The outline and secondary buttons use exactly this (`src/components/ui/button.tsx`).
- **Charts.** Use `chart-1` to `chart-10` only. `chart-3` (`#b91c1c`) is deliberately deeper than `--danger`, so it stays distinct from the green `chart-5` for colour-blind users.

---

## 4. Application shell (framed layout, the default)

`useNavLayout` defaults to `"framed"` (`src/hooks/use-nav-layout.ts`). The shell lives in `src/components/app/app-shell.tsx`.

### 4.1 Structure

```
<div fixed inset-0 h-dvh bg-card>                      ← white frame
  <header full width>                                  ← brand · search pill · actions
  <div class="bento-canvas … bg-background">           ← one rounded grey panel
    <aside sidebar card/>  <main page/>
  </div>
</div>
```

**Canvas classes:**

```
bento-canvas flex min-h-0 min-w-0 flex-1 overflow-hidden bg-background
sm:mx-2 sm:mb-2 sm:rounded-[1.75rem] sm:ring-1 sm:ring-border/50
lg:mx-3 lg:mb-3 lg:rounded-[2rem]
```

| Width | Canvas |
|---|---|
| Phone | Edge to edge, square corners |
| sm (640) and up | 8px inset, 28px radius |
| lg (1024) and up | 12px inset, 32px radius |

**Main:**

```
px-[var(--page-pad)] pt-[var(--page-pad-top)] overflow-y-auto overscroll-y-contain
pb-[max(1.25rem,env(safe-area-inset-bottom,0px))]
max-lg:pb-[calc(6rem+env(safe-area-inset-bottom,0px))]
lg:pl-4            (framed)
```

**Tile recipe** (cards, sidebar, KPI):

```
rounded-[1.75rem] border border-black/[0.04] bg-card
shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.06)]
dark:border-white/[0.06]
```

This is `surfaceCard` in `src/lib/ui/surface.ts` and `card` in `src/components/dashboard/analytics-skeleton.tsx`.
- KPI cards drop to `max-sm:rounded-[1.5rem]` with `p-4 sm:p-5`.
- Dashboard panels use `p-5`.

### 4.2 Header (`src/components/app/app-header.tsx`)

- **Bar.** The height is `chromeBar` (`h-[calc(4rem+env(safe-area-inset-top))]`, `src/lib/ui/surface.ts`).
  - Framed adds `border-b-0 bg-transparent lg:h-[4.5rem] lg:gap-3 lg:px-5`, so the header sits on the white frame with no rule.
  - It is `sticky top-0 z-40`, above sticky table headers.
- **Brand.** The `<Wordmark stacked/>` link is hidden below lg. In framed it is `h-12 w-[14.25rem] rounded-full`, so it sits over the sidebar column and the search lines up with the content.
- **Search pill (`chromeField`):**

  ```
  flex h-11 lg:h-12 items-center rounded-full border border-(--control-edge) bg-control
  focus-within:border-ring focus-within:bg-card focus-within:ring-[3px] focus-within:ring-ring/20
  ```

  - Framed: `lg:mx-auto lg:w-full lg:max-w-[40rem] lg:flex-1`, a wide pill centred between the brand and the actions.
  - A search icon (20px) sits on the left, with `ml-4`.
  - The placeholder is **"Start searching here…"**, unless the page registers its own placeholder or a scope is picked ("Search {scope}…").
  - The **search-scope menu** sits behind a `FilterHorizontalIcon` button at the right end (`mr-1.5 size-9 rounded-full`). It opens on hover or click, closes after a 120ms delay, and appears as a `rounded-2xl` listbox under the pill.
  - `/` or Cmd/Ctrl+K focuses the search.
  - Non-framed layouts: `sm:w-72`, growing to `28rem` while in use (`transition-[width,max-width] duration-150 ease-out`).
- **Header icon buttons.** Outlined circles: `size-10 rounded-full border border-border/80 bg-card text-foreground hover:border-border-strong hover:bg-muted/60`. The Hugeicons glyph is 20px with stroke 2, and every button has an app `Tooltip` with its label. The notification bell (`src/components/app/notification-menu.tsx`) uses the same recipe, with a `bg-destructive` count badge and `ring-2 ring-card`.
- **Avatar** (`src/components/app/account-menu.tsx`, `layout="rich"`):
  - A ringed avatar: `size-10 ring-2 ring-(--chart-10) ring-offset-2 ring-offset-card`, plus a green status dot.
  - Next to it, name (`text-sm font-medium`) and role (`text-xs text-muted-foreground`), both `max-w-[10rem] truncate`, and a chevron. The name, role and chevron show from lg only.
  - In framed it is split from the icons by `lg:ml-2 lg:border-l lg:border-border lg:pl-3`.

### 4.3 Sidebar (`src/components/app/app-sidebar.tsx`)

- **Card.** The framed desktop sidebar is its own white tile on the canvas:

  ```
  lg:my-3 lg:ml-3 lg:h-auto lg:rounded-[1.75rem] lg:border lg:border-black/[0.04] lg:bg-card
  lg:shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.06)] dark:lg:border-white/[0.06]
  ```

  - Width: `w-[min(16.25rem,88vw)]` expanded, `w-[76px]` collapsed.
  - The width animates with `transition-[width,transform] duration-150 ease-out`.
  - It carries `#app-sidebar` (the warm rail wash).
- **No top dead space.** On desktop the brand is in the header, so the nav starts straight away (`px-3 py-4 space-y-5`). The workspace block (logo tile `size-11 rounded-full bg-white ring-1 ring-sidebar-border` with the `<Wordmark compact/>`, workspace name `text-[0.95rem] font-semibold` and store name `text-xs`) is `lg:hidden`, so it shows only in the phone drawer.
- **Section headings.** Uppercase headings (recipe in §2) sit in a `min-h-9` row. Sections after the first are split by `border-t border-sidebar-border/80 pt-4`.
- **Collapse toggle.** Preferred (EMS restyle, 1.3): the **first row at the top** of the sidebar tile with a hairline `border-b` below it, a full-width nav-style row (`h-10 rounded-full px-3.5 text-md font-medium`, icon 18px, label "Collapse sidebar", icon only in the rail with a right-side tooltip). Never in the header. Older layout: it sits on the **first heading row** (`SidebarToggle`: `size-8 rounded-full text-sidebar-foreground/60`, « or » glyph at 18px, `hidden lg:flex`). When collapsed it heads the rail in its own `pt-3` row.
- **Active item.** The inverted pill (`pillActive`):

  ```
  rounded-full bg-sidebar-primary bg-[linear-gradient(180deg,rgb(255_255_255/0.14),transparent_60%)]
  font-semibold text-sidebar-primary-foreground
  shadow-[0_8px_18px_-6px_rgba(0,0,0,0.45),inset_0_1px_0_rgb(255_255_255/0.12)]
  ```

  - Idle items: `font-medium text-sidebar-foreground hover:bg-sidebar-accent`. Icons are Hugeicons at 18px, stroke 1.8.
  - A group with children shows a chevron that rotates 90°. The group opens with `grid-rows-[0fr]→[1fr]` over 200ms.
  - Children hang off a drawn branch tree. The active branch is traced with `stroke-dashoffset` over 400ms (`motion-reduce:transition-none`).
- **Collapsed rail:**
  - Every item is `mx-auto size-12 justify-center rounded-full px-0`, with the icon at `size-[22px]`.
  - Sections are split by a centred `w-8 border-t`. There are no corner markers.
  - Plain links show the app `Tooltip` (`side="right" sideOffset={10}`), not a native `title`.
  - Groups open a portalled flyout (`rounded-[1.25rem] bg-popover p-2 shadow-[var(--shadow-dropdown)] min-w-[220px]`).
- **Menus stay on screen.** The flyout's top is clamped to `max(12, min(top, innerHeight - 12 - height))`. It gets `max-height: calc(100dvh - 24px)` and scrolls if it is taller.

---

### 4.4 Breadcrumbs: one trail, current page obvious

- **One trail per page.** The shell's breadcrumb row is the only one on tablet and desktop. A page must not print its own "project › list" crumb under it. If the page needs the location on phones (where the shell row is hidden), render it with `md:hidden` (or `md:invisible` when it also holds actions).
- **Complete:** Home icon › every ancestor › current page. Put intermediate levels (project, list, parent) into the trail itself instead of inventing a second one.
- **Look: one white pill track** (`rounded-full border-black/[0.06] bg-card p-0.5 shadow-xs`, `text-sm font-medium`):
  - Home is a round icon button (`size-7 rounded-full`, icon 15px stroke 2, `hover:bg-accent hover:text-primary`), with a tooltip and `aria-label`;
  - ancestors are quiet pill links (`h-7 rounded-full px-2.5 text-foreground/65 hover:bg-muted`);
  - separators are 12px chevrons (stroke 2) at 30% foreground; chevrons read as direction better than slashes or arrows;
  - the **current page is a brand-tinted pill** (`bg-accent text-accent-foreground font-bold`, `aria-current="page"`, not a link).
  Plain grey text crumbs with a bold last word were rejected as dull and hard to scan.
- Truncate long items (`max-w-48 truncate`, current `max-w-72`); never wrap the trail onto two lines.

### 4.5 Detail pages: hierarchy, not a grey sheet

A record page (task, deal, employee, invoice) is the page users stare at longest. It must say *what it is*, *what state it is in* and *what to do next* at a glance.

- **Everything sits on white tiles, never directly on the grey canvas.** Typical stack, `gap-[var(--page-gap)]` between tiles:
  1. **Hero tile** (`rounded-[1.75rem] border-black/[0.04] bg-card shadow-tile px-5 pt-4 pb-5`): title (`text-[1.6rem] font-bold`), a row of **coloured** state pills (status, priority, due), the primary action(s) (timer, approve, send). This is the first thing the eye lands on.
  2. **Details tile** with a visible `Details` heading (`text-[1.05rem] font-bold`), label/value grid, rows `rounded-xl hover:bg-muted/60`.
  3. **Content tile(s)**: description, line items, notes, each with its own heading.
  4. **Tabs tile** for subtasks / files / history: pill tabs, active `bg-accent font-bold text-accent-foreground`.
  5. **Side panel** (activity, comments) as its **own rounded tile** on `lg`, beside the main column with the same gap. Do not glue it flush to the canvas edge with `rounded-none` and negative margins.
- **Colour carries meaning, not decoration** (60-30-10): neutrals ~60-80%, the brand on the primary action and the selected/active things, semantic hues on states. A status chip that is grey (`TO DO` in slate) is fine *only* when the other states are coloured; a page where every chip, label and button is grey is rejected.
- **Three text tiers only:** foreground bold for titles and values, `text-foreground/70` medium for labels, `text-muted-foreground` for timestamps and hints. Do not drop below that.
- **State pills** are `rounded-full h-7 px-3 text-xs font-bold`, tinted by tone; secondary meta chips are white `border border-border bg-card` pills, not `rounded-md bg-muted`.
- **Inner panels** inside a tile (timer, summary strip) are `rounded-2xl bg-muted/60` with a round accent icon chip (`size-10 rounded-full bg-accent text-accent-foreground`), never a second bordered card (no cards three deep).

### 4.6 Workspace pages fill the viewport

Calendars, boards (kanban), schedules, chat, maps and editors are *workspaces*: the content **is** the page. On desktop they stretch to the bottom of the canvas instead of ending halfway with grey below.

- The shell `<main>` is a flex column (`flex flex-1 flex-col lg:min-h-0 lg:overflow-y-auto`). The workspace tile takes `flex-1` with a sane minimum (`min-h-[34rem]`) so short screens scroll rather than squash.
- Inside, the repeating rows share the height: month grids use `grid flex-1 auto-rows-fr grid-cols-7` (six equal week rows); boards use `flex-1 min-h-0` columns that scroll inside themselves.
- Headers, toolbars and legends are `flex-none`.
- Below `lg` (where the page scrolls as a whole) and on phones the workspace keeps its natural height; phones get a list/agenda version instead of a squeezed grid.
- Reading pages (forms, settings, articles) do **not** stretch: they keep their natural height and a readable max width.
- **Apply it globally, not page by page.** Give the shell main a class (`app-main`) and let the page's last tile grow on desktop:

```css
@media (min-width: 1024px) {
  .app-main > :last-child:not([data-natural]):is([class*="shadow-tile"], [class*="rounded-[1.75rem]"]) { flex-grow: 1; }
  .app-main > :last-child:not([data-natural]):is(div, section, form):not([class*="grid"]):not([class*="flex-row"])
    :has(> :last-child[class*="shadow-tile"]) { flex-grow: 1; display: flex; flex-direction: column; }
  /* …and that wrapper's last tile grows too */
}
```

  Detail pages with a side panel: the main column gets `lg:min-h-full` and its last tile `lg:flex-1`, so both columns end at the same line. `audit.js` reports `page-not-filling-viewport` when content stops more than 120px above the canvas bottom.

### 4.7 Auth pages (sign in, sign up, reset, invite)

- **Split layout.** `min-h-dvh bg-card p-2 sm:p-3`, grid `lg:grid-cols-[0.94fr_1.06fr] gap-3`. No grey canvas and no card floating on one.
- **Form side:** one bordered tile (`rounded-[1.75rem] border border-black/[0.08]`, no shadow). Top row: logo + product name on the left, a **Back** pill (`rounded-full border`, back icon) to the public site on the right. The form sits in a `max-w-[24rem]` column, centred vertically. Heading `text-[2.2rem] font-bold`; fields and the submit button are 48px (`h-12 text-base`). Below: Privacy and Terms as quiet links. Nothing else: no feature list, no stats, no testimonial.
- **Brand panel** (`lg` only): a black tile (`rounded-[1.75rem] bg-black text-white`) filled with a **grain gradient** in the brand colours (for an orange brand: `#FFFFFF`, `#FC7819`, `#CC4A06`, `#FFFFFF`, `shape="corners"`, from `@paper-design/shaders-react`), still under reduced motion. One large headline (`text-[3.6rem] xl:text-[4.6rem] font-bold leading-[0.98]`) and at most one link. Put the shader in one shared `Grain` component; the landing page reuses it.
- **Social sign-in that isn't built yet** stays visible but disabled: `aria-disabled="true"`, `cursor-not-allowed bg-muted text-muted-foreground`, and a tooltip "Coming soon: Google sign-in will be integrated". Never a button that silently does nothing.
- Phones show the form tile only.
- Onboarding / setup wizards use the same canvas with the product mark row and a white step tile; step markers are round, done steps show a check **icon** (not a "✓" glyph).

## 5. Mobile and breakpoints

**Breakpoints used:**

| Width | What changes | Source |
|---|---|---|
| < 640 (`max-sm`, `usePhone`) | phone header (search behind an icon, no Theme/Settings buttons), stacked page headers, dialogs become bottom sheets, square canvas | `src/hooks/use-media-query.ts`, `app-header.tsx`, `form-page.tsx`, `src/components/ui/dialog.tsx` |
| < 768 or `pointer: coarse` | legibility floor bumps text to 13/14px, inputs to 16px | `globals.css` around line 1117 |
| ≥ 768 | body 15px | `globals.css` |
| < 1024 (`max-lg`) | sidebar becomes a drawer, mobile dock shown, content gets dock padding | `app-sidebar.tsx` (`DESKTOP_NAV_QUERY`), `mobile-dock.tsx`, `app-shell.tsx` |
| 1024–1279 / 1280–1499 | dashboard `zoom: .84` / `.9` | `globals.css` `.dash-fit` |
| ≥ 2200 | dashboard `zoom: 1.12` | same |
| container ≥ 900 / ≥ 1100 (`@container/dash`) | dashboard 2+1 rows (`@min-[900px]/dash:grid-cols-3` + `col-span-2`); products-by-class `5fr/8fr` split | `analytics-skeleton.tsx`, `shipping-analytics.tsx` |

**Mobile dock** (`src/components/app/mobile-dock.tsx`, shown below lg via `lg:hidden`):

```
fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex h-16 max-w-md
rounded-full border border-black/[0.05] bg-card/95 px-2 backdrop-blur-md
shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)] dark:border-white/[0.08]
```

- Items, in order: Home, the main list, the raised **New** (primary create) button, a second key list, Menu.
- Each item has a 22px icon (stroke 2 when active, 1.7 idle) over an 11px label.
- The New order button is `-mt-7 size-14 rounded-full bg-inverted ring-4 ring-background active:scale-95`.
- **The dock is not rendered while the drawer is open**: `{mobileOpen ? null : <MobileDock/>}` in `app-shell.tsx`.

**Drawer:**
- It **always opens expanded on phones**: `collapsed={collapsed && !topNav && !mobileOpen}`.
- Scrim: `bg-[rgba(15,23,42,0.18)]`.
- Esc closes it, and body scroll is locked while it is open (iOS).
- Navigation is `inert` and `aria-hidden` when off-screen.

**Content padding.** Use `max-lg:pb-[calc(6rem+env(safe-area-inset-bottom,0px))]`, so the last card clears the dock.

**Compact header on phones:**
- The hamburger button (`lg:hidden`) comes first.
- Search collapses to an icon button. Tapping it overlays the full pill (`absolute inset-x-3 top-2.5 z-30`) and hides the actions with `invisible`.
- Theme moves into the account menu, and Settings is `hidden sm:inline-flex`.

**Stacked page headers** (`form-page.tsx`):

```
sticky … flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-3
bg-background/90 backdrop-blur-md
```

- The actions get `max-sm:[&>*]:flex-1`, so each button fills its share.
- Buttons are `h-10 rounded-full px-5`, or `max-sm:px-3` on phones.
- The dashboard greeting row follows the same pattern: `flex-col sm:flex-row`, with date controls `h-10` on phones and `sm:h-9`.

**KPI grid.** `grid grid-cols-2 gap-[var(--page-gap)] lg:grid-cols-4`: 2×2 on phones and tablets, four in a row from lg (`metric-strip.tsx`). The dashboard tightens `--page-gap` to `0.75rem`.

**Dashboard on phones.** The class tabs become a `grid-cols-4` tile grid (`sm:hidden`), and table columns are trimmed with `max-sm:hidden`.

**Inputs.**
- Inputs are 16px on phones and touch screens, so iOS does not zoom on focus (legibility floor).
- Field height is `h-10` (`src/components/ui/input.tsx`).

**Touch targets:**
- `button.size-9` and `a.size-9` grow to `--touch-min` (44px) on `pointer: coarse`.
- Inside table scroll panes, buttons and checkboxes get an invisible `::after` with `inset: max(-0.75rem, calc((100% - 44px)/2))`, and links get `inset: -0.75rem 0`. The layout stays dense.
- Sort headers use `min-h-11 sm:min-h-0`.

**Viewport units and safe areas:**
- The shell is `h-dvh max-h-dvh`. Sheets use `max-h-[92dvh]`. The flyout uses `calc(100dvh - 24px)`.
- The header adds `env(safe-area-inset-top)`.
- The dock, main and bottom sheets add `env(safe-area-inset-bottom)`.

**Dialogs on phones.** They become a bottom sheet: `max-sm:bottom-0 max-sm:rounded-b-none max-sm:p-5 max-sm:max-h-[92dvh] max-sm:slide-in-from-bottom-10` (`dialog.tsx`).

---

## 6. Motion

- **Tokens:**
  - `--motion-fast 150ms`
  - `--motion-base 200ms`
  - `--motion-slow 280ms`
  - `--motion-ease cubic-bezier(.4,0,.2,1)`
  - `--motion-ease-out cubic-bezier(0,0,.2,1)`

  Source: `globals.css` around line 146.
- **Typical durations:**
  - menus, popovers, overlay: 150ms
  - dialogs: 200ms
  - sidebar width: 150ms
  - group open: 200ms with `ease-[var(--motion-ease)]`
  - view transitions: 280ms
- **Never `transition-all`.** Name the properties:
  - buttons and badges: `transition-[color,background-color,border-color,box-shadow,opacity,transform]`
  - KPI links: `motion-safe:transition-[border-color,box-shadow,transform]`
  - the focus ring transitions only `box-shadow, outline-color, color, background-color, border-color`
- **Closing animations hold their last frame.** `[class*="animate-out"] { --tw-animation-fill-mode: forwards; }` stops dialogs, sheets and menus flashing back for a frame before unmounting (`globals.css` around line 1259, commit `2263ffc7`).
- **Entrances:** `fade-in-0 zoom-in-95`, with `slide-in-from-*-2` on the open side for dropdowns. Phones use `slide-in-from-bottom-10` with no zoom.
- **Reduced motion:**
  - A global `prefers-reduced-motion: reduce` block sets animation and transition durations to `0.01ms` and turns off smooth scroll and view transitions.
  - Skeleton shimmer only runs under `no-preference`.
  - Decorative transitions add `motion-reduce:transition-none` or `motion-safe:`.

---

## 7. Dark mode

- **Palette.** Zinc greys: canvas `#131315`, cards `#1b1b1e`, borders `#34343a`. Brand teal stays on primary and ring only, never on the canvas. Cards lose their shadow (`--shadow-card: none`). Tiles keep a `dark:border-white/[0.06]` edge.
- **Inverted flips.** It is near-white in dark mode, so the active nav pill and primary buttons become light pills with dark text.
- **Readable badge and pill text:**
  - Text on solid chart or status fills is `text-white dark:text-neutral-950` (or `dark:text-black`), because dark-mode chart colours are lighter.
  - `--warning-foreground` in dark is `#fde68a` (it was `#3d2c05`, unreadable). Commit `15a2d9fe`.
  - The delivery-ratio pill sits on an inverted card, so its colour flips with it: pastel `#7ee2a8` / `#ffc46b` on the dark card in light mode, `dark:text-emerald-700` / `dark:text-amber-800` on the light card in dark mode. Commit `147886d6`.
- **Warm wash halved:**
  - Canvas and rail: 0.2/0.07 and 0.19/0.065 in light, 0.1/0.04 in dark.
  - Card: 0.09/0.028 in light, 0.06/0.02 in dark (about two thirds).
  - Source: `globals.css` around line 1266.
- **Font smoothing.** Grayscale antialiasing is used in dark mode only. Light mode uses `auto`, because grayscale made dark-on-light text thin.
- **Form controls.** Dark-mode inputs, textareas, select triggers and input groups take `var(--card)` with `var(--border)`.

---

## 8. Known gaps (code vs. the older checklist)

1. **Radii.** `bento-rules.md` lists cards 20px, modals 24px, popovers 16px and inputs 12px. The code ships:
   - cards and dialogs at `rounded-[1.75rem]` (28px), KPI cards at 24px on phones
   - dropdowns and flyouts at `rounded-[1.25rem]` (20px)
   - inputs and menu items at `rounded-xl`, which with `--radius: .75rem` is **16.8px**, not 12px

   Follow the code, or update `bento-rules.md`.
2. **Card recipe duplication.** The tile class string is repeated in `surface.ts`, `analytics-skeleton.tsx`, `metric-strip.tsx` and `app-sidebar.tsx`. Its shadow does not use `--shadow-card`. Prefer the token, or one shared constant.
3. **Stale comments and copy:**
   - `AppHeader`'s `framed` prop doc and `nav-layout-dialog.tsx` ("your account at the bottom") still say the account sits in the sidebar footer. It moved to the header in `2ce4dbee`.
   - `AppSidebar`'s "No visible heading" comment and "borderless on the dark frame" prop doc are also out of date.
4. **Raw colours:**
   - the notification unread dot `bg-[#f26a3d]`
   - the delivery-ratio pastels
   - the light-only `.status-*` utilities in `globals.css`, with no dark variants
5. **One `transition-all`** remains, in `src/components/returns/return-receive.tsx`.
6. **Lucide leftovers in the shell:** `Check` (app-header), `ArrowLeft` (form-page), `ChevronDown` and `LogOut` (account-menu), `Megaphone` (notification-menu), arrow icons (metric-strip).
7. **Warm wash and dock label.**
   - The warm wash is applied to `#app-sidebar` in every state, not only the collapsed rail as the checklist says.
   - The dock's first item is labelled "Home", not "Dashboard".
8. **Breakpoint and toggle mismatches.**
   - Breakpoint detection is split: `usePhone` uses 640, the sidebar has its own 1024 `matchMedia`, and the legibility floor uses 767.
   - The non-framed sidebar's edge toggle sits at `left-[14.5rem]`, while the aside is `15.5rem` wide, even though its comment says it is centred on the border.


## 4.8 Landing pages and public pages

The public site is a **white page with black brand bands**, in the same colours as the sign-in brand panel. It is not the app's grey canvas: scope white tokens to the public pages (`.site { --background: #fff; --muted/--secondary: a faint brand tint; }`, light theme only) so product previews and chips inside them are white too.

- **Header** (shared by every public page): full-width `sticky top-0 bg-card/95 backdrop-blur`, `h-18`, a bottom border that appears once scrolled. Logo left, section links centred, theme toggle, one primary **Log in** button. Links are absolute (`/#pricing`) so the same header works on legal pages. On phones the links move into a dropdown tile.
- **Hero:** no box around it. Big headline on the left (`text-[4.8rem] font-bold tracking-[-0.045em]`, the last phrase in the brand colour, the logo inline), lead and two actions on the right, a "New" pill above. Then a **black band** with the grain and a small notch label, holding the product window: a white tile with a tab row of the product's modules (active tab: brand underline, bold) and the real product view for each.
- **Sections** alternate white and black. White sections: eyebrow in the brand colour, a heading of `text-[3.3rem]` on the left, the lead and a "more" link on the right, then cards (`rounded-[1.5rem] border`, visual on top, title and text below). Black sections: grain in its **dark tone** (no white in the gradient) so white text stays readable; centred heading; icon rings or figures in columns split by `border-white/15`.
- **Role or audience cards** each get an **animated SVG illustration**: an isometric tile in brand tints with one small loop that says what that role does (bars rising, a card sliding to Done, a ring ticking). Draw them in code with theme variables; stop them under reduced motion.
- **Figures** are only facts about the product (modules, roles, trial days). Never invented customers, logos, testimonials or usage numbers.
- **Pricing:** centred heading, a monthly/yearly switch with the real saving, one card per plan (icon chip, price, members pill, "Everything in X, plus:" with only the added items). The featured plan is a black card with the grain.
- **AI prompt box** (when the product has an assistant): suggestion chips, a textarea whose placeholder types example requests, a thin moving brand line around the box (no blur or glow), and an animated replay of the real assistant chat built from the app's own bubbles, steps, approval card and composer.
- **End:** a black grain band with one white card holding the logo, the closing line and two actions; then a **black footer** with link columns and a thin copyright row. No giant wordmark: it gets cut off and reads as a different word.
- **Legal pages** (privacy, terms, refunds) use the same header and footer around a white `max-w-3xl` reading column: brand eyebrow, big bold title, a "Last updated" pill, a rule, then prose with brand list markers. No card around the text.
- Grid containers need `[&>*]:min-w-0` so scrolling tab tracks don't widen the page on phones.
