export type Bar = { label: string; value: number };

type Props = {
  data: Bar[];
  yMax: number;
  yTicks: number[];
  /** Axis tick text, e.g. (n) => `£${n}m` */
  tickFormat: (n: number) => string;
  /** Value label above each bar */
  valueFormat: (n: number) => string;
  /** Tooltip text, e.g. (n) => `£${n}m revenue` */
  tooltipFormat: (n: number) => string;
  /** Optional dashed benchmark line */
  reference?: { value: number; label: string };
  ariaLabel: string;
  barMaxWidth?: number;
};

const W = 600;
const H = 220;
const L = 52;
const R = 14;
const T = 22;
const B = 34;

export default function BarChart({
  data,
  yMax,
  yTicks,
  tickFormat,
  valueFormat,
  tooltipFormat,
  reference,
  ariaLabel,
  barMaxWidth = 96,
}: Props) {
  const iw = W - L - R;
  const ih = H - T - B;
  const y = (v: number) => T + ih * (1 - v / yMax);
  const slot = iw / data.length;
  const bw = Math.min(barMaxWidth, slot - 26);

  return (
    <svg className="viz" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel}>
      {yTicks.map((t) => (
        <g key={t}>
          <line className="v-grid" x1={L} y1={y(t)} x2={W - R} y2={y(t)} />
          <text className="v-tick" x={L - 8} y={y(t) + 3.5} textAnchor="end">
            {tickFormat(t)}
          </text>
        </g>
      ))}

      {data.map((d, i) => {
        const cx = L + slot * (i + 0.5);
        const top = y(d.value);
        return (
          <g key={d.label}>
            <rect
              className="v-bar"
              x={cx - bw / 2}
              y={top}
              width={bw}
              height={y(0) - top}
              rx={4}
              data-label={d.label}
              data-value={tooltipFormat(d.value)}
            />
            <text className="v-val" x={cx} y={top - 9} textAnchor="middle">
              {valueFormat(d.value)}
            </text>
            <text className="v-tick" x={cx} y={H - 12} textAnchor="middle">
              {d.label}
            </text>
          </g>
        );
      })}

      {reference && (
        <>
          <line className="v-ref" x1={L} y1={y(reference.value)} x2={W - R} y2={y(reference.value)} />
          <text className="v-reflabel" x={W - R} y={y(reference.value) - 7} textAnchor="end">
            {reference.label}
          </text>
        </>
      )}
    </svg>
  );
}
