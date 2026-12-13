# Bento standard: components, data display, forms, charts, logos, states

This file records what the shipped bento redesign does in the reference frontend (Next.js 16, Tailwind v4, shadcn on base-ui). Every recipe was copied from the code and
names its source file. Paths are relative to `frontend/src/` unless they start with `public/`.

Where the code and `bento-rules.md` disagree, the code is described here and the gap is listed under
**Known leftovers** at the end. Do not quietly "fix" one to match the other.

## 0. Tokens and radii these recipes rely on

- `--radius` is `0.75rem`. Tailwind's scale is derived from it in `app/globals.css`:
  `rounded-lg` = 12px, `rounded-xl` ≈ 17px, `rounded-2xl` ≈ 22px, `rounded-3xl` ≈ 26px.
  Bento surfaces mostly use explicit values:

  | Value | Size | Used for |
  |---|---|---|
  | `rounded-[1.25rem]` | 20px | Menus and popovers |
  | `rounded-[1.5rem]` | 24px | View menu, phone card rows |
  | `rounded-[1.75rem]` | 28px | Cards and dialogs |
  | `rounded-full` | pill | Every button, tab and chip |

- **Soft controls.** `bg-control`, `bg-control-hover` and `border-(--control-edge)` come from `app/globals.css` (around line 1230).
  - `--control` is `color-mix(foreground 6%, card)` on `body` and inside any card, popover or dialog.
  - On the bare `.bento-canvas` it is `var(--card)`, which is white.
  - So a grey pill is white on the grey canvas and grey inside white cards. Always use `bg-control`, never `bg-muted`, for a resting control.
- **Inverted.** `bg-inverted text-inverted-foreground` is `#171717` on white in light mode and `#f5f5f6` on `#141414` in dark mode. Use it for the primary action and every "selected" state.
- **Card shell.** Use `surfaceCard` from `lib/ui/surface.ts` (dashboard cards add `dash-card`):
  `rounded-[1.75rem] border border-black/[0.04] bg-card shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.06)] dark:border-white/[0.06]`.
  - The same string is pasted (with `bg-surface`) in `forms/field.tsx`, `dashboard/analytics-skeleton.tsx`, `dashboard/metric-strip.tsx`, `orders/order-detail.tsx` and the profile page.
  - Prefer importing `surfaceCard` over pasting the string again.
- **Shadows.** Use `--shadow-dropdown` (menus, tooltips) and `--shadow-modal` (dialogs, sheets) through `shadow-[var(--shadow-…)]`.
- **Hatch.** `bg-hatch` is a 135° stripe made from `foreground 10%`, 1.5px on and 6px repeat, defined in `app/globals.css`.
- **Page title.** Use `pageTitle` from `lib/ui/surface.ts`: `m-0 truncate text-[1.6rem] leading-8 font-medium tracking-title text-foreground`.

## 1. Buttons and controls

Source: `components/ui/button.tsx`.

**Rules**
- Every button is a pill (`rounded-full`). Text is `font-semibold`, and `text-sm` at the default size.
- **Focus is neutral:** `focus-visible:ring-2 focus-visible:ring-ring/35`. Never use a teal outline on buttons.
- There is one inverted primary per area. Everything else is `outline` (a soft grey pill) or `ghost`.
- Pressed feedback is `active:not-aria-[haspopup]:translate-y-px`.
- `loading` prop: the button is disabled and shows a leading `<Spinner data-icon="inline-start" />`.

**Variants**

| Variant | Classes |
|---|---|
| `default` (inverted primary) | `bg-inverted font-semibold text-inverted-foreground hover:bg-inverted/85` |
| `outline` / `secondary` (identical) | `border-(--control-edge) bg-control font-semibold text-foreground hover:bg-control-hover aria-expanded:bg-control-hover` |
| `ghost` | `font-semibold text-muted-foreground hover:bg-control-hover hover:text-foreground aria-expanded:bg-control-hover` |
| `destructive` | `bg-destructive font-semibold text-background hover:bg-destructive/90 focus-visible:ring-destructive/30` |
| `link` | `rounded-md text-primary underline-offset-4 hover:underline` (rarely used; in-app links are now neutral, see below) |

**Sizes**

| Size | Classes |
|---|---|
| `default` | `h-10 px-[18px] gap-2` |
| `sm` | `h-7 px-3 text-label` (13px), svg 14px |
| `xs` | `h-6 px-2.5 text-xs`, svg 12px |
| `lg` | `h-9 px-2.5` |
| `icon` | `size-9` |
| `icon-sm` | `size-7` |
| `icon-xs` | `size-6` |

Icons inside default sizes are 16px unless a `size-*` class is given. Mark icons with `data-icon="inline-start|inline-end"` so the padding tightens.

**Recipes**
- **Toolbar or header pill** (data table View and Filters): `<Button variant="outline" className="min-h-11 gap-2 font-semibold sm:min-h-9">`. That is 44px on phones and 36px from `sm`.
- **Order detail action bar** (`components/orders/order-detail.tsx`, `BarButton`): `inline-flex h-9 rounded-full px-4 text-[13px] font-medium focus-visible:ring-2 focus-visible:ring-ring/35`.
  - Primary: `bg-inverted text-inverted-foreground hover:opacity-90`.
  - Others: `border border-(--control-edge) bg-control text-foreground hover:bg-control-hover`.
  - The bar is `mt-auto flex flex-wrap gap-2 border-t border-border/60 p-3`, and "Ship order" is the `primary` one.
- **Neutral in-app link** (replaces `text-primary hover:underline` everywhere): `font-medium text-foreground underline-offset-4 hover:underline`. `MoLink` in `data-table.tsx` is the table version.
- **Segmented switch with a sliding thumb** (`dashboard/orders-performance.tsx`, `PeriodSwitch`):
  - Track: `relative inline-flex rounded-full border border-(--control-edge) bg-control p-1 text-xs font-medium`.
  - Options: `relative rounded-full px-3.5 py-1.5`.
  - Thumb: a `motion.span` with `layoutId`, styled `absolute inset-0 rounded-full bg-inverted shadow-[0_4px_10px_-4px_rgba(0,0,0,0.4)]`. It uses spring stiffness 380 and damping 34, with duration 0 under reduced motion.
- **Segmented control without a thumb** (2–4 views: "Assigned to me / Everyone", "This month / Last 30 days", "My tasks / Team"):
  - Track: `inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-border bg-card p-1`.
  - Option: `rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground/75 hover:bg-muted pointer-coarse:min-h-11`.
  - Chosen: `bg-primary text-primary-foreground` keyed off `aria-pressed`, `aria-selected` or `aria-current=page`. Never a white pill on a grey track: it disappears on a grey canvas.
  - Define it once (`segGroup` / `segItem`) and reuse it; don't hand-roll per page.
- **Small round icon button on a card** (`dashboard/dot-map.tsx`, `iconButton`): `flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring`.
- **"View all" chip** (`dashboard/shipping-analytics.tsx`): `rounded-full bg-muted px-3.5 py-1.5 text-xs font-semibold text-foreground`.

## 2. Inputs, selects, searchable dropdown, combobox, stepper, checkbox

**Input** (`components/ui/input.tsx`)
- `h-10 rounded-xl border border-(--control-edge) bg-control px-3.5 text-sm hover:border-border-strong`
- Focus: `focus-visible:bg-card focus-visible:border-foreground/25 focus-visible:ring-[3px] focus-visible:ring-foreground/[0.06]`.
- Invalid: `aria-invalid:border-destructive aria-invalid:bg-destructive/10 aria-invalid:ring-[3px] aria-invalid:ring-destructive/20`.
- The rule is a **white** fill (`--control: var(--card)`) with a visible `--border-strong` edge, and a soft brand ring on focus. A grey fill made fields look disabled and was rejected. Never use a teal ring when the brand is another colour.

**InputGroup** (`components/ui/input-group.tsx`) uses the same neutral focus ring (`ring-foreground/[0.06]`). Its resting shell is still `rounded-lg border-input bg-card`; see leftovers.

**SearchableSelect** (`components/ui/searchable-select.tsx`) is the single-select and multi-select used across the app.
- **Trigger:** an `outline` Button, `w-full justify-between rounded-lg font-normal`, `h-10`. With `size="sm"` it is `h-8 px-2.5 text-xs`, the dense control for toolbars and table cells.
- **Toolbar facet pill** (`fieldLabel="Store"`): one pill with the label inside, reading "Store: All ⌄":
  `w-auto max-w-64 justify-start gap-1.5 rounded-full pr-3 pl-4 font-medium text-foreground`, with the label in `<span className="shrink-0 font-normal text-muted-foreground">{fieldLabel}:</span>`.
  - The old two-box "label | value" control was removed.
  - `MoSelectButton` in `data-table.tsx` wraps this.
