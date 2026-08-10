/**
 * Kraken's share of GBP-denominated Bitcoin volume, measured against Coinbase.
 * Monthly, Aug 2024 – Jul 2026. Source: Bitcoinity.
 *
 * Sept 2025 – Jan 2026 are absent because Coinbase reported no volume in
 * those months. The line deliberately breaks rather than interpolating
 * across a gap that would invent five data points.
 */

const POINTS: [string, number][] = [
  ["2024-08", 12.9],
  ["2024-09", 15.7],
  ["2024-10", 16.1],
  ["2024-11", 12.5],
  ["2024-12", 13.3],
  ["2025-01", 11.7],
  ["2025-02", 13.7],
  ["2025-03", 13.1],
  ["2025-04", 12.0],
  ["2025-05", 13.9],
  ["2025-06", 21.9],
  ["2025-07", 19.0],
  ["2025-08", 20.2],
  ["2026-02", 16.1],
  ["2026-03", 15.0],
  ["2026-04", 16.6],
  ["2026-05", 22.0],
  ["2026-06", 23.1],
  ["2026-07", 20.7],
];

const W = 600;
const H = 240;
const L = 46;
const R = 14;
const T = 16;
const B = 34;
const X_MAX = 23; // months from 2024-08 to 2026-07
const Y_MAX = 25;

const monthIndex = (label: string) => {
  const [y, m] = label.split("-").map(Number);
  return (y - 2024) * 12 + (m - 8);
};

export default function GbpShareChart() {
  const iw = W - L - R;
  const ih = H - T - B;
  const x = (i: number) => L + (iw * i) / X_MAX;
  const y = (v: number) => T + ih * (1 - v / Y_MAX);

  // split into contiguous runs so the reporting gap stays a gap
  const runs: { i: number; v: number }[][] = [];
  let current: { i: number; v: number }[] = [];
  let prev: number | null = null;
  for (const [label, value] of POINTS) {
    const i = monthIndex(label);
    if (prev !== null && i !== prev + 1) {
      runs.push(current);
      current = [];
    }
    current.push({ i, v: value });
    prev = i;
  }
  runs.push(current);

  const first = POINTS[0];
  const last = POINTS[POINTS.length - 1];

  return (
    <svg
      className="viz"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Kraken share of GBP-denominated Bitcoin volume against Coinbase, rising from 12.9% in August 2024 to 20.7% in July 2026"
    >
      {[0, 5, 10, 15, 20, 25].map((t) => (
        <g key={t}>
          <line className="v-grid" x1={L} y1={y(t)} x2={W - R} y2={y(t)} />
          <text className="v-tick" x={L - 8} y={y(t) + 3.5} textAnchor="end">
            {t}%
          </text>
        </g>
      ))}

      {runs.map((run, n) => {
        const d = run.map((p, k) => `${k === 0 ? "M" : "L"}${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
        const area = `${d} L${x(run[run.length - 1].i).toFixed(1)},${y(0).toFixed(1)} L${x(run[0].i).toFixed(1)},${y(0).toFixed(1)} Z`;
        return (
          <g key={n}>
            <path className="v-area" d={area} />
            <path className="v-line" d={d} />
          </g>
        );
      })}

      {[first, last].map(([label, value]) => (
        <circle key={label} className="v-dot" cx={x(monthIndex(label))} cy={y(value)} r={4.5} />
      ))}
      <text className="v-val" x={x(monthIndex(first[0])) + 9} y={y(first[1]) - 9}>
        {first[1]}%
      </text>
      <text className="v-val" x={x(monthIndex(last[0]))} y={y(last[1]) - 12} textAnchor="end">
        {last[1]}%
      </text>

      {(
        [
          ["2024-08", "Aug 2024", "start"],
          ["2025-08", "Aug 2025", "middle"],
          ["2026-07", "Jul 2026", "end"],
        ] as const
      ).map(([key, text, anchor]) => (
        <text key={key} className="v-tick" x={x(monthIndex(key))} y={H - 12} textAnchor={anchor}>
          {text}
        </text>
      ))}

      {POINTS.map(([label, value]) => (
        <rect
          key={label}
          className="v-hit"
          x={x(monthIndex(label)) - 9}
          y={T}
          width={18}
          height={ih}
          data-label={label}
          data-value={`${value}%`}
        />
      ))}
    </svg>
  );
}
