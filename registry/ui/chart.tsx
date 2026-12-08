import * as React from 'react';
import {
  Legend,
  ResponsiveContainer,
  Tooltip,
  type LegendPayload,
  type TooltipPayloadEntry,
  type TooltipValueType,
} from 'recharts';

import { cn } from '@/lib/utils';

/*
 * Recharts in Daylight colours. ChartContainer takes a config of series,
 * {key: {label, color}}, and sets --color-<key> on itself, so series use
 * fill="var(--color-done)". Without a colour, series take the app colours in
 * order: terra, sage, brass, indigo, then ink. Axis ticks are soft 12px text,
 * grid lines are hairlines, and axis lines are hidden.
 *
 * Charts are pictures, so the container is a named figure: give it a title
 * (and a description), and pass `data` to add a visually hidden table of the
 * numbers for screen readers. Config keys become CSS variable names: use
 * letters, digits, - and _.
 */

type ChartConfig = Record<
  string,
  {
    /** The series name in tooltips, legends and the hidden table. */
    label?: React.ReactNode;
    /** Any CSS colour; defaults to the next Daylight app colour. */
    color?: string;
  }
>;

const chartPalette = ['var(--terra)', 'var(--sage)', 'var(--brass-deep)', 'var(--indigo)', 'var(--ink)'];

type ChartContextValue = { config: ChartConfig };

const ChartContext = React.createContext<ChartContextValue | null>(null);

/** The config of the nearest ChartContainer. */
function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) throw new Error('Chart parts must be used inside <ChartContainer>.');
  return context;
}

type ChartDatum = Record<string, unknown>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** The first candidate that names a series in the config. */
function findConfig(config: ChartConfig, candidates: ReadonlyArray<unknown>) {
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' && typeof candidate !== 'number') continue;
    const key = String(candidate);
    if (Object.hasOwn(config, key)) return { key, item: config[key] };
  }
  return undefined;
}

function formatValue(value: unknown): string {
  if (typeof value === 'number') return value.toLocaleString();
  if (value === null || value === undefined) return '';
  return String(value);
}

function ChartContainer({
  config,
  title,
  description,
  data,
  labelKey,
  labelName,
  initialDimension,
  className,
  style,
  children,
  ...props
}: Omit<React.ComponentProps<'div'>, 'title' | 'children'> & {
  /** The series: {key: {label, color}}. */
  config: ChartConfig;
  /** What the chart shows; its accessible name. */
  title: string;
  /** One or two sentences with the takeaway, read after the title. */
  description?: string;
  /** The chart's rows. When given, a visually hidden table lists them. */
  data?: ReadonlyArray<ChartDatum>;
  /** The row field that names each row (the category axis or slice name). */
  labelKey?: string;
  /** Header of the label column in the hidden table. */
  labelName?: string;
  /** A size to render at before the container is measured (server rendering, tests). */
  initialDimension?: { width: number; height: number };
  /** A Recharts chart, e.g. <AreaChart>. */
  children: React.ReactNode;
}) {
  const id = React.useId();
  const descriptionId = `${id}-description`;
  const colors = Object.fromEntries(
    Object.entries(config).map(([key, item], index) => [
      `--color-${key}`,
      item.color ?? chartPalette[index % chartPalette.length],
    ]),
  );

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        role="figure"
        aria-label={title}
        aria-describedby={description ? descriptionId : undefined}
        // CSS variables set from script; no inline <style> is needed.
        style={{ ...colors, ...style } as React.CSSProperties}
        className={cn(
          'relative flex aspect-video w-full justify-center text-xs text-soft',
          '[&_.recharts-cartesian-axis-tick_text]:fill-soft [&_.recharts-cartesian-axis-tick_text]:text-xs',
          '[&_.recharts-cartesian-axis-line]:hidden [&_.recharts-cartesian-axis-tick-line]:hidden',
          '[&_.recharts-cartesian-grid_line]:stroke-line [&_.recharts-polar-grid_line]:stroke-line',
          '[&_.recharts-curve.recharts-tooltip-cursor]:stroke-line',
          '[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-wash',
          className,
        )}
        {...props}
      >
        <ResponsiveContainer {...(initialDimension ? { initialDimension } : {})}>{children}</ResponsiveContainer>
        {description ? (
          <p id={descriptionId} className="sr-only">
            {description}
          </p>
        ) : null}
        {data && data.length > 0 ? (
          <ChartDataTable config={config} title={title} data={data} labelKey={labelKey} labelName={labelName} />
        ) : null}
      </div>
    </ChartContext.Provider>
  );
}