- **The search box inside the dropdown is ONE grey pill.** `ComboboxContent` forces it with:
  `*:data-[slot=input-group]:m-1.5 *:data-[slot=input-group]:h-9 *:data-[slot=input-group]:rounded-full *:data-[slot=input-group]:border-(--control-edge) *:data-[slot=input-group]:bg-control *:data-[slot=input-group]:shadow-none`.
  - `InputGroup` drops its focus ring inside `combobox-content` (`in-data-[slot=combobox-content]:…ring-0`).
  - Never put a white input box inside it, and never give it a teal focus ring.
- Props worth knowing: `placeholder` (search text, default "Search…"), `triggerPlaceholder`, `emptyText`, `action` (a pinned footer action), `fieldLabel`, `size`, `onSearch` (server search), `multiple`, and an option `hint` (muted text on the right of a row).

**Combobox popup** (`components/ui/combobox.tsx`)
- Popup: `rounded-[1.25rem] bg-popover shadow-[var(--shadow-dropdown)] ring-1 ring-border/70 duration-150 ease-out`, `sideOffset` 6.
- List: `p-1.5`.
- Item: `min-h-9 rounded-xl py-1.5 pl-3 cursor-pointer data-highlighted:bg-muted data-highlighted:text-foreground`.
- The multi-select tick box is `size-4 rounded-[5px]`, filled `bg-inverted` when selected.
- Chips field: `min-h-10 rounded-xl border-(--control-edge) bg-control px-3`, with the same neutral focus ring as Input.
- Chip: `rounded-full bg-card px-2 text-xs font-medium ring-1 ring-border/70`.

**NumberStepper** (`components/ui/number-stepper.tsx`)
- An `InputGroup` with a number input. Native spinners are hidden with `[appearance:textfield] [&::-webkit-*-spin-button]:appearance-none`.
- Two `InputGroupButton size="icon-xs"` buttons (− and +) sit inline at the end and disable themselves at `min` and `max`.
- API: `value: string`, `onValueChange`, `min`, `max`, `step` (sets `inputMode` decimal or numeric), `aria-label`.

**Checkbox and MoCheck**
- `components/ui/checkbox.tsx`: `size-[18px] rounded-[6px] border-border-strong bg-card`. When checked or indeterminate it is `bg-inverted border-inverted text-inverted-foreground`, never teal. It has an invisible hit extension (`after:-inset-x-3 after:-inset-y-2`), a 12px glyph and a 2.5 stroke.
- `MoCheck` (`data-table.tsx`) is the table and list checkbox. Use it in rows, headers, column pickers and filter lists:
  ```tsx
  <MoCheck checked={on} indeterminate={some} onChange={(v) => …} label="Select row" />
  // wrapper: inline-flex size-11 items-center justify-center sm:size-8  (44px touch, 32px desktop)
  ```
- Native radios and checkboxes take `accent-color: var(--inverted)` globally (`app/globals.css`).

## 3. Date picker and calendar

- **Calendar** (`components/ui/calendar.tsx`, react-day-picker) sets the root to `p-3 [--cell-radius:9999px] [--cell-size:--spacing(9)]` and is transparent inside popovers and cards. So days are 36px round cells.
  - Selected day, range start and range end: `bg-inverted text-inverted-foreground`.
  - Range middle: `bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)]`, square.
  - Today: `font-semibold` with `ring-1 ring-inset ring-foreground/25`.
  - Nav buttons: `size-(--cell-size) rounded-full border border-(--control-edge) bg-control hover:bg-control-hover`.
  - Weekdays: `text-xs font-medium text-muted-foreground`.
- **DateRangePicker** (`components/ui/date-range-picker.tsx`)
  - Trigger: `<Button variant="outline" size="sm" className="h-9 gap-2 rounded-full px-3.5 text-xs font-medium text-foreground">` with a 14px calendar icon and the label.
  - Content: `<PopoverContent className="w-auto overflow-hidden p-0" align="end">` holding one month.
  - Props: `value`, `defaultValue`, `onValueChange`, `align`.

## 4. Dropdown menus and popovers

All floating surfaces share one look: 20px radius, `bg-popover`, `shadow-[var(--shadow-dropdown)]`, `ring-1 ring-border/70`, `duration-150 ease-out`, a fade or zoom of 95, and a 2-unit slide from the anchor side.

- **DropdownMenuContent** (`components/ui/dropdown-menu.tsx`): `min-w-48 rounded-[1.25rem] p-1.5`.
  - Item (`itemClassName`): `min-h-10 gap-2.5 rounded-xl px-3 py-2 text-sm focus:bg-muted focus:text-foreground`, with 16px icons.
  - Destructive item: `data-[variant=destructive]:text-destructive focus:bg-destructive/10`.
  - Separator: `-mx-1.5 my-1.5 h-px bg-border/70`.
  - Radio indicator: `absolute right-2.5 text-primary`.
- **PopoverContent** (`components/ui/popover.tsx`): `w-72 gap-2.5 rounded-[1.25rem] p-3`.
- **Large panels** such as the View menu override to `rounded-[1.5rem] p-3`.
- **Closing animations hold their last frame.** `[class*="animate-out"] { --tw-animation-fill-mode: forwards; }` in `app/globals.css` stops menus, dialogs and sheets flashing back for a frame before they unmount. Keep it.
- **Tooltip** (`components/ui/tooltip.tsx`): an inverted chip, `rounded-xl bg-inverted px-3 py-1.5 text-xs font-medium text-inverted-foreground shadow-[var(--shadow-dropdown)]`, with an inverted arrow.
- **HoverTip** (`components/ui/hover-tip.tsx`) explains an icon, badge or value. It is a Popover that opens on hover (open delay 120ms, close delay 80ms) and works on touch.
  - API: `tip`, `children`, `side`, `wide` (an 80-wide list preview), `label` (the accessible name for icon triggers).
  - Its narrow form is dark: `bg-foreground text-background ring-0`.
  - Column header help uses it with a 16px round "?" (`rounded-full bg-muted text-caption`).

## 5. Dialogs and sheets

**Dialog** (`components/ui/dialog.tsx`)
- Popup: `rounded-[1.75rem] bg-card p-6 shadow-[var(--shadow-modal)] ring-1 ring-border/60 sm:max-w-lg max-h-[calc(100vh-3rem)] overflow-y-auto`, with a fade and zoom-95 over 200ms.
  - That radius is 28px. The bento rules table says 24px for modals; see leftovers.
- Overlay: `bg-black/35`.
- **On phones it is a bottom sheet:**
  `max-sm:top-auto max-sm:bottom-0 max-sm:max-h-[92dvh] max-sm:max-w-full max-sm:translate-y-0 max-sm:rounded-b-none max-sm:p-5 max-sm:pb-[max(1.25rem,env(safe-area-inset-bottom))] max-sm:ring-0`.
  It slides in from the bottom instead of zooming.
- **Close button is neutral:** a ghost `icon-sm` button, `absolute top-4 right-4 rounded-full text-muted-foreground focus-visible:bg-muted focus-visible:ring-0`.
- **Header:** `px-6 pt-6 pr-14 pb-2`, bleeding to the edges with negative margins.
  - Title: `text-[1.3rem] leading-7 font-medium tracking-title`.
  - Description: `text-label leading-[18px] text-muted-foreground`.
- **Footer has no grey band:** `mt-2 flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end`. Buttons stack (primary on top) on phones.
- Dialogs wrap their children in `FormSurface.Provider value={false}`, so a `FormSection` inside a dialog is a plain divided block, not a card.

**Sheet** (`components/ui/sheet.tsx`)
- `bg-popover shadow-[var(--shadow-modal)]` with an ease of `cubic-bezier(0.32,0.72,0,1)` over 250ms.
- `side="right"` is `w-[min(440px,100vw)]`. From `sm` it floats as a tile: `inset-y-2 right-2 h-[calc(100%-1rem)] rounded-[1.75rem] border border-border/60`.
- Overlay: `bg-black/30`. The close button is ghost `icon-sm` at `top-3 right-3`.
- Header and Footer use `p-4`.
- The list filter drawer (`FilterDrawer` in `data-table.tsx`) is a sheet.
  - Each filter section is a `rounded-2xl` block, `bg-muted/40` at rest and `bg-muted/70` when open.
  - It is opened by one outline "Filters" pill with a `Badge` count.

## 6. Confirm dialogs

Source: `components/ui/confirm-dialog.tsx`. Never use `window.confirm` or `window.prompt`.

