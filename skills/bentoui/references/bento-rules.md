# Bento theme rules (short form)

The full spec is `bento-prompt-v2.json` in this folder. Read the sections a fix touches. This file is the checklist you keep open while looping.

## Non-negotiable
- **Visual only.** Never change routes, permissions, API calls, data, validation or business logic. Don't add widgets, features or fake data.
- **Satoshi everywhere.** Loaded from Fontshare in the root layout:
  `https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap`. `--font-ui` starts with `"Satoshi"`.
  - No component sets its own `font-family`. That covers inputs, tables, chart SVG text, dialogs, popovers, toasts, the editor and date pickers.
  - Weights: **500 (medium) is the body weight** for UI text: nav, lists, table cells, labels, captions, small text. ClickUp-style; Satoshi at 400 reads too light at 12–14px. 700 for names and tiny chips. 400 only for long paragraphs. Never 300 or lighter.
- **Tokens only.** Use semantic CSS variables or Tailwind token classes (`bg-card`, `text-muted-foreground`, `border-border`, `bg-inverted`). No raw hex in components.

## Look
- **Canvas.** The light canvas is `#F4F4F6` with white tiles. The sidebar, header and main panel are separate tiles: the main area is the `.bento-canvas` panel, 28px radius at sm and 32px at lg.
- **Action colour.** Primary buttons and the active nav item are inverted `#171717` pills. Teal `#0B7A71` is for links, focus rings and chart-1.
  - **Brand-coloured variant.** When the user names a brand colour (e.g. "use orange, must"), it replaces inverted for primary buttons, the active nav item, selected segments, switches and the focus ring. Pick the shade that gives white text 4.5:1 or more (orange: `#cc4a06` primary, `#ea580c` ring, `#f97316` brand/chart-1, `#fff1e6` accent with `#a83c05` text). Keep inverted `#171717` for secondary "dark" buttons. Status colours (success, warning, danger) stay as they are.
- **Radii (as shipped in the reference app):**

  | Element | Radius |
  |---|---|
  | Main canvas panel | 28px (sm) / 32px (lg) |
  | Cards, tiles, sidebar card, dialogs | 28px (`rounded-[1.75rem]`); KPI cards 24px on phones |
  | Dropdowns, popovers, flyouts | 20px (`rounded-[1.25rem]`) |
  | Inputs, menu items | `rounded-xl` (16.8px with `--radius: .75rem`) |
  | Buttons, nav items, chips, search, toolbar buttons | pill |

- **Separation.** Tiles are set apart by the canvas colour and the gap between them (`--page-gap`), not by heavy shadows. Cards use a hairline `border-black/[0.04]` and the card shadow token `0 1px 2px rgba(0,0,0,.04)`.
- **Warm wash (optional).** A very light amber glow rises from the bottom (bottom to top only). Leave it off when the brand colour is already warm (orange, amber, red) or the user asks for no gradient:
  - Where: the dashboard canvas (`.dash-warm`), the sidebar (expanded and collapsed) and dashboard chart cards. Dark mode uses about half to two thirds of the light alpha.
  - Never behind tables or forms.
- **Icons.** Hugeicons only (`@hugeicons/react` and `@hugeicons/core-free-icons`), stroke style, one weight in both the collapsed and expanded sidebar.
  - Replace lucide icons when you touch a screen.
  - Put list and empty-state icons in soft `IconChip` tones.
- **Logos.** Integrations, providers, channels and marketplaces show their real logo image (webp in `public/`), never just the name. Products show their real image.
- **Charts.** Compact, in varied tile shapes.
  - Use the chart-1 to chart-10 palette from tokens.
  - Axis and legend text in Satoshi at 12px or more (13px or more on phones). Gridlines dashed and faint.
- **Toasts.** Top right, below the header (`position="top-right"`, `offset={{ top: 72 }}`), so page actions stay clickable.
- **Charts as built.** The dashboard uses plain-element charts from `bento-charts.tsx` (hatched columns, segment meters, tick gauge, dot-matrix map), not ECharts. Reach for a chart library only when a page needs a real time series.
- **Lists.** One universal `DataTable`. Its toolbar has search, filters and one View menu (export, columns, sort). On phones the rows become stacked cards; columns set `mobile: title | badge | subtitle | hide`.
- **Forms.** Group fields in titled cards: two columns on desktop, one on phones, with a sticky action bar on long forms.
  - Edit dialogs use the same field styles.
  - Date pickers, selects and comboboxes share one popover style.
  - The rich-text editor has a full pill toolbar with icons of 18px or more.

## Responsive (part of "done")
- **Check widths:**

  | Width | Device |
  |---|---|
  | 360 and 390 | Phones |
  | 768 | Tablet |
  | 1024 | Laptop, sidebar appears |
  | 1280 | Desktop |
  | 1440 | Large desktop |

  Then check dark mode at 390 and 1440.
