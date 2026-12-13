"use client";

/**
 * bentoUI charts: drop-in, dependency-free React + SVG charts in the bento style (Tailwind v4 + bento-tokens.css).
 * Copy into the project (e.g. src/components/charts.tsx) and point existing chart callers at it, or restyle the
 * project's own charts to match these recipes (references/standards-components.md, section 13).
 *
 *  - TrendChart  kind="bars": pill columns on hatched full-height tracks. One series: dark columns, the focused one
 *                (peak, or hovered) in the brand colour with a glow, dashed average line with an inverted "Avg" pill,
 *                value pill above the peak. Several series: grouped pills in series colours.
 *                kind="line": smooth line(s) over a faint area, dashed hairline grid, haloed dot on the latest/hovered point.
 *                Tooltips are inverted cards. Measured in real pixels, so text never stretches.
 *  - Donut / DonutBreakdown: thick ring, rounded segment ends with real gaps, hatched track, big centre figure.
 *  - RankList: round rank marks (leader in brand), pill bars on hatched tracks.
 *  - SegmentBar + SegmentMeter: a strip of rounded pieces, then rows with count, share and a pill meter.
 *  - Gauge: big % over a barcode of thin pill ticks (light brand tint -> brand).
 *  - ProgressRing, ProgressBar, Sparkline: the small inline marks, same grammar (thick ring, hatched track, haloed end dot).
 * Lines share the bars' grammar: hatched pill tracks per period, the focused one tinted in the brand colour.
 * Responsive: drawn in measured pixels; x labels thin out and never collide with the focused label; tooltips flip
 * and clamp inside the chart; the Avg pill widens the axis gutter. Checked at 390, 768 and 1440.
 * Needs: the `bg-hatch`, `bg-inverted`, `shadow-dropdown` utilities and `--primary`, `--chart-1..10` tokens.
 */
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Series 1 is the brand; series 2 a muted neutral; the rest from the chart palette. */
export const SERIES_COLORS = ["var(--primary)", "var(--chart-7)", "var(--chart-2)", "var(--chart-5)", "var(--chart-8)", "var(--chart-6)"];
const CATEGORY_COLORS = ["var(--primary)", "var(--chart-2)", "var(--chart-5)", "var(--chart-8)", "var(--chart-6)", "var(--chart-3)", "var(--chart-7)"];

/** Fixed colours for well-known status keys, so "done" is always green and "blocked" red. Extend per project. */
const STATUS_COLOR: Record<string, string> = {
  done: "var(--chart-5)", completed: "var(--chart-5)", active: "var(--chart-2)", in_progress: "var(--chart-2)", review: "var(--chart-8)",
  todo: "var(--chart-7)", on_hold: "var(--chart-6)", blocked: "var(--chart-3)", cancelled: "var(--chart-3)",
};
export function categoryColor(key: string | undefined, i: number): string {
  return (key && STATUS_COLOR[key]) || CATEGORY_COLORS[i % CATEGORY_COLORS.length]!;
}