```ts
if (!(await confirmAction("Delete location A-01? It cannot be undone."))) return;
const reason = await promptAction("Move to reimbursement?", { placeholder: "e.g. Duplicate entry" });
```

- Text up to the first `?` is the title (`text-base font-semibold`). The rest is the description.
- The confirm label is the leading verb (Delete, Remove, Discard, Disconnect, Close, Cancel…), else "Confirm". A "Cancel" verb becomes "Yes, cancel".
- The button is `destructive` automatically when the message names a destructive verb. Override with `{ confirmLabel, destructive }`.
- One `<ConfirmHost />` is mounted in `app/layout.tsx`, next to `<Toaster />`.
- Buttons: `outline` Cancel plus the confirm button, in `mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`.
- Its popup still uses `rounded-[14px]` and a raw `rgba(15,23,42,0.32)` backdrop; see leftovers.

## 7. Toasts

Source: `components/ui/sonner.tsx` with the CSS under `.cn-toast` in `app/globals.css`.

- **Call:** `toast.success()`, `toast.error(getApiError(err).message)` or `toast.info()`. Every save, mutation and export reports through toasts.
- **Shipped position:** `position="top-right"` with `offset={{ top: 72 }}` (below the header).
  - The brief for this skill says top centre. The code does not do that yet; see leftovers.
- **Stack:** `visibleToasts={3}`, `gap={10}`, `closeButton`, `--width: 300px`, `--border-radius: 20px`, and `bg-popover` with a `--border` edge.
- **Look** (`.cn-toast`):
  - Minimum height 64px, padding `12px 44px 12px 14px`, shadow `0 10px 28px -12px rgb(0 0 0/.28)`.
  - Tucked toasts are `var(--muted)`.
  - The 18px icon is coloured by type: `--success`, `--danger`, `--warning`, `--info`.
  - The title is semibold. The close button is 28px, centred vertically on the right.
- Icons are lucide (`CircleCheck`, `Info`, `TriangleAlert`, `CircleX`, `Loader2Icon`) at 18px with stroke 2.

## 8. Tabs

**List tabs** (`components/data-table/tab-row.tsx`, used by `DataTable` `tabs`)
- Tab: `inline-flex h-10 rounded-full px-3.5 text-sm font-semibold sm:h-9 sm:text-label`.
  - Active: `bg-inverted text-inverted-foreground shadow-sm`. Idle: `hover:bg-muted/70`. Muted tabs use `text-muted-foreground`.
- **Counts** are always shown when not null, 0 included: `min-w-[1.25rem] rounded-full px-1.5 text-caption font-semibold leading-5 tabular-nums`.
  - On the active tab: `bg-inverted-foreground/20 text-inverted-foreground`. Elsewhere: `bg-muted text-foreground`. 999 or more shows "999+".
- **Overflow** goes into a "More" dropdown. `useFirstLine` measures how many tabs fit. The More trigger takes the active tab's name when the active tab is inside it.
- A tab is `{ key, label, count?, muted? }` (`MoTab` in `data-table/types.ts`).

**Generic Tabs** (`components/ui/tabs.tsx`)
- List: `h-11 rounded-full bg-muted p-1`, with the scrollbar hidden.
- Trigger: `rounded-full px-3.5 text-sm font-medium text-foreground/60`, active `bg-inverted text-inverted-foreground`.
- **Wheel scrolling:** `TabsList` attaches `useWheelScrollX()` (`hooks/use-wheel-scroll-x.ts`). A vertical mouse wheel scrolls an overflowing tab strip sideways and hands back to the page at either end. Use this hook on any horizontal strip of pills.

**Inline pill tab groups** inside cards (integrations catalogue, chart series toggles):
- Track: `flex gap-1 rounded-full bg-muted p-1`.
- Pills: `h-8 rounded-full px-3.5 text-[13px] font-medium`, active `bg-inverted text-inverted-foreground shadow-sm`, idle `text-muted-foreground hover:text-foreground`.
- See `components/integrations/integrations-catalogue.tsx` and `OrdersPerformanceChart` in `dashboard/shipping-analytics.tsx`.

## 9. Data tables

Source: `components/data-table/data-table.tsx`, with `types.ts` and `use-data-table.ts` alongside. Every list page uses the one `DataTable`. Do not build ad-hoc tables for lists.

**Anatomy, top to bottom**
1. **Card:** `tableCardShell`, which is `surfaceCard` plus a flex column.
   - On phones the card dissolves: `max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:shadow-none`.
   - The rows then become cards on the grey page.