- **Below 1024px.** A bottom dock (Home, main list, raised New (primary create), second key list, Menu; hidden while the drawer is open) plus a drawer replaces the sidebar. Content gets `calc(6rem + safe-area-inset-bottom)` bottom padding.
- **Phones:**
  - Body text 16px or more.
  - Inputs 16px, so iOS does not zoom.
  - Tap targets 44px or more (an invisible hit-area extension is fine).
  - Filters sit in a sheet behind one Filters pill.
  - Dialogs become bottom sheets or full screen.
  - The page header stacks: title first, actions wrap below, and the primary action stays visible.
- **No horizontal page scroll at any width.** Wide tables, charts and kanban boards scroll inside their own card.
- **Layout units.** Use `dvh` and safe-area insets. Long names, emails, SKUs and IDs wrap or truncate with a tooltip; nothing overlaps.

## What the reviewer rejected before (don't repeat)
- **Low-visibility states** (EMS restyle, orange brand):
  - a selected segment shown as a white pill on a light grey track, or a pale outline on white: the user can't tell which option is on. The chosen option is a **solid brand pill** (`bg-primary text-primary-foreground`) on a white track with a hairline border;
  - grey-filled inputs, search pills and selects: they read as disabled. Fields are **white** (`bg-card`) with a visible border (`--border-strong`, about #d4d4d8), everywhere;
  - toggles in a second colour (green "on" next to an orange brand). Switches, checkboxes and radios use `--primary`;
  - sidebar text at 400 weight and 60% opacity: too light. Nav labels 500, 85% foreground; section headings bold uppercase;
  - the signed-in name squeezed to 10rem in the header. Give it about 13rem, truncate with a `title`, and keep the role on its own line.
- **Shell duplication** (EMS restyle):
  - the company / workspace block repeated at the top of the sidebar when the header already shows it, plus a "MENU" row: dead space. Show the workspace switcher only when there is more than one workspace;
  - the header brand swapping to the tenant's name. The header always shows the **product** mark and name (e.g. logo + "EMS / Employee management system");
  - the collapse toggle in the header. It belongs **in the sidebar, at the top** (first row, a hairline below it), labelled "Collapse sidebar" (icon only in the rail). At the bottom it was missed, and floating dev badges covered it;
  - two back controls on one page (a shell back arrow plus the page's own back link). Keep one: the breadcrumb on desktop, the header back button on phones;
  - an orange gradient or glow behind the shell when the brand is orange.
- **Too grey to read** (EMS task detail page): title, properties, description and activity all floating on the grey canvas, every chip grey, two breadcrumb trails, the current crumb as faint as its ancestors. Detail pages use white tiles in a clear order (hero, details, content, tabs, side panel) and colour for state and the primary action (standards-shell §4.4-4.5).
- **Workspace pages that stop halfway** (leave calendar): a month grid ending mid-screen with grey canvas below while the sidebar runs to the bottom. Calendars, boards, chat and editors fill the viewport on desktop (standards-shell §4.6).
- **Date navigation you can't see:** month name as plain text between two ghost arrows, no way to jump to a month. Use the month filter pill with a picker (standards-components §18).
- **Filters drawn as faint text:** filter pills in muted 400-weight text on the canvas. Filters are white bordered pills with `font-medium text-foreground`.
- **A second brand for AI features:** violet buttons, rainbow conic rings and shimmers on the AI assistant inside an orange app. The AI uses the brand colour.
- **A header pressed to the window edges:** logo and account touching the sides (`px-3`). The desktop header has `lg:px-7` so its edges line up with the inner edges of the canvas tiles below.
- **Chat and messaging panes on grey** (Messages welcome and conversation, Ooku): conversation panes are `bg-card`; only the canvas around tiles is grey.
- **Weak section headings** (`text-base font-semibold`): section and tile headings are `text-[1.05rem] font-bold tracking-tight`.
- **Overrides that cancel a recipe height** (`md:min-h-0` on a button): a field and the button beside it ended up at different heights.
- **A static AI mark, or motion on only one copy of it** (the rail icon moved but the chat greeting, avatars and buttons did not): the assistant's mark is animated *everywhere* it appears, from one place: the `Icon` component adds a class for that glyph and global CSS animates its parts (ring breathes, orb orbits and twinkles, inner arc sweeps like thinking, soft brand glow on the mark itself; white glow on brand-filled chips; off under reduced motion). The assistant's empty-state greeting types itself with a blinking brand caret, with the full text in `aria-label`.
- **Marketing page as full-width grey and white bands** (section stripes, `bg-muted/40` blocks, headings floating on the canvas): a landing page is a bento grid too. Keep every section, but build each from tiles: a floating pill header, a hero tile, a heading tile per section (eyebrow, title, lead, then tabs or actions inside it), feature tiles in a mixed-span grid with one brand-coloured accent tile, pricing tiles beside an intro tile, a dark call-to-action tile and a footer tile. Do not cut sections when asked to "revamp"; restyle them.
- **Busy sign-in screens** (a showcase grid of feature tiles beside the form, long footers, a card floating on a grey canvas): sign-in is a split layout, a bordered form tile with the logo and a Back pill, and a black brand panel with the grain gradient and one headline. Unbuilt social sign-in is disabled with a "Coming soon" tooltip. Login fields and the submit button are 48px.
- **Boxes and glows on public pages**: a tile wrapped around the hero, a card around the sign-in form, legal text inside a card, orange radial glows or gradients behind text. The public site is a white page with black grain bands (standards-shell §4.8); nothing else glows.
- **Invented proof on a landing page**: customer logos, testimonials, "trusted by" rows or usage numbers the product cannot back. Use facts about the product instead, or leave the section out.
- **Washed-out disabled states:** a disabled primary button, switch or checkbox shown as the brand at 50% opacity reads as a broken salmon colour, and whole settings groups at `opacity-60` were hard to read. Disabled = **solid neutral**: buttons `bg-muted text-muted-foreground`, switches grey (darker grey when on), checkboxes and radios a grey accent; a disabled group greys its *text* only and keeps controls crisp. Never `disabled:opacity-50`.
- **Page tabs as loose text** on the canvas with a pale selected pill: tabs are one white pill track (`rounded-full border bg-card p-1 shadow-xs`), the open tab a solid brand pill, bold.
- **Mixed filter controls in one row** (a filter pill next to native selects reading "All kinds"): every toolbar filter is the same filter pill (`Label: Value ⌄`, popover list). Two or three exclusive states are a segmented control instead.
- **Grey fields and panels inside white tiles** (comment composer `bg-background`, timer panel `bg-muted`): fields are white with the control edge; inner panels are white with a hairline border. Focus is one brand border plus a soft 12% ring.
- **Faint rail icons:** the collapsed rail with thin grey 1.8-stroke icons that looked disabled and sat off-centre. Rail icons are 22px, stroke 2.1, brand-coloured, centred on the rail axis (nav `rail:items-center rail:px-0`, hidden scrollbar).
- **An old sidebar toggle glyph** («, a bare panel outline). Use a current panel mark: rounded frame, a solid pill for the sidebar, a small chevron pointing where it will go.
- **The AI entry point blending in:** the assistant's nav icon grey like the rest. It is always the brand colour with a quiet "thinking" animation (tilt plus a breathing brand halo, off under reduced motion).
- **Grey kanban columns** on the grey canvas: columns are white tiles (`rounded-[1.5rem] shadow-tile`), headers soft `bg-muted/60` with a stage colour pill on top, cards white with a hairline border, empty columns a dashed drop zone filling the column.
- **Chat and assistant areas on grey:** the conversation pane is white like the history list beside it.
- **Mixed control heights in one toolbar** (a 32px search next to a 42px segmented control): every toolbar control is 36px (`h-9`), 44-48px on touch.
- **Action icons on their own row above a title:** dead space. Title and its icon actions share one row (`flex items-start gap-3`, actions `flex-none`).
- **Hand-rolled leftovers:** `rounded-md` popovers with `shadow-lg`, a dozen spinner variants, `rounded` skeletons, sky/rose/amber callout boxes, emerald/rose money text. Run the consistency sweep (standards-components §19) every loop.
- **Looks "too AI":**
  - gradients everywhere, glowing borders, emoji;
  - oversized cards and hero blocks;
  - cards nested three deep.
- **Messy:**
  - mixed radii, uneven gaps, competing colours;
  - a page that looks like a different template.
- **Layout:**
  - sidebar, header and content blended into one surface;
  - dead space above the sidebar logo.
- **Charts and controls:**
  - **charts left in the old style** while everything around them was restyled: square bars on a plain grid, thin donuts, grey progress bars, white tooltips. Charts are restyled in the same run (standards-components §13 checklist, `assets/bento-charts.tsx`);
  - charts too big, or all the same shape;
  - tiny arrows where clear centred controls are needed.
- **Icons, logos, editor:**
  - bold icons in the collapsed sidebar next to thin icons elsewhere;
  - text in place of a logo;
  - a cramped edit dialog;
  - a toolbar-less editor.

## Where things live (reference app, `frontend/`)
- **Tokens:**
  - `src/app/globals.css`: light tokens in the `body:has(.product)` block, dark in `.dark body:has(.product)`, presets via `data-preset`, the warm wash near the end.
  - Fonts: `src/lib/ui/fonts.ts` and `src/app/layout.tsx`.
- **Shell:** `src/components/app/` (`app-shell.tsx`, `app-sidebar.tsx`, `app-header.tsx`, `mobile-dock.tsx`).
- **Lists:** `src/components/data-table/data-table.tsx`.
- **Primitives:** `src/components/ui/` (dialog, sheet, popover, calendar, date-range-picker, combobox, searchable-select, rich-text, and so on).
- **Charts:** `src/components/dashboard/` and `src/components/evilcharts/`.
- **Next.js note:** this version has breaking changes. Read `node_modules/next/dist/docs` before writing Next-specific code (frontend `AGENTS.md`).