/** The chart's numbers as a table only screen readers see. */
function ChartDataTable({
  config,
  title,
  data,
  labelKey,
  labelName,
}: {
  config: ChartConfig;
  title: string;
  data: ReadonlyArray<ChartDatum>;
  labelKey?: string;
  labelName?: string;
}) {
  const first = data[0] ?? {};
  const categoryKey = labelKey ?? Object.keys(first).find((key) => key !== 'fill' && !Object.hasOwn(config, key));
  const seriesKeys = Object.keys(first).filter((key) => key !== categoryKey && key !== 'fill');

  return (
    <table data-slot="chart-data" className="sr-only">
      <caption>{title}</caption>
      <thead>
        <tr>
          {categoryKey ? <th scope="col">{labelName ?? categoryKey}</th> : null}
          {seriesKeys.map((key) => (
            <th key={key} scope="col">
              {config[key]?.label ?? key}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => {
          const category = categoryKey ? row[categoryKey] : undefined;
          return (
            <tr key={index}>
              {categoryKey ? <th scope="row">{findConfig(config, [category])?.item.label ?? formatValue(category)}</th> : null}
              {seriesKeys.map((key) => (
                <td key={key}>{formatValue(row[key])}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Recharts' Tooltip. Pass content={<ChartTooltipContent />}. */
const ChartTooltip = Tooltip;

function ChartTooltipContent({
  active,
  payload,
  label,
  labelFormatter,
  valueFormatter,
  hideLabel = false,
  hideIndicator = false,
  indicator = 'dot',
  nameKey,
  labelKey,
  className,
}: {
  /** Set by Recharts. */
  active?: boolean;
  /** Set by Recharts. */
  payload?: ReadonlyArray<TooltipPayloadEntry>;
  /** Set by Recharts: the category under the pointer. */
  label?: React.ReactNode;
  labelFormatter?: (label: React.ReactNode, payload: ReadonlyArray<TooltipPayloadEntry>) => React.ReactNode;
  /** Format each value, e.g. (value) => `${value} GB`. */
  valueFormatter?: (value: TooltipValueType | undefined, name: string) => React.ReactNode;
  hideLabel?: boolean;
  hideIndicator?: boolean;
  indicator?: 'dot' | 'line';
  /** Row field that names each item (for pies: the slice name). */
  nameKey?: string;
  /** Row field to use as the heading instead of the category. */
  labelKey?: string;
  className?: string;
}) {
  const { config } = useChart();
  if (!active || !payload?.length) return null;

  const items = payload.filter((item) => item.type !== 'none');
  let heading: React.ReactNode = null;
  if (!hideLabel) {
    const firstRow = items[0]?.payload;
    const raw = labelKey && isRecord(firstRow) ? firstRow[labelKey] : label;
    const named = findConfig(config, [raw])?.item.label;
    const text = named ?? (typeof raw === 'string' || typeof raw === 'number' ? raw : label);
    heading = labelFormatter ? labelFormatter(text, items) : text;
  }

  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        'grid min-w-36 gap-2 rounded-card bg-panel px-3.5 py-3 text-[13px] leading-snug text-ink shadow-pop',
        className,
      )}
    >
      {heading !== null && heading !== undefined && heading !== '' ? (
        <div className="font-semibold">{heading}</div>
      ) : null}
      <ul className="grid gap-1.5">
        {items.map((item, index) => {
          const row = isRecord(item.payload) ? item.payload : undefined;
          const dataKey =
            typeof item.dataKey === 'string' || typeof item.dataKey === 'number' ? item.dataKey : undefined;
          const found = findConfig(config, [nameKey ? row?.[nameKey] : undefined, item.name, dataKey]);
          const name = found?.key ?? String(item.name ?? dataKey ?? 'value');
          const color = (typeof row?.fill === 'string' ? row.fill : undefined) ?? item.color ?? item.fill;
          return (
            <li key={`${name}-${index}`} className="flex items-center gap-2">
              {hideIndicator ? null : (
                <span
                  aria-hidden
                  className={cn('shrink-0', indicator === 'dot' ? 'size-2.5 rounded-full' : 'h-3 w-1 rounded-full')}
                  style={{ backgroundColor: color }}
                />
              )}
              <span className="text-soft">{found?.item.label ?? name}</span>
              <span className="ml-auto pl-3 font-semibold tabular-nums">
                {valueFormatter ? valueFormatter(item.value, name) : formatValue(item.value)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Recharts' Legend. Pass content={<ChartLegendContent />}. */
const ChartLegend = Legend;

function ChartLegendContent({
  payload,
  verticalAlign = 'bottom',
  nameKey,
  hideIcon = false,
  className,
}: {
  /** Set by Recharts. */
  payload?: ReadonlyArray<LegendPayload>;
  /** Set by Recharts. */
  verticalAlign?: 'top' | 'middle' | 'bottom';
  /** Row field that names each item (for pies: the slice name). */
  nameKey?: string;
  hideIcon?: boolean;
  className?: string;
}) {
  const { config } = useChart();
  if (!payload?.length) return null;

  return (
    <ul
      data-slot="chart-legend"
      className={cn(
        'flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13px] text-soft',
        verticalAlign === 'top' ? 'pb-3' : 'pt-3',
        className,
      )}
    >
      {payload.map((item, index) => {
        const row = isRecord(item.payload) ? item.payload : undefined;
        const dataKey =
          typeof item.dataKey === 'string' || typeof item.dataKey === 'number' ? item.dataKey : undefined;
        const found = findConfig(config, [nameKey ? row?.[nameKey] : undefined, item.value, dataKey]);
        const name = found?.key ?? String(item.value ?? dataKey ?? '');
        return (
          <li key={`${name}-${index}`} className="flex items-center gap-1.5">
            {hideIcon ? null : (
              <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
            )}
            {found?.item.label ?? name}
          </li>
        );
      })}
    </ul>
  );
}

export {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  chartPalette,
  useChart,
  type ChartConfig,
};