// ------------------------------------------------------------------------------------------------ scale helpers
/** 0 … top in 3–5 steps of 1/2/5×10ⁿ, so labels never repeat. Counts step by whole numbers. */
export function niceTicks(max: number, integer = false): number[] {
  const m = max > 0 ? max : integer ? 4 : 1;
  const raw = m / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  let step = [1, 2, 5, 10].map((k) => k * pow).find((s) => s >= raw) ?? pow * 10;
  if (integer) step = Math.max(1, Math.ceil(step));
  const top = Math.ceil(m / step - 1e-9) * step;
  const out: number[] = [];
  for (let v = 0; v <= top + step / 2; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

/** Split a label at the space nearest its middle (one line when there is no space). */
function wrap(label: string): string[] {
  const mid = label.length / 2;
  let best = -1;
  for (let i = 0; i < label.length; i++) if (label[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return best < 0 ? [label] : [label.slice(0, best), label.slice(best + 1)];
}

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e!.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/** Smooth path through points (Catmull-Rom → Bézier), control points clamped to the plot so the curve never dips below zero. */
function smooth(pts: [number, number][], minY: number, maxY: number): string {
  if (pts.length === 0) return "";
  const clamp = (v: number) => Math.max(minY, Math.min(maxY, v));
  let d = `M${pts[0]![0]},${pts[0]![1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[i + 2] ?? p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${clamp(p1[1] + (p2[1] - p0[1]) / 6)} ${p2[0] - (p3[0] - p1[0]) / 6},${clamp(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

// ------------------------------------------------------------------------------------------------ trend chart
export type TrendSeries = { key: string; label: string; color?: string };
export type TrendPoint = { label: string; values: Record<string, number> };

/** Inverted tooltip card (bento): dark pill-cornered card, label then one row per series. */
function Tip({ title, rows, style }: { title: string; rows: { key: string; label: string; value: string; color: string }[]; style: CSSProperties }) {
  return (
    <div className="pointer-events-none absolute z-20 min-w-32 rounded-xl bg-inverted px-3 py-2 text-xs leading-tight whitespace-nowrap text-inverted-foreground shadow-dropdown" style={style}>
      <div className="mb-1 font-bold">{title}</div>
      {rows.map((r) => (
        <div key={r.key} className="mt-0.5 flex items-center gap-2">
          <span className="size-2 flex-none rounded-full" style={{ background: r.color }} />
          <span className="flex-1 opacity-75">{r.label}</span>
          <b className="font-bold tabular-nums">{r.value}</b>
        </div>
      ))}
    </div>
  );
}

/**
 * Bento trend chart. Bars: one pill column per period on a hatched full-height track; with one series the columns are
 * dark and the focused one (the peak, or the hovered one) turns brand orange with a soft glow, a dashed average line
 * runs across and its value sits in an inverted pill. Lines: a smooth line over a faint area, dashed hairline grid,
 * a haloed dot on the latest or hovered point. Tooltips are inverted cards.
 */
export function TrendChart({ kind, series, points, format, tickFormat = format, integer, height = 220, ariaLabel, emptyText = "Nothing recorded in this period" }: {
  kind: "line" | "bars"; series: TrendSeries[]; points: TrendPoint[]; format: (n: number) => string; tickFormat?: (n: number) => string;
  integer?: boolean; height?: number; ariaLabel: string; emptyText?: string;
}) {
  const gid = useId().replace(/:/g, "");
  const [ref, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const n = points.length;
  const single = series.length === 1;
  const color = (i: number) => series[i]?.color ?? SERIES_COLORS[i % SERIES_COLORS.length]!;
  const values = points.flatMap((p) => series.map((s) => p.values[s.key] ?? 0));
  const max = Math.max(0, ...values);
  const empty = values.every((v) => !v);
  const ticks = niceTicks(max, integer);
  const top = ticks.at(-1)!;
  const tickLabels = ticks.map(tickFormat);
  const W = Math.max(width, 120), H = height;
  const s0v = points.map((p) => p.values[series[0]?.key ?? ""] ?? 0);
  const avgGutter = kind === "bars" && series.length === 1 && !values.every((v) => !v) && points.length > 1;
  const avgText = avgGutter ? `Avg ${format(s0v.reduce((a, v) => a + v, 0) / s0v.length)}` : "";
  // The axis gutter fits the longest tick label, and the Avg pill when there is one, so nothing is cut at the edge.
  const left = Math.max(Math.max(...tickLabels.map((t) => t.length)) * 7 + 16, avgGutter ? avgText.length * 7 + 18 : 0);
  const band0 = n ? (W - left - 6) / n : W;
  // Category labels ("31–60 days") wrap onto two lines when that lets every bar keep its label; dates are thinned instead.
  const lines = points.map((p) => wrap(p.label));
  const longest = Math.max(1, ...points.map((p) => p.label.length));
  const twoLine = n <= 6 && longest * 7 + 10 > band0 && Math.max(...lines.map((l) => Math.max(...l.map((t) => t.length)))) * 7 + 8 <= band0;
  const P = { l: left, r: 6, t: kind === "bars" && single ? 18 : 10, b: twoLine ? 40 : 28 };
  const plotW = W - P.l - P.r, plotH = H - P.t - P.b;
  const band = n ? plotW / n : plotW;
  const x = (i: number) => P.l + band * (i + 0.5);
  const y = (v: number) => P.t + plotH * (1 - v / (top || 1));
  const every = twoLine ? 1 : Math.max(1, Math.ceil(n / Math.max(1, Math.floor(plotW / (longest * 7 + 16)))));
  const showLabel = (i: number) => (n - 1 - i) % every === 0;        // anchor on the latest point so "today" is always labelled
  // Pill columns: a group of one pill per series, at most 30px wide per pill, with air between periods.
  const groupW = Math.max(4, Math.min(band * (n > 16 ? 0.62 : 0.56), kind === "line" ? 30 : series.length * 30));
  const barW = groupW / Math.max(1, series.length);
  const s0 = series[0]?.key ?? "";
  const last = n - 1;
  const peak = points.reduce((best, p, i) => ((p.values[s0] ?? 0) > (points[best]?.values[s0] ?? -1) ? i : best), 0);
  const focus = hover ?? (!empty ? (kind === "bars" ? (single ? peak : null) : last) : null);
  const avg = single && n ? points.reduce((a, p) => a + (p.values[s0] ?? 0), 0) / n : 0;
  const showAvg = kind === "bars" && single && !empty && n > 1;
  const tipRows = (i: number) => series.map((s, si) => ({ key: s.key, label: s.label, value: format(points[i]!.values[s.key] ?? 0), color: si === 0 && single && kind === "bars" ? "var(--chart-1, var(--primary))" : color(si) }));
  // Flip to the left of the point past 60% of the width; clamp so the card never leaves the chart on phones.
  const tipStyle = (i: number): CSSProperties => (x(i) > W * 0.6
    ? { top: 0, left: x(i), transform: "translateX(calc(-100% - 14px))", maxWidth: Math.max(120, x(i) - 14) }
    : { top: 0, left: x(i) + 14, maxWidth: Math.max(120, W - x(i) - 14) });

  return (
    <div ref={ref} className="relative w-full" style={{ height }} onMouseLeave={() => setHover(null)}>
      {width > 0 && (
        <svg width={W} height={H} role="img" aria-label={ariaLabel} className="block overflow-visible">
          <defs>
            <pattern id={`${gid}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="color-mix(in srgb, var(--foreground) 3%, transparent)" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="color-mix(in srgb, var(--foreground) 11%, transparent)" strokeWidth="1.5" />
            </pattern>
            <filter id={`${gid}-glow`} x="-60%" y="-20%" width="220%" height="150%">
              <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="var(--primary)" floodOpacity="0.45" />
            </filter>
            {series.map((s, si) => (
              <linearGradient key={s.key} id={`${gid}-${si}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={color(si)} stopOpacity={si === 0 ? 0.2 : 0.07} /><stop offset="1" stopColor={color(si)} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {ticks.map((t, i) => (
            <g key={t}>
              <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke="color-mix(in srgb, var(--foreground) 12%, transparent)" strokeDasharray={t === 0 ? undefined : "2 5"} />
              {!(showAvg && Math.abs(y(t) - y(avg)) < 20) && <text x={P.l - 10} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted-foreground text-xs font-medium tabular-nums">{tickLabels[i]}</text>}
            </g>
          ))}
          {points.map((p, i) => (i === focus || (showLabel(i) && (focus === null || twoLine || Math.abs(x(i) - x(focus)) >= longest * 7 + 10))) && (
            <text key={`${p.label}-${i}`} x={x(i)} y={twoLine ? H - 24 : H - 8} textAnchor="middle"
              className={cx("text-xs", i === focus ? "fill-foreground font-bold" : "fill-muted-foreground font-medium")}>
              {twoLine ? lines[i]!.map((t, k) => <tspan key={k} x={x(i)} dy={k ? 14 : 0}>{t}</tspan>) : p.label}
            </text>
          ))}
          {kind === "line" && points.map((p, i) => (
            // Same grammar as the bars: a hatched pill track per period; the focused one is tinted in the brand colour.
            <rect key={`t-${p.label}-${i}`} x={x(i) - groupW / 2} y={P.t} width={groupW} height={plotH} rx={Math.min(groupW / 2, 15)}
              fill={i === focus ? "color-mix(in srgb, var(--primary) 12%, transparent)" : `url(#${gid}-hatch)`} />
          ))}
          {kind === "line" ? series.map((s, si) => {
            const pts = points.map((p, i) => [x(i), y(p.values[s.key] ?? 0)] as [number, number]);
            const d = smooth(pts, P.t, P.t + plotH);
            const mark = focus ?? last;  // focus is the hovered point, else the latest
            return (
              <g key={s.key}>
                {pts.length > 1 && <path className="chart-area" d={`${d} L${pts.at(-1)![0]},${P.t + plotH} L${pts[0]![0]},${P.t + plotH} Z`} fill={`url(#${gid}-${si})`} />}
                <path className="chart-line" pathLength={1} d={d} fill="none" stroke={color(si)} strokeWidth={si === 0 ? 2.75 : 2} strokeLinecap="round" strokeLinejoin="round" />
                {pts[mark] && !empty && (
                  <g>
                    <circle cx={pts[mark]![0]} cy={pts[mark]![1]} r={10} fill={color(si)} opacity={0.16} />
                    <circle cx={pts[mark]![0]} cy={pts[mark]![1]} r={4.5} fill={color(si)} stroke="var(--card)" strokeWidth={2.5} />
                  </g>
                )}
              </g>
            );
          }) : points.map((p, i) => {
            const gx = x(i) - groupW / 2;
            const on = i === focus;
            return (
              <g key={`${p.label}-${i}`}>
                <rect x={gx} y={P.t} width={groupW} height={plotH} rx={Math.min(groupW / 2, 15)} fill={`url(#${gid}-hatch)`} />
                {series.map((s, si) => {
                  const v = p.values[s.key] ?? 0;
                  if (!v) return null;
                  const bw = Math.max(3, barW - (series.length > 1 ? 2 : 0));
                  const bx = gx + si * barW + (barW - bw) / 2;
                  const bh = Math.max(Math.min(6, plotH), P.t + plotH - y(v)), by = P.t + plotH - bh;
                  const fill = single ? (on ? "var(--primary)" : "color-mix(in srgb, var(--foreground) 86%, transparent)") : color(si);
                  return <rect key={s.key} className="chart-bar" style={{ "--i": i * series.length + si } as CSSProperties}
                    x={bx} y={by} width={bw} height={bh} rx={Math.min(bw / 2, bh / 2, 15)} fill={fill}
                    opacity={single || hover === null || hover === i ? 1 : 0.4} filter={single && on ? `url(#${gid}-glow)` : undefined} />;
                })}
              </g>
            );
          })}
          {showAvg && (
            <g aria-hidden>
              <line x1={P.l} x2={W - P.r} y1={y(avg)} y2={y(avg)} stroke="var(--foreground)" strokeOpacity={0.4} strokeDasharray="4 4" />
            </g>
          )}
          {points.map((_, i) => (
            <rect key={i} x={P.l + band * i} y={P.t} width={band} height={plotH} fill="transparent" onMouseEnter={() => setHover(i)} onMouseMove={() => setHover(i)} />
          ))}
        </svg>
      )}
      {showAvg && width > 0 && (
        <span className="pointer-events-none absolute z-10 -translate-y-1/2 rounded-full bg-inverted px-2 py-0.5 text-xs font-bold whitespace-nowrap text-inverted-foreground tabular-nums shadow-xs"
          style={{ top: y(avg), right: `calc(100% - ${P.l - 4}px)` }}>{avgText}</span>
      )}
      {empty && width > 0 && (
        <div className="pointer-events-none absolute inset-x-0 grid place-items-center" style={{ left: P.l, top: P.t, height: plotH }}>
          <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">{emptyText}</span>
        </div>
      )}
      {focus !== null && points[focus] && width > 0 && !empty && (
        hover === null
          ? single && <span className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-full bg-inverted px-2.5 py-1 text-xs font-bold whitespace-nowrap text-inverted-foreground tabular-nums shadow-dropdown"
              style={{ left: x(focus), top: y(points[focus]!.values[s0] ?? 0) - 8 }}>{format(points[focus]!.values[s0] ?? 0)}</span>
          : <Tip title={points[focus].label} rows={tipRows(focus)} style={tipStyle(focus)} />
      )}
    </div>
  );
}

/** Series legend with a value per series (e.g. the period total). */
export function Legend({ items }: { items: { key: string; label: string; value?: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      {items.map((s) => (
        <span key={s.key} className="flex items-center gap-1.5 font-medium text-muted-foreground">
          <span className="size-2.5 rounded-full" style={{ background: s.color }} />{s.label}
          {s.value !== undefined && <b className="font-bold text-foreground tabular-nums">{s.value}</b>}
        </span>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ donut
/** Thick bento donut: rounded segment ends with a clear gap between them, on a hatched track; big figure in the middle. */
export function Donut({ segments, size = 120, hole = 0.66, center, sub, label }: {
  segments: { key: string; value: number; color?: string }[]; size?: number; hole?: number; center?: ReactNode; sub?: ReactNode; label?: string;
}) {
  const gid = useId().replace(/:/g, "");
  const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0);
  const r = size / 2, stroke = r * (1 - hole), radius = r - stroke / 2, c = 2 * Math.PI * radius;
  const many = segments.filter((s) => s.value > 0).length > 1;
  const gap = many ? Math.max(3, stroke * 0.18) : 0;
  let start = 0;
  return (
    <div className="relative flex-none" style={{ width: size, height: size }}>
      <svg className="chart-donut" width={size} height={size} viewBox={`0 0 ${size} ${size}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
        <defs>
          <pattern id={`${gid}-h`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="5" height="5" fill="color-mix(in srgb, var(--foreground) 4%, transparent)" />
            <line x1="0" y1="0" x2="0" y2="5" stroke="color-mix(in srgb, var(--foreground) 10%, transparent)" strokeWidth="1.4" />
          </pattern>
        </defs>
        <circle cx={r} cy={r} r={radius} fill="none" stroke={`url(#${gid}-h)`} strokeWidth={stroke} />
        {total > 0 && segments.map((seg, i) => {
          const len = (Math.max(0, seg.value) / total) * c;
          const off = start;
          start += len;
          if (!len) return null;
          // Round caps grow each end by stroke/2: shorten the dash to keep the gap; tiny slices stay square.
          const round = many && len > stroke + gap + 2;
          const dash = Math.max(0.5, len - gap - (round ? stroke : 0));
          const shift = gap / 2 + (round ? stroke / 2 : 0);
          return <circle key={seg.key} cx={r} cy={r} r={radius} fill="none" stroke={seg.color ?? categoryColor(seg.key, i)} strokeWidth={stroke}
            strokeLinecap={round || !many ? "round" : "butt"} strokeDasharray={`${dash} ${c - dash}`} strokeDashoffset={-(off + (many ? shift : 0))} transform={`rotate(-90 ${r} ${r})`} />;
        })}
      </svg>
      {(center || sub) && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {center !== undefined && center !== null && <b className="leading-none font-bold tracking-tight tabular-nums" style={{ fontSize: Math.max(18, Math.round(size * 0.19)) }}>{center}</b>}
          {sub && <span className="mt-1 text-xs font-medium text-muted-foreground">{sub}</span>}
        </div>
      )}
    </div>
  );
}

/** Donut beside a legend of label · value · share. Stacks on narrow cards. */
export function DonutBreakdown({ rows, center, sub, format = String }: {
  rows: { key: string; label: string; value: number; color?: string }[]; center?: string; sub?: string; format?: (n: number) => string;
}) {
  const total = rows.reduce((a, r) => a + Math.max(0, r.value), 0);
  const colored = rows.map((r, i) => ({ ...r, color: r.color ?? categoryColor(r.key, i) }));
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
      <Donut size={136} segments={colored} center={center ?? format(total)} sub={sub} />
      <ul className="m-0 flex min-w-44 flex-1 list-none flex-col gap-2 p-0 text-sm">
        {colored.map((r) => (
          <li key={r.key} className="flex items-center gap-2.5">
            <span className="size-2.5 flex-none rounded-full" style={{ background: r.color }} />
            <span className="min-w-0 flex-1 truncate font-medium text-muted-foreground">{r.label}</span>
            <b className="font-bold tabular-nums">{format(r.value)}</b>
            <span className="w-11 rounded-full bg-muted py-0.5 text-center text-xs font-bold text-muted-foreground tabular-nums">{total ? `${Math.round((r.value / total) * 100)}%` : "–"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ ranked bars
/** Ranked list (bento): a round rank mark (the leader in brand orange), the name and figure, then a pill bar on a hatched track. */
export function RankList({ rows, format, ranked = true, sub }: {
  rows: { key: string; label: string; value: number; sub?: ReactNode }[]; format: (n: number) => string; ranked?: boolean; sub?: (row: { value: number; share: number }) => ReactNode;
}) {
  const max = Math.max(1e-9, ...rows.map((r) => r.value));
  const total = rows.reduce((a, r) => a + r.value, 0);
  return (
    <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
      {rows.map((r, i) => {
        const lead = i === 0 && r.value > 0;
        return (
          <li key={r.key} className="flex items-center gap-3">
            {ranked && (
              <span className={cx("grid size-7 flex-none place-items-center rounded-full text-xs font-bold tabular-nums",
                lead ? "bg-primary text-primary-foreground shadow-[0_4px_10px_-4px_var(--primary)]" : "bg-muted text-foreground/70")}>{i + 1}</span>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 truncate font-medium">{r.label}</span>
                <span className="flex-none font-bold tabular-nums">{format(r.value)}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-hatch" aria-hidden>
                  <span className={cx("chart-progress block h-full rounded-full transition-[width] duration-500", lead ? "bg-primary" : "bg-foreground/80")}
                    style={{ width: `${r.value > 0 ? Math.max(3, (r.value / max) * 100) : 0}%` }} />
                </div>
                <span className="w-24 flex-none text-right text-xs font-medium text-muted-foreground tabular-nums">
                  {r.sub ?? sub?.({ value: r.value, share: total ? r.value / total : 0 }) ?? (total ? `${Math.round((r.value / total) * 100)}% of total` : "–")}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// ------------------------------------------------------------------------------------------------ segment meter / bar
/** A share as a row of pills: the first round(share × segments) filled (at least one when share > 0), the rest hatched. */
export function SegmentMeter({ share, color, segments = 12 }: { share: number; color: string; segments?: number }) {
  const filled = share > 0 ? Math.max(1, Math.round(share * segments)) : 0;
  return (
    <span className="flex min-w-0 flex-1 gap-1" aria-hidden>
      {Array.from({ length: segments }, (_, i) => (
        <span key={i} className={cx("h-2.5 min-w-0 flex-1 rounded-full", i >= filled && "bg-hatch")} style={i < filled ? { background: color } : undefined} />
      ))}
    </span>
  );
}

/** Status breakdown (bento): a strip of rounded pieces, then one row per part with a dot, label, count, share and a segment meter. */
export function SegmentBar({ parts }: { parts: { key: string; value: number; color?: string; label?: string }[] }) {
  const total = parts.reduce((s, p) => s + Math.max(0, p.value), 0);
  const col = (p: { color?: string }, i: number) => p.color ?? CATEGORY_COLORS[i % CATEGORY_COLORS.length]!;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex h-2.5 gap-1" aria-hidden>
        {total > 0
          ? parts.map((p, i) => p.value > 0 && <span key={p.key} className="chart-progress block h-full rounded-full" style={{ flexGrow: p.value, flexBasis: 0, minWidth: 8, background: col(p, i) }} />)
          : <span className="block h-full flex-1 rounded-full bg-hatch" />}
      </div>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {parts.map((p, i) => (
          <li key={p.key} className="flex items-center gap-2.5 text-sm">
            <i className="size-2.5 flex-none rounded-full" style={{ background: col(p, i) }} />
            <span className="w-28 min-w-0 flex-none truncate font-medium text-muted-foreground">{p.label ?? p.key}</span>
            <b className="w-8 flex-none text-right font-bold tabular-nums">{p.value}</b>
            <span className="w-10 flex-none text-right text-xs font-medium text-muted-foreground tabular-nums">{total ? `${Math.round((p.value / total) * 100)}%` : "–"}</span>
            <SegmentMeter share={total ? p.value / total : 0} color={col(p, i)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ gauge
/** Tick gauge for one percentage (bento): a big figure over a barcode of thin pill ticks, filled up to the value and
 *  shading from a light tint to the full brand colour; the rest hatched-light. */
export function Gauge({ value, label, sub }: { value: number | null; label: string; sub?: string }) {
  const v = Math.max(0, Math.min(100, value ?? 0));
  const TICKS = 36;
  return (
    <div className="flex w-full flex-col items-center gap-3" role="img" aria-label={`${label}: ${value === null ? "no data" : `${Math.round(v)}%`}`}>
      <b className="text-[2.6rem] leading-none font-bold tracking-tight tabular-nums">{value === null ? "—" : `${Math.round(v)}%`}</b>
      <div className="flex h-12 w-full max-w-72 items-end justify-between gap-[3px]" aria-hidden>
        {Array.from({ length: TICKS }, (_, i) => {
          const at = ((i + 0.5) / TICKS) * 100;
          const on = value !== null && at <= v;
          return (
            <span key={i} className={cx("w-full max-w-[5px] rounded-full", on ? "h-full" : "h-[70%] bg-foreground/10")}
              style={on ? { background: `color-mix(in srgb, var(--primary) ${Math.round(40 + (i / TICKS) * 60)}%, var(--card))` } : undefined} />
          );
        })}
      </div>
      <div className="flex w-full max-w-72 justify-between text-xs font-medium text-muted-foreground tabular-nums"><span>0%</span><span>100%</span></div>
      <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{label}</p>
      {sub && <p className="-mt-2 text-sm font-medium text-muted-foreground">{sub}</p>}
    </div>
  );
}


// ------------------------------------------------------------------------------------------------ small marks
/** Completion ring (0–100): thick (11% of size), round cap, faint track, bold number inside. */
export function ProgressRing({ value, size = 52, color, children }: { value: number; size?: number; color?: string; children?: ReactNode }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const stroke = Math.max(4, Math.round(size * 0.11));
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <span className="relative inline-grid flex-none place-items-center" style={{ width: size, height: size }} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={`${pct}% complete`}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="color-mix(in srgb, var(--foreground) 8%, transparent)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color ?? (pct >= 100 ? "var(--chart-5)" : "var(--primary)")} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} className="transition-[stroke-dashoffset] duration-500" />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-xs font-bold tracking-tight tabular-nums">{children ?? `${pct}%`}</span>
    </span>
  );
}

/** Progress bar: a pill fill on a hatched track (never a thin grey bar). */
export function ProgressBar({ value, color, className }: { value: number; color?: string; className?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={cx("h-2 overflow-hidden rounded-full bg-hatch", className)} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${pct > 0 ? Math.max(4, pct) : 0}%`, background: color ?? (pct >= 100 ? "var(--chart-5)" : "var(--primary)") }} />
    </div>
  );
}

/** Sparkline: thick line over a faint area, one haloed dot on the latest value (HTML dots stay round while the SVG stretches). */
export function Sparkline({ data, color = "var(--primary)", height = 48, className }: { data: number[]; color?: string; height?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  if (data.length < 2) return <div style={{ height }} className={className} />;
  const w = 200, h = height, pad = 6;
  const max = Math.max(...data), min = Math.min(...data), span = max - min || 1;
  const pts = data.map((v, i) => [pad + (i * (w - pad * 2)) / (data.length - 1), h - pad - ((v - min) / span) * (h - pad * 2)] as [number, number]);
  const d = smooth(pts, 0, h);
  const end = pts.at(-1)!;
  const at = { left: `${(end[0] / w) * 100}%`, top: `${(end[1] / h) * 100}%` };
  return (
    <div className={cx("relative w-full", className)} style={{ height }} aria-hidden="true">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity="0.2" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
        <path d={`${d} L${end[0]},${h} L${pts[0]![0]},${h} Z`} fill={`url(#${id})`} />
        <path d={d} fill="none" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20" style={{ ...at, background: color }} />
      <span className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card" style={{ ...at, background: color }} />
    </div>
  );
}