2. **Toolbar row:** `px-1 pt-1 pb-2 sm:px-5 sm:pt-4`, in this order:
   - the title (`pageTitle`, `h1` by default, `titleAs` for nested tables);
   - `headerControls` (facet pills; those that don't fit on one 48px line move into the Filters sheet);
   - Filters (outline pill with a count badge);
   - **View** (outline pill with a sliders icon);
   - `headerActions`;
   - the create button (`+ {createLabel}`, inverted).
   - On phones the create button becomes a `h-10 rounded-full px-4` "New" next to the title.
   - Page lists search through the **app header search** (`useSyncHeaderListSearch`). Only `state.local` tables (forms, dialogs) render their own `h-9 pl-8` search input.
3. **Selection bar:** replaces the toolbar while rows are ticked. It shows "N selected on this page". Grouped bulk actions become dropdowns, and more than three plain actions spill into "More actions ▾". It ends with a ghost Clear.
4. **Tab row:** `px-0 pt-1 pb-3 sm:px-4`, with `tabsExtra` after the tabs and `tabsEnd` pushed right.
5. **Active filter chips** (`active-filter-chips.tsx`).
6. **Inset scroller:** `relative mx-0 sm:mx-3`, so the table sits inset from the card edge.
   - Inner `.mo-table-scroll @container/table overflow-auto`.
   - A right-edge fade (`w-8 bg-gradient-to-l from-card`) shows below `lg`.
7. **Header:** sticky `top-0`, `bg-muted`, uppercase.
   - Base `TableHead` (`components/ui/table.tsx`): `h-10 bg-muted px-3.5 text-[11px] font-semibold tracking-[0.05em] uppercase text-muted-foreground first:rounded-l-xl last:rounded-r-xl`, which makes the header a rounded grey bar.
   - DataTable adds `shadow-[inset_0_-1px_0_0_var(--border)]` and sort buttons with `ChevronUp`, `ChevronDown` or `ChevronsUpDown` at 40% when inactive.
   - Optional `help` adds a HoverTip "?".
8. **Rows:** `h-12 sm:h-11` with a `border-b border-border/45` divider, `hover:bg-muted/50`, and selected rows `color-mix(primary 7%, card)`.
   - Cells clip to `max-w-[18rem] truncate` and show the full text as a `title` only when cut. Set `fixed: true` for cells holding controls.
   - Sticky columns: the checkbox column `w-11` at `left-0`. The first column or `sticky:"start"` sits at `left-11`. `actions` or `sticky:"end"` sits at `right-0` with `shadow-[-10px_0_12px_-10px_rgb(0_0_0/0.12)]`.
9. **Refresh bar:** while reloading with rows already shown, a 2px sticky bar animates `mo-progress`. The skeleton is reserved for first load or a changed view.
10. **Pagination footer:** `border-t border-border/45 px-4 py-3.5 sm:px-5`. On phones it is its own `rounded-[1.5rem]` tile.

**View menu** (`TableViewMenu`)
- Popover: `w-[min(calc(100vw-1.5rem),30rem)] rounded-[1.5rem] p-3`.
- Header: "View options" (`text-[15px] font-medium`) with a **Download Excel** pill:
  `h-9 rounded-full border border-(--control-edge) bg-control px-3.5 text-[13px] font-medium`.
- **Columns** section, `rounded-[1.25rem] bg-muted/55 p-2.5`:
  - "N of M shown" at the top right.
  - A **two-column** grid (`grid-cols-1 sm:grid-cols-2 max-h-[15.5rem] overflow-y-auto gap-1`) of `MoCheck` rows.
    - Row: `min-h-10 rounded-xl px-2.5`.
    - On: `bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]`. Off: `text-muted-foreground hover:bg-card/70`.
  - Footer buttons: **Reset** (`h-9 flex-1 rounded-full border bg-card`) and **Save columns** (`h-9 flex-1 rounded-full bg-inverted`).
- **Sort by** section, same tile:
  - Sort **pills** with `role="radio"`: `h-9 rounded-full px-3.5 text-[13px] font-medium`, on `bg-inverted`, off `bg-card`.
  - Below them, a **direction switch**: `grid grid-cols-2 gap-1 rounded-full bg-card p-1`.
    - Each half: `h-8 rounded-full` with an `ArrowUp` or `ArrowDown` icon and the `sortDirLabels` text (default "Oldest First" / "Newest First").

**Phone card mode** (`PhoneRows`, below 640px through `usePhone()`)
- Each row is `rounded-[1.5rem] bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_-14px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.04]`. Selected rows get `ring-2 ring-foreground/70`.
- The cards sit in a `space-y-2.5` list.
- **Title:** `text-base font-semibold tracking-[-0.01em]`. **Subtitle:** `text-[13px] text-muted-foreground`. **Badge:** on its own line below. The MoCheck sits top right.
- **Facts:** up to 4 remaining columns as `grid grid-cols-2 gap-2` tiles, `rounded-2xl bg-muted/60 px-3 py-2.5`, with the header in `text-[11px]` above the value in `text-[13px] font-medium`.
- **Actions:** the action columns, right-aligned, with buttons forced to `h-9 px-4`.
- **Loading:** five `h-36 animate-pulse rounded-[1.5rem] bg-card/70` placeholders.
- **Column roles** (`MoColumn.mobile`):
  - `"title"` is the card heading. Without it, the first non-action column is used.
  - `"subtitle"` is the muted line. Without it, the next column is used.
  - `"badge"` is the status line.
  - `"hide"` leaves the column off the card.
  - Columns keyed `action` or `actions`, or marked `sticky:"end"`, are always actions.

**Declaring columns.** This example is from `app/(app)/t/[tenantId]/orders/manager/page.tsx`, trimmed:
```tsx
const columns = useMemo<MoColumn<Row>[]>(() => [
  { key: "date", header: "Date", sortKey: "created_at", headerByTab: { draft: "Draft Date" }, cell: (r) => twoLine(r.created_at) },
  {
    key: "order_number", mobile: "title", header: "Order Number", headerByTab: { draft: "Draft Number" },
    cell: (r) => <span className="whitespace-nowrap"><MoLink href={tenantHref(tenantId, `/orders/manager/${r.id}`)}>#{r.order_number}</MoLink><OrderFlags row={r} /></span>,
  },
  { key: "pending_since", header: "Pending Since", tabs: PENDING_TABS, cell: (r) => since(r.pending_since ?? r.placed_at) },
  {
    key: "customer", mobile: "subtitle", header: "Customer", className: "min-w-[150px]",
    value: (r) => r.customer?.name ?? "",            // plain value for Download Excel
    cell: (r) => <span title={r.customer?.name} className="block max-w-[180px] truncate">{r.customer?.name ?? "—"}</span>,
  },
  {
    key: "order_status", mobile: "badge", header: "Order Status",
    cell: (r) => (
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <MoBadge tone={statusOf(r).tone}>{statusOf(r).label}</MoBadge>
        <span className="inline-flex items-center gap-0.5 rounded-full bg-muted/60 p-0.5">
          <HoverTip tip="Qty for this product has been allocated."><IconChip tone="success"><CircleCheck /></IconChip></HoverTip>
          {/* … packing and shipping chips … */}
        </span>
      </span>
    ),
  },
  { key: "tags", header: "Tags", mobile: "hide", cell: (r) => r.tags?.map((t) => t.name).join(", ") ?? "" },
  { key: "payment_type", header: "Payment Type", hideOnTabs: ["cancelled"], cell: (r) => r.payment_method || "—" },
], [/* deps */]);
```

Other `MoColumn` fields:
- `defaultVisible`, `fixed` (left out of the column picker and never clipped), `sticky`, `tabs` and `hideOnTabs`, `headerByTab`, `help`.

Only two pages set `mobile` so far: a main list page and the integrations list. The integrations list uses `mobile: "badge"` on the provider logo column (`<BrandLogo code={r.provider} className="h-11 w-[120px]" />`). Every other list relies on the defaults.

**DataTable props worth knowing**
- Required: `title`, `state`, `columns`, `rows`, `getRowId`, `noun`.
- Server paging: `total`. Leave it out for local lists.
- Status: `loading`, `error`.
- Header: `tabs`, `tabsExtra`, `tabsEnd`, `headerControls`, `createLabel` with `onCreate`.
- Filters and sort: `filterSections`, `sortOptions`, `sortDirLabels`.
- Export: `exportAll` and `exportKey` (checked against permissions).
- Selection: `bulkActions`.
- Empty state: `emptyTitle`, `emptyHint`.
- Rows: `rowClassName`, and `body` (custom rows).

**Status pills and icon chips** (bottom of `data-table.tsx`)
- `MoBadge tone` takes `danger | success | warning | info | brand | dark | muted`.
  - Classes: `min-w-[3.5rem] rounded-full px-2.5 text-xs font-semibold leading-6`, with a leading `size-1.5` current-colour dot.
  - Fills: `bg-danger/10 text-danger-foreground`, `bg-success/12`, `bg-warning/14`, `bg-info/10`, `bg-muted`.
- `IconChip tone` takes `danger | success | warning | info | brand | muted`.
  - Classes: `size-7 rounded-full bg-muted text-foreground/75 [&_svg]:size-3.5`.
  - The tone appears **only as a `size-2` corner dot** (`ring-2 ring-card`), coloured chart-3, chart-5, chart-6, chart-2 or chart-1. `muted` has no dot.
  - Group several chips in one track: `inline-flex gap-0.5 rounded-full bg-muted/60 p-0.5`.

## 10. Row actions

Source: `components/data-table/row-actions.tsx`.

```tsx
<RowActions label={`More actions for ${r.order_number}`} actions={[
  { label: "Edit", href: tenantHref(tenantId, `/…/${r.id}/edit`) },
  canShip && { label: "Ship", onSelect: () => ship(r) },
  { label: "Delete", danger: true, onSelect: () => remove(r) },
]} />
```

- One or two actions show inline. With more, the first `inline` actions (default 1) stay inline and the rest go into a "⋯" menu.
  - Inline buttons: `size="sm"` with `h-7 px-3 text-xs font-semibold shadow-none`.
  - **The first action is the inverted pill.** The others are `outline`. Danger inline actions add `text-danger`.
- The "⋯" trigger is an outline `icon-sm` button with class `size-7`.
- Danger items come last in the menu, after a separator, with `variant="destructive"`.
- Pass `false` or `null` for actions a row cannot take, so each row keeps the same shape.
- The menu `icon` type is still `LucideIcon`.

## 11. Forms

Source: `components/forms/field.tsx`, `form-page.tsx`, `line-table.tsx`.

**FormPage** is the page shell for create and edit pages.
- **Sticky header**, `sticky top-[calc(-1*var(--page-pad-top,var(--page-pad)))] z-10 bg-background/75 backdrop-blur-md`, holds:
  - a round back link (`size-9 rounded-full border border-(--control-edge) bg-card`);
  - the `pageTitle` `h1`;
  - `badges`;
  - an optional description.
- **Actions live in the header** (`footer` prop) and stay visible while scrolling. Buttons are forced to `h-10 rounded-full px-5`. On phones they stretch full width under the title.
- The body sets `FormSurface.Provider value`, so its `FormSection`s become cards.

**FormSection** (on a FormPage) is a bento card with a title column:
```
min-w-0 rounded-[1.75rem] border border-black/[0.04] bg-surface p-5 sm:p-7 shadow-[…card…] mt-4 first:mt-0
title ? xl:grid xl:grid-cols-[15rem_minmax(0,1fr)] xl:gap-x-10
```
- Title: `text-[15px] font-medium tracking-[-0.01em]`. Description: `text-[13px] leading-relaxed text-muted-foreground`. `headerEnd` sits under them from `xl`.
- Fields stack with `gap-[var(--field-gap)]`, which is 1rem.
- Inside dialogs and sheets the same component is a plain block, `border-b border-border/70 py-6`.

**FormCard** is a titled card for two-column resource pages. It uses the same card shell with `p-5 sm:p-6` and stacked labels.

**Field API**
```tsx
<Field id="sku" label="SKU" required hint="Shown on labels" error={errors.sku}>
  <Input id="sku" aria-invalid={!!errors.sku} … />
</Field>
```
- Inline layout: `sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-x-6`, label `sm:pt-2 text-sm font-normal`, required `*` in `text-destructive`.
- Hint: `text-xs text-muted-foreground`. Error: `text-xs text-destructive role="alert"`.
- `FieldStack` switches the children to stacked labels; dialogs and narrow panels use it.
- Also available:
  - `FieldGroup` (one label, several controls);
  - `FieldCheck`;
  - `ChoiceGroup` (up to 4 radios);
  - `FieldAction` (aligns a button with the control column);
  - `FormErrorSummary` (`rounded-2xl border-destructive/30 bg-destructive/5`);
  - `FormChoiceList` with `FormChoiceRow`.

**Identity card** (top of the settings profile page, `app/(app)/t/[tenantId]/settings/profile/page.tsx`)
- A card with `flex flex-wrap items-center gap-5 p-5 sm:p-7`.
- Logo tile: `size-20 rounded-[1.4rem] bg-muted ring-1 ring-black/[0.04] dark:bg-white`, with `<img src="/brand/emblem.webp" className="size-14 object-contain">`.
- "Workspace" caption, then the name in `text-[1.6rem] font-medium tracking-[-0.03em]`.
- Chips (`rounded-full bg-muted px-3 py-1.5 text-xs font-medium`) for timezone, currency, locale and weight unit.
- Under it, titled `FormSection`s. List rows inside a section are `rounded-2xl bg-muted/60 px-4 py-3` with a `size-9 rounded-xl bg-card` icon tile. Status chips such as "This device" are `bg-inverted`.

**Line tables** (`line-table.tsx`) are editable order and Books lines.
- `lineTh`: the same uppercase 11px muted header, `rounded-l-xl` and `rounded-r-xl` at the ends, with `border-r border-border/60` between columns.
- `lineTd`: `border-r border-border/60 p-1`.
- `lineCellInput` and `lineCellSelect` are borderless `h-9` controls inside cells. On focus they become `rounded-md bg-card border-foreground/25 ring-[3px] ring-foreground/[0.06]`.

**Product media area** (`components/inventory/product-media-panel.tsx`, used by `product-form.tsx` on both create and edit)
- **Empty state:** a dashed drop zone, `rounded-2xl border border-dashed border-border px-4 py-8 text-center`. While dragging it is `border-foreground/30 bg-muted/60`.
  - It holds an outline **Upload** button (`ImageUp`), a ghost **Add from URL** button (`Link2`, opens a dialog with URL and alt-text Fields), and the line "Drop images here · PNG, JPG, WebP or GIF up to 10 MB".
- **Grid:** `grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-6`.
  - Tiles: `aspect-square rounded-2xl border border-border/70 bg-muted`. The first image spans `col-span-2 row-span-2` and wears a "Main" badge (`bg-background/85 backdrop-blur-sm`).
  - The remove button appears on hover and is always visible on touch (`[@media(pointer:coarse)]:opacity-100`).
  - Uploading tiles show a muted `Spinner`.
  - The last tile is a dashed "Add images" button.
- **On create**, `PendingMediaPicker` collects files and a URL. Files upload right after the product is created. Failures report with one `toast.error` and do not undo the product.

## 12. Rich-text editor toolbar

Source: `components/ui/rich-text.tsx` (TipTap).

- Shell: `overflow-hidden rounded-2xl border border-border bg-card focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/15`.
- Toolbar strip: `flex items-center gap-1.5 border-b border-border/70 bg-muted/60 p-2`. It wraps from `sm` and scrolls sideways with a hidden scrollbar on phones.
- **Groups** are white pills, `rounded-full border border-(--control-edge) bg-card p-0.5 gap-0.5`, in this order: History, Text style, Formatting, Lists, Blocks, Insert, Clear.
- **Tool buttons:** `size-9 rounded-full [&_svg]:size-[18px]`.
  - Active: `bg-inverted text-inverted-foreground`. Idle: `text-foreground/75 hover:bg-muted`.
  - `onMouseDown` calls `preventDefault` so the editor keeps its selection.
- A character count sits under the editor: `border-t border-border/50 px-4 py-1.5 text-xs tabular-nums`.
- Content styles: `rounded-xl` images and iframes, `rounded-r-xl` blockquotes on `bg-muted/60`, and `pre` blocks in `bg-inverted`.

## 13. Charts

**Charts are part of every restyle, not optional.** A page whose tiles are bento but whose charts keep the old look
(thin lines on a plain grid, square bars, thin donuts, grey progress bars, light tooltips) is **not done**. Before the
loop, find every chart component (`rg -l "recharts|echarts|chart.js|<svg|Donut|Gauge|Sparkline|TrendChart" src`) and
restyle each to the recipes below, starting with the shared ones.

**Drop-in implementation.** `assets/bento-charts.tsx` is a dependency-free React + SVG set that matches these recipes
(TrendChart bars/line, Donut, DonutBreakdown, RankList, SegmentBar, SegmentMeter, Gauge, Legend). Copy it in, or keep the
project's chart API and restyle the internals to the same look: change visuals only, keep props and data.

**Bento chart checklist** (each item was missing in a restyle and had to be fixed after):
- **Columns are pills on a hatched track.** Each period gets a full-height `rounded-full` hatched track; the bar inside is a pill (`rx = min(w/2, h/2)`, so a tiny value is a short pill, never a stretched oval). Columns are at most ~30px wide with air between them.
- **One series: dark columns, one brand highlight.** Columns are `foreground` at ~86%; the focused column (the peak by default, the hovered one on hover) is `--primary` with a soft drop-shadow glow, and a small inverted value pill sits above it. Several series: grouped pills in series colours, others dim to 40% on hover.
- **Average line.** One series → a dashed `foreground/40` line with an inverted `Avg …` pill in the left axis gutter; hide the tick label it would cover.
- **Lines follow the same grammar as bars.** Every period gets the same hatched pill track as a column; the focused one (latest by default, hovered on hover) is tinted `color-mix(primary 12%)`. Over it: a smooth line (Catmull-Rom clamped to the plot), 2.75px for series 1, a faint top-down area fill (20% → 0), and a haloed dot (r 10 at 16% + r 4.5 with a card-coloured stroke) on the focused point. One series shows an inverted value pill above it. No dot on every point, no plain-grid line charts.
- **Grid and axes.** Hairline dashed grid (`foreground` 12%, dash `2 5`), solid baseline, axis and legend text 12px+ in Satoshi medium; the focused x label turns bold foreground.
- **Tooltips are inverted cards**: `rounded-xl bg-inverted text-inverted-foreground px-3 py-2 text-xs shadow-dropdown`, bold title, rows of dot · label · bold tabular value.
- **Donuts are thick** (hole ≈ 0.66) with **rounded segment ends and real gaps** (shorten each dash by the stroke so round caps don't eat the gap; slices too small for caps stay square), on a hatched track, with a bold centre figure. Legends use round dots and a `rounded-full bg-muted` % chip.
- **Rank lists**: round rank marks (`size-7 rounded-full`, the leader `bg-primary` with a glow, others `bg-muted`), pill bars on `h-2 bg-hatch` tracks, leader in brand, others dark. No gradient bars.
- **Status breakdowns**: a strip of separate rounded pieces (`h-2.5 gap-1`, `flex-grow` by value, min width so small parts stay visible), then rows of dot · label · count · % · 12-pill `SegmentMeter` with hatched empties.
- **Single-% headlines**: a big bold figure over a tick gauge (thin `max-w-[5px] rounded-full` ticks filled amber → brand), not a thin half ring.
- **Every kind, one look.** Small marks follow the same rules: completion rings are thick (≈11% of size) with a round cap on a faint track; progress bars are `h-2` pill fills on `bg-hatch` (never a thin grey bar); sparklines are a 2.5px line over a faint area with one haloed end dot (an HTML dot, so it stays round when the SVG stretches); small donuts reuse the big Donut. If a project has two chart files (e.g. a finance set), point one at the other instead of keeping two looks.
- **Responsive, checked at 390, 768 and 1440.** Draw in measured pixels (ResizeObserver), never a stretched viewBox for text. X labels thin out from the latest point and a label is hidden when it would touch the focused one. Tooltips flip left past 60% of the width, are positioned with `transform: translateX(calc(-100% - 14px))` (not `calc(… - 100%)` in `left`, which uses the chart's width and throws the card off screen) and get a `maxWidth` so they stay inside. The Avg pill widens the axis gutter. Multi-series charts show no tooltip until hover. Donut + legend wraps under itself on phones; status rows keep the meter flexible.
- **Empty state** sits in a pill over the plot ("No check-ins in the last 14 days"), the grid stays.
- **Motion**: bars grow from the axis, lines draw left to right, donuts turn in, bars in lists scale from the left; all off under `prefers-reduced-motion`.
- Verify with sample data: a dashboard with all zeros shows none of this. Render a throwaway page with sample numbers, screenshot it, then delete it.


The dashboard charts in `components/dashboard/bento-charts.tsx` and `shipping-analytics.tsx` are now **plain elements, not a chart library**. They match the cards around them and load instantly.
- ECharts ("evilcharts", `components/evilcharts/`) is still in the repo. Only its `ChartConfig` type is imported by the dashboard.
- Recharts survives in `components/ui/chart.tsx` and `components/inventory/product-activity.tsx`.

**Chart card.** `Panel` in `shipping-analytics.tsx` is `card` (from `analytics-skeleton.tsx`, which includes `dash-card`) with `p-5`.
- Header: `mb-3.5 flex min-h-9 justify-between`, title `text-[1.3rem] leading-tight font-medium tracking-[-0.03em]`, an action on the right.
- `flush` gives an edge-to-edge body for tables.
- **Warm wash:**
  - `.dash-card` gets `background-image: var(--warm-card)`, an amber linear glow rising from the bottom edge (`rgba(255,184,88,.09)`, about half that in dark mode). Inverted cards are excluded.
  - The canvas gets `--warm-wash` through `.bento-canvas:has(.dash-warm)`.
  - Never put it behind tables or forms.
- **Layout:** `row21` = `grid grid-cols-1 items-stretch gap-[var(--page-gap)] @min-[900px]/dash:grid-cols-3`, with `wideSpan` = `col-span-2`.
  - `.dash-fit` zooms to 0.84 at 1024–1279px, 0.9 at 1280–1499px and 1.12 at 2200px and up.

**Palette.** Use only `var(--chart-1..10)`.
- Default theme: chart-1 `#0b7a71` (teal), chart-2 `#4087f5`, chart-3 `#b91c1c`, chart-4 `#ff6238` (orange highlight), chart-5 `#16a34a`, chart-6 `#e4ae35`, chart-7 `#71717a`, chart-8 `#7040e8`, chart-9 `#a1a1aa`, chart-10 `#10b58e`.
- `ACCENTS` gives one colour per list item, in the order chart-2, chart-4, chart-8, chart-10, chart-6, chart-1.
- `tint(i, color?)` gives a soft tile: `{ background: color-mix(color 14%, transparent), color }`.

**Chart types**

1. **Hatched column chart** (`ColumnChart`): totals against an outcome per period, as in Orders performance.
   - Each column is a `rounded-full bg-hatch` full-height track.
   - Inside it sits the total (`bg-foreground/[0.1]`), and inside that the outcome part, filled with `partColor`.
   - **The focused column**, which is the peak or the hovered one, turns orange: total `color-mix(chart-4 22%)`, part `var(--chart-4)`. Its **glow** is `shadow-[0_6px_16px_-4px_color-mix(in_srgb,var(--chart-4)_70%,transparent)]`.
   - A dashed average line (`border-t border-dashed border-foreground/35`) runs across, with its label in a **left gutter** (`pl-14`): an inverted pill `w-12 rounded-full text-[11px] font-semibold`, so it never sits on a column.
   - The tooltip is an inverted `rounded-xl px-2.5 py-1.5 text-[11px]` card above the focused column.
   - X labels are `text-[11px]`, centred under each column, with every `labelEvery`-th one shown. The focused date is always shown in `font-semibold text-foreground`.
   - Minimum height is 180px. Gaps are `gap-2 sm:gap-3`, or `gap-[3px] sm:gap-1.5` with more than 16 columns.
   - The legend underneath uses `size-2.5` dots in `text-xs text-muted-foreground`.
   - Series toggles are inverted or muted pills. Headline figures are `text-[1.6rem] font-medium tracking-[-0.035em]` with a `tint()` % chip.
2. **Segment meter** (`SegmentMeter`): a share as a row of 10–14 pills, `h-2.5 rounded-full`. Unfilled pills are `bg-hatch bg-foreground/[0.05]`.
   - The status breakdown card uses it: a big total, a stacked strip of `rounded-full` pieces (`h-2.5 gap-1`), then one row per status with a dot, label, count, % and a 14-segment meter.
3. **Tick gauge** (`TickGauge`): a ratio against a target, **on an inverted card**.
   - 40 ticks, `max-w-[5px] rounded-full h-[72%]`.
   - Filled ticks shade from chart-6 to chart-4. Unfilled ticks are `bg-inverted-foreground/15`.
   - The target tick is full height, with a label pill above it.
   - The Delivery ratio card is `bg-inverted text-inverted-foreground` with a `2.75rem` figure and two `rounded-[1.1rem] bg-inverted-foreground/[0.07]` stat tiles.
4. **Dot-matrix map** (`dashboard/dot-map.tsx`): geography, on a zero-dependency SVG.
   - Land is a hex grid of dots (`STEP` 15, radius 5.2, `fill foreground` at 0.1 opacity).
   - Each city is a dot sized by its value.
   - **The top three cities glow:** a halo circle at `r*2.1` filled with the accent at 0.14 opacity, then a solid dot with a `var(--card)` stroke. The active city grows 1.15× and the others dim to 0.35. The current code has no pulse animation.
   - Zoom controls sit in a `rounded-full bg-card p-1` stack at the bottom right.
   - A toggle shows the busiest cities as hatched bars instead.
   - Three `rounded-2xl bg-muted/60` city tiles sit under the map.
5. **Product rank list** (`ProductBars`): a thumbnail plus the name over a `h-1.5` hatched share bar.
   - `RankMark` is a numbered `size-5` circle in the accent colour, pinned to the thumbnail corner.
   - The trophy and medal icons used before `bbf7ee36` were replaced by these rank marks.
6. **Class columns** (`ClassColumns`): pill columns on a `rounded-[1.25rem] bg-muted/50 p-4` tile that double as tabs (`role="tab"`).
   - Count chips float above each fill. The active column turns `var(--inverted)` and its chip turns chart-4.
   - Phones get a 4 × 2 grid of tiles instead.
7. **Client delivery-ratio column:** `ClientsTable` shows the ratio as a `tint()` pill (chart-5 on target, chart-4 below) and revenue as a hatched `h-2` bar.
   - Commit `bbf7ee36` had client tiles with SVG ratio rings. They were later replaced by this table, so do not reintroduce the rings.

**Superseded ECharts styles.** These were in the first redesign pass and are no longer used on the dashboard, but they remain valid if a page needs a real ECharts chart:
- Composed chart: `<EChartsComposedChart.Bar variant="hatched" radius={10} />` plus `<…Line strokeVariant="solid" glow lineProps={{ areaStyle: { opacity: 0.08 } }}>` with `<…ActiveDot variant="border" />`. The glow is drawn as layered silent line copies with `shadowBlur`.
- Thick donut: `innerRadius="66%" outerRadius="96%" cornerRadius={10} paddingAngle={3}`.
- Radial gauge: `barSize={22} cornerRadius={11}`.
- ECharts axis text defaults to `fontSize: 10`; set 12 or more.

**Tooltips.** `FigureTooltip`: `min-w-32 rounded-2xl border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl`, with a label, then rows of a colour swatch, label and `tabular-nums` value.

**Skeletons** (`dashboard/analytics-skeleton.tsx`)
- They mirror the real grid (`row21` and `wideSpan`) with `ChartPanelSkeleton` (h-[260px]), `ListPanelSkeleton` and `TablePanelSkeleton`, all in the same `card`.
- Each row staggers through `--skeleton-delay` (90ms steps).
- The file imports no chart code, so it paints on the first frame.

## 14. KPI and metric cards and strips

Source: `components/dashboard/metric-strip.tsx`.

- **KpiCardGrid** shows dashboard headline figures in `grid grid-cols-2 gap-[var(--page-gap)] lg:grid-cols-4`.
  - Card: the card shell with `p-4 sm:p-5 max-sm:rounded-[1.5rem]`. Link cards add `hover:border-foreground/15 hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]`.
  - Header: a **round icon badge** `size-8 sm:size-9 rounded-full bg-muted text-foreground` holding an 18px icon, then the label `text-[13px] sm:text-[0.95rem] font-medium`.
  - Value: `mt-3 text-[1.15rem] min-[400px]:text-[1.3rem] sm:text-[1.85rem] font-medium tracking-[-0.04em] tabular-nums`. `tone` turns it `text-danger` or `text-warning`.
  - Delta pill: `rounded-full px-2 py-0.5 font-medium` with an arrow. Better is `bg-chart-10 text-white`, worse is `bg-chart-4 text-white`, neutral is `bg-inverted`. "vs prior period" follows, hidden on phones.
- **MetricStrip** shows page-level figures, such as the COD stages.
  - From `sm` it is one card (`p-2 gap-2`) of soft tiles, `rounded-[1.25rem] bg-muted/55 px-4 py-3.5`, with at most 4 columns.
  - Linked tiles get `hover:bg-muted`. An `onSelect` tile marked `active` becomes `bg-inverted`.
  - Figure: label `text-[13px] text-muted-foreground`, value `text-[1.45rem] font-medium tracking-[-0.035em]`, plus a detail line or a delta line.
  - On phones it is a divided list of rows.
- **Skeletons:** `KpiCardsSkeleton`, `MetricStripSkeleton` and `DashboardMetricsSkeleton` match their final layouts.
- `MetricStripItem.icon` is typed `LucideIcon`.

## 15. Icons

**Hugeicons is the standard** for new and touched UI:
```tsx
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";
<HugeiconsIcon icon={Search01Icon} size={20} strokeWidth={2} className="size-5" aria-hidden />
```
Always pass `size`, a matching `size-*` class, `strokeWidth` and `aria-hidden` when the icon has a text label.

Stroke widths in use:

| Where | Size | Stroke |
|---|---|---|
| Header icon buttons (`components/app/app-header.tsx`) | 20px | 2 |
| Sidebar items, expanded and collapsed (`components/app/app-sidebar.tsx`) | 18px | 1.8 |
| Mobile dock (`components/app/mobile-dock.tsx`) | 22px | 1.7, or 2 when active |
| Raised "New" button | 26px | 2 |

Hugeicons is only in those 4 files today (`app-header`, `app-sidebar`, `mobile-dock`, `notification-menu`).

**Lucide is legacy.** It is still imported in **95 files**, including most of `components/ui/*` (dialog, sheet, checkbox, combobox, calendar, dropdown-menu, sonner, spinner, number-stepper, rich-text, searchable-select), the whole `data-table/` folder, `forms/form-page.tsx` and the dashboard.
- A global rule `svg.lucide { stroke-width: 1.75; }` in `app/globals.css` thins them to match.
- Swap a file's lucide icons for Hugeicons when you touch its screen.
- `RowAction.icon` and `MetricStripItem.icon` are typed `LucideIcon`. Widen those types to `IconSvgElement` while migrating.

**Status glyphs in tables** go in an `IconChip` (§9), never as bare coloured icons.

## 16. Logos and images

**`lib/brand-logos.ts`**
- `logoSrc(code)` returns `/logos/<file>` or null.
- `markSrc(code)` returns the square mark if there is one (`MARK_FILES`: SHOPIFY, MANUAL), else the full logo.
- `brandCodeFor(name)` normalises display names and aliases to a code (for example "Quick Books", "Pay Pal" or "Stripe Inc"). It lower-cases and strips non-alphanumerics before looking up `ALIASES`.
- `LOGO_FILES` maps about 55 codes: marketplaces, accounting, payments, messaging and social.

**`components/brand/brand-logo.tsx`**
- `BrandLogo({ code, className = "h-12 w-28" })` is the logo tile for integration grids.
  - Every tile is the same white tile: `rounded-xl bg-white ring-1 ring-black/[0.05] dark:ring-white/10`.
  - The image is `max-h-[68%] max-w-[78%] object-contain`.
  - **Fallback:** with no file, it draws an SVG wordmark in the brand's colour from `BRANDS`, an 800-weight `fontFamily="Arial"` word with an optional accent dot. Never a solid colour block.
- `BrandName({ name, code? })` puts a small logo in front of a name in table cells: a `size-6 rounded-2xl border border-border/60 bg-white p-0.5` mark followed by the truncated name. With no file it shows the name alone.
- The integrations catalogue (`components/integrations/integrations-catalogue.tsx`) uses `BrandLogo` in tiles:
  - Tile: `rounded-[1.4rem] bg-muted/60 p-5`.
  - Top right: a status chip, `bg-card` with a `size-1.5` dot (`bg-chart-10` when connected).
  - Name in `text-[15px] font-medium`.
  - An inverted `h-9 rounded-full px-4 text-[13px]` action link with `ArrowUpRight`.
  - Pill tabs filter the types.

**Adding a logo**
1. Save it as **`public/logos/<kebab-code>.webp`**. Use SVG only for vector marks from Wikimedia or simple-icons. Square marks get a `-mark` suffix.
2. Add `CODE: "<file>"` to `LOGO_FILES`, plus any spellings to `ALIASES` (normalised: lower case, letters and digits only). Add square marks to `MARK_FILES`.
3. Add a row to **`public/logos/SOURCES.md`**: `| CODE | file | source URL (and any edit, e.g. "white recoloured to #111111") |`. For user-supplied files, write "supplied by the user (date)".
4. Keep the `BRANDS` wordmark entry in `brand-logo.tsx` as the fallback.

**Product images**
- Dashboard thumbnails (`ProductThumb` in `shipping-analytics.tsx`): `<img className="size-11 rounded-2xl bg-muted object-cover ring-1 ring-border/60" loading="lazy">`.
- **Placeholder:** the product's initials (first letters of two words) on a `size-11 rounded-2xl` `tint()` tile.
- Order lines (`order-detail.tsx`) are `size-10 rounded-2xl border border-border/70 object-cover`. The placeholder is the same box in `bg-surface-subtle` with a muted icon.
- Media tiles are covered in §11.
- Plain `<img>` is used deliberately (with an eslint disable comment) because product media lives on any host.

## 17. Empty, loading and error states

**Empty**
- **Tables** (`data-table.tsx`):
  - A `size-16 rounded-[1.4rem] bg-muted` tile with a 24px Search icon.
  - Then `emptyTitle ?? "No {noun} found"` in `text-base font-medium`.
  - Then "Try changing the filters or search terms for this view." when filtered, else `emptyHint`.
  - Then **Clear filters** (outline) when filtered, else **+ Create** (inverted), both `min-h-11 sm:min-h-8`.
  - **It is pinned to the visible part of wide tables** with `sticky left-0 flex w-[calc(100cqw-1rem)] justify-center`, using the `@container/table` scroller. Keep it that way so it never drifts off to the right.
  - On phones the same block sits in a `rounded-[1.5rem] bg-card` tile.
- **Chart cards:** `EmptyState` is the chart's own height (`min-h-[240px]`), centred `text-sm text-muted-foreground`, with one specific sentence ("No shipments in this range.", "Orders are not shared with your role.").
- **Media:** a dashed drop zone (§11).

**Loading**
- `Skeleton` (`components/ui/skeleton.tsx`) is `rounded-md bg-muted` with a CSS shimmer (`[data-slot="skeleton"]::after`) and an optional `--skeleton-delay`.
- Table first load uses `TableSkeletonRows`: 10 rows of `h-3 animate-pulse rounded bg-muted` bars in widths w-8, w-28 and w-16.
- A refresh with rows already shown uses the thin `mo-progress` bar, so rows never blank out.
- Phone lists use 5 `h-36` card placeholders.
- Dashboards use `AnalyticsSkeleton` and the KPI and metric skeletons (§13, §14).
- **Spinner** (`components/ui/spinner.tsx`): `size` sm, md or lg (16, 20 or 32px), `role="status"` with an `aria-label`.
  - Use it in buttons through `loading`, and in upload tiles.
  - `PageLoader` is a `min-h-[40vh]` centred lg spinner. `InlineLoader` is `py-10`. Both are `text-primary`.

**Errors**
- Table error: `<p className="text-sm font-medium text-destructive" role="alert">` in the empty slot.
- Form errors: `FormErrorSummary`, field `error`, and `aria-invalid` on controls.
- Action failures: `toast.error(getApiError(err).message)`.

## 18. Calendars and date navigation

- **The month grid is a bento tile:** `rounded-[1.75rem] bg-card shadow-tile`, weekday header `text-xs font-bold uppercase tracking-[0.08em]` (weekends muted), cells `border-border/60 p-2`, the last row without a bottom border.
- Day numbers `font-bold text-foreground`; days outside the month fade their *content* (`[&>*]:opacity-45`), not the cell. **Today** is a `bg-primary` round number on an `bg-accent/40` cell.
- Non-working days use `bg-hatch` (the same stripe as chart tracks), not a flat grey that looks disabled.
- Events are `rounded-full` chips (`text-xs font-medium`, tinted by type, dashed border when pending); "+N more" is bold muted text; holidays are `rounded-full bg-warning-soft font-bold` chips. Legend swatches are pills too.
- **Date navigation is a real filter, never bare text between two ghost arrows.** One white bordered pill track: `‹` · **month button** (calendar icon in brand, bold label, chevron) · `›`, then a **Today** pill (disabled when already on the current month). The month button opens a popover with a year stepper and a 3×4 grid of month pills (selected = solid brand pill, current month = accent pill). On phones the track takes the full width.
- List and report pages that filter by time use the shared date-range filter pill (presets + calendar), not two loose date inputs.
- Workspace sizing: §4.6 of standards-shell (the grid fills the viewport on desktop; phones get a day list).

## 18b. Toolbar control height

Two densities, shared by buttons, inputs, selects and search fields (design systems such as Halstack and Cognite Aura use the same 36/40 pair):

- **Forms and panels: 40px** (`h-10`; `btn` md is `min-h-10`). A button beside a field in a side panel (New chat + Search chats) has the same 40px.
- **Toolbars: 36px** for search fields, selects, filter pills, segmented tracks (`h-9 p-0.5`, items `h-full`) and small buttons; `pointer-coarse:h-11/h-12` on touch. Replace hand-sized `cx(input, "h-8 …")` with the shared small recipe.

## 18c. Disabled, tabs and filter rows

- **Disabled:** solid neutral, not opacity. `btn` primary/secondary/dark/danger add `disabled:bg-muted disabled:text-muted-foreground`; ghost adds `disabled:bg-muted/60 disabled:text-muted-foreground`. Global CSS: `button[role=switch]:disabled` grey (`color-mix(var(--foreground) 16%, var(--card))`, 42% when on); `input[type=checkbox|radio]:disabled { accent-color: #a1a1aa }`. A disabled group greys its text (`text-muted-foreground`), never `opacity-60` on the whole block.
- **Page tabs** (`Tabs`): white pill track `w-fit rounded-full border-black/[0.06] bg-card p-1 shadow-xs`, items `h-9 px-4 font-medium text-foreground/70`, open tab `bg-primary text-primary-foreground font-bold` with a soft shadow. Horizontal scroll on phones.
- **Filter rows:** only filter pills (`SelectFilter`, `DateRangeFilter`, `MonthFilter`, async person pill) and segmented controls. Search `rg '<Select className="h-[89]' -g '*.tsx'` and `rg 'cx\(select, "h-9 w-' -g '*.tsx'` in page toolbars and convert them.

## 19. Consistency sweep (run it on every loop, no need to ask)

After the shell and shared components are restyled, run these searches over `src` and fix every hit in the shared recipe first. They are the leftovers that make an app look half-restyled. Each line: what to search, what it should become.

| Search | Becomes |
|---|---|
| `rg "rounded-(lg\|xl) border border-border bg-popover" -g '*.tsx'` | popover recipe `rounded-[1.25rem] border-black/[0.05] bg-popover shadow-dropdown` |
| `rg "shadow-(lg\|xl\|2xl)\b" -g '*.tsx'` | `shadow-dropdown` (popovers), `shadow-modal` (dialogs), `shadow-tile` (tiles) |
| `rg "animate-spin rounded-full border" -g '*.tsx'` | one `spinner` recipe (sizes xs/sm/md, `border-t-primary`); `Loading` uses it |
| `rg "animate-pulse" -g '*.tsx'` | one skeleton look: `animate-pulse rounded-xl bg-muted` (pills for text lines) |
| `rg "rounded(-md)? (border )?bg-muted px-1" -g '*.tsx'` | chips are `rounded-full`; meta chips white bordered pills |
| `rg "font-semibold tracking-wide uppercase" -g '*.tsx'` | status pills `rounded-full font-bold` tinted by tone |
| `rg "border-(sky\|rose\|amber)-500/30 bg-" -g '*.tsx'` | `alert(tone)` / soft semantic tokens (`bg-info-soft`, `bg-warning-soft`, `bg-destructive/8`) |
| `rg "text-(emerald\|rose)-[67]00" -g '*.tsx'` | `text-success` / `text-destructive` (money up/down, states) |
| `rg "violet\|indigo\|purple\|#4285f4\|#9b72cb" src` | the brand. **No second brand colour for AI features**: AI buttons, rings, shimmers and caret use `--primary` |
| `rg "conic-gradient\|linear-gradient" src` | flat brand or a single-hue shimmer; no rainbow rings |
| `rg "blur-\[" -g '*.tsx'` | remove glows behind heroes and products |
| `rg "btn\(.*\), \"[^\"]*rounded-(lg\|xl)" -g '*.tsx'` | drop the override: buttons stay pills, also on landing pages |
| `rg "bg-white\|text-black" -g '*.tsx'` | tokens (`bg-card`, `text-foreground`) so dark mode works; paper previews excepted |
| `rg "rounded-lg border (border-border )?p-" -g '*.tsx'` | inner panels `rounded-2xl`, tiles `rounded-[1.75rem]` |
| `rg "<kbd className=\"rounded " -g '*.tsx'` | `rounded-md` key caps |
| `rg "\"✓\"\|>✓<\|● " -g '*.tsx'` | icons from the icon set, not text glyphs |
| `rg "disabled:opacity-50\|&& \"opacity-60\"" -g '*.tsx' -g '*.ts'` | solid neutral disabled states (§18c) |
| `rg "border-input bg-background" -g '*.tsx'` | white fields `border-(--control-edge) bg-card` |
| `rg "font-normal" src/components/styles.ts` | filter pills and controls `font-medium text-foreground` on a white bordered pill, so filters are visible |

Count the hits before and after and report both. A recipe that is copied by hand in many files (`cx(input, "h-8 …")`, a hand-made switch) becomes a shared size variant or component.

## Known leftovers (inconsistent in code as of 147886d6)

1. **Lucide is in 95 files**, including the core `components/ui/*`, `data-table/*`, `forms/form-page.tsx`, `dashboard/*` and toasts. Hugeicons is only in the 4 shell files. `RowAction.icon` and `MetricStripItem.icon` are typed `LucideIcon`.
2. **The toast position is `top-right`** (`components/ui/sonner.tsx`), not top centre.
3. **Radii drift from `bento-rules.md`:**
   - Dialogs and cards are 28px (`rounded-[1.75rem]`); the rules say 24px for modals and 20px for cards.
   - Inputs are `rounded-xl` (about 17px); the rules say 12px.
   - The confirm dialog is `rounded-[14px]` with a raw `rgba(15,23,42,0.32)` backdrop (`components/ui/confirm-dialog.tsx`).
4. **`InputGroup` rests at `rounded-lg border-input bg-card`**, not the `bg-control` / `--control-edge` look of `Input`. The NumberStepper, and comboboxes outside a dropdown, look slightly different from plain inputs.
5. **Raw hex and raw palette classes:**
   - The delivery-ratio status pill in `dashboard/shipping-analytics.tsx` uses `text-[#7ee2a8]`, `bg-[#f5a524]/18`, `text-[#ffc46b]` and `dark:text-emerald-700` / `amber-800`.
   - `text-white dark:text-neutral-950` appears on `RankMark`, the class chips and the KPI delta pills.
   - Others: `app/(app)/t/[tenantId]/inbox/page.tsx`, `components/app/notification-menu.tsx` and the marketing pages (24 arbitrary-hex classes in total).
   - `brand-logo.tsx` holds brand hexes on purpose, plus an `Arial` font family for the wordmark fallback.
6. **Typos and duplicates left by a find-and-replace:**
   - `text-foregrouny` in `components/orders/order-detail.tsx:1288`.
   - About 25 strings like `font-medium font-medium` or `hover:font-medium text-foreground underline-offset-4 …` (`MoLink`, `rowLinkClass`, order-detail links).
7. **Chart text is below the 12px rule:** `text-[11px]` axis, avatar and legend labels in `bento-charts.tsx`, and ECharts axes default to `fontSize: 10`.
8. **`text-primary` (teal) remains in 21 places**, for example `PageLoader`, `InlineLoader`, the dropdown radio indicator, `HoverTip`'s "?" and the Badge `default` variant. Decide per place whether teal is intended (focus and links) or should be neutral.
9. **Older table chrome:**
   - The `MO_TOOLBAR_BTN` constant (`rounded-2xl`) is deprecated but exported.
   - The `SearchableSelect` "Select all" and pinned-action rows still use `rounded-md hover:bg-accent`.
   - `ClientsTable` and `RecentOrders` on the dashboard build raw `Table`s, not `DataTable`.
10. **Mobile roles are set on only 2 pages** (orders manager, carriers). Other lists rely on the first-column defaults; audit each one at 390px.
11. **`public/logos/SOURCES.md` mixes table rows and bullet lines** after the PostEx block (the `ACTIVE` row sits after bullets). Keep new entries as table rows.
12. **The card shell string is pasted in about 6 places** instead of importing `surfaceCard`.
13. **ECharts components are unused on the dashboard** but still ship in `components/evilcharts/`. Recharts remains in `ui/chart.tsx` and `inventory/product-activity.tsx`. Pick one library before adding new charts.
