import type { ReactNode } from 'react';

export interface PlotSeries {
  points: readonly (readonly [number, number])[];
  secondary?: boolean;
  dashed?: boolean;
  label?: string;
}

export interface CurvePlotProps {
  label: string;
  xLabel: string;
  yLabel: string;
  xMin?: number;
  xMax: number;
  yMin?: number;
  yMax: number;
  series: readonly PlotSeries[];
  marker?: { x: number; y: number; text?: string; secondary?: boolean };
  thresholdY?: { y: number; label?: string };
  xTicks?: readonly (readonly [number, string])[];
  yTicks?: readonly (readonly [number, string])[];
}

export function CurvePlotSvg({
  label,
  xLabel,
  yLabel,
  xMin = 0,
  xMax,
  yMin = 0,
  yMax,
  series,
  marker,
  thresholdY,
  xTicks,
  yTicks
}: CurvePlotProps) {
  const xSpan = Math.max(1e-9, xMax - xMin);
  const ySpan = Math.max(1e-9, yMax - yMin);
  const px = (x: number) => 54 + ((x - xMin) / xSpan) * 282;
  const py = (y: number) => 176 - ((Math.max(yMin, Math.min(yMax, y)) - yMin) / ySpan) * 144;

  return (
    <svg viewBox="0 0 360 220" role="img" aria-label={label}>
      {yTicks?.map(([val, txt], i) => {
        const y = py(val);
        return (
          <g key={i}>
            <line x1="54" y1={y} x2="336" y2={y} className="widget-grid" />
            <text x="48" y={y + 4} textAnchor="end" className="visual-sub">
              {txt}
            </text>
          </g>
        );
      })}
      {xTicks?.map(([val, txt], i) => {
        const x = px(val);
        return (
          <g key={i}>
            <line x1={x} y1="32" x2={x} y2="176" className="widget-grid" />
            <text x={x} y="194" textAnchor="middle" className="visual-sub">
              {txt}
            </text>
          </g>
        );
      })}
      <path d="M 54 26 V 176 H 342" className="visual-axis" />
      {thresholdY && (
        <>
          <line x1="54" y1={py(thresholdY.y)} x2="336" y2={py(thresholdY.y)} className="visual-curve" />
          {thresholdY.label && (
            <text x="334" y={py(thresholdY.y) - 6} textAnchor="end" className="visual-sub">
              {thresholdY.label}
            </text>
          )}
        </>
      )}
      {series.map((s, idx) => {
        const pts = s.points.map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join(' ');
        const cls = s.dashed
          ? 'visual-curve'
          : s.secondary
            ? 'widget-plot-line-secondary'
            : 'widget-plot-line';
        return <polyline key={idx} points={pts} className={cls} />;
      })}
      {marker && (
        <g>
          <line x1={px(marker.x)} y1="176" x2={px(marker.x)} y2={py(marker.y)} className="visual-curve" />
          <circle
            cx={px(marker.x)}
            cy={py(marker.y)}
            r="5.5"
            className={marker.secondary ? 'visual-secondary' : 'visual-dot'}
          />
          {marker.text && (
            <text
              x={Math.min(315, Math.max(82, px(marker.x)))}
              y={Math.max(24, py(marker.y) - 10)}
              textAnchor="middle"
              className="visual-label"
            >
              {marker.text}
            </text>
          )}
        </g>
      )}
      <text x="58" y="20" className="visual-sub">
        {yLabel}
      </text>
      <text x="336" y="212" textAnchor="end" className="visual-sub">
        {xLabel}
      </text>
    </svg>
  );
}

export interface BarItem {
  label: string;
  value: number;
  display?: string;
  secondary?: boolean;
  muted?: boolean;
}

export function BarSpectrumSvg({
  label,
  bars,
  min = 0,
  max = 1,
  signed = false
}: {
  label: string;
  bars: readonly BarItem[];
  min?: number;
  max?: number;
  signed?: boolean;
}) {
  const n = Math.max(1, bars.length);
  const plotLeft = 46;
  const plotWidth = 292;
  const slot = plotWidth / n;
  const barWidth = Math.min(52, Math.max(16, slot * 0.62));
  const baseline = signed ? 116 : 168;
  const upHeight = signed ? 78 : 132;
  const span = Math.max(1e-9, max - (signed ? -max : min));
  const scale = signed ? upHeight / Math.max(1e-9, max) : upHeight / span;

  return (
    <svg viewBox="0 0 360 206" role="img" aria-label={label}>
      <path
        d={`M ${plotLeft} 28 V ${signed ? 186 : 168} M ${plotLeft} ${baseline} H 342`}
        className="visual-axis"
      />
      {signed ? (
        <>
          <text x="14" y="42" className="visual-sub">
            +{max}
          </text>
          <text x="26" y={baseline + 4} className="visual-sub">
            0
          </text>
          <text x="14" y="188" className="visual-sub">
            −{max}
          </text>
        </>
      ) : (
        <>
          <text x="40" y="38" textAnchor="end" className="visual-sub">
            {max}
          </text>
          <text x="40" y={baseline + 4} textAnchor="end" className="visual-sub">
            {min}
          </text>
        </>
      )}
      {bars.map((bar, i) => {
        const cx = plotLeft + slot * (i + 0.5);
        const raw = signed ? bar.value : bar.value - min;
        const h = Math.max(2, Math.min(signed ? 82 : upHeight, Math.abs(raw) * scale));
        const y = raw >= 0 ? baseline - h : baseline;
        const cls = bar.muted
          ? 'visual-bar-muted'
          : bar.secondary || bar.value < 0
            ? 'visual-secondary'
            : 'visual-dot';
        return (
          <g key={i}>
            <rect x={cx - barWidth / 2} y={y} width={barWidth} height={h} rx="3" className={cls} />
            <text
              x={cx}
              y={raw >= 0 ? Math.max(22, y - 6) : Math.min(188, y + h + 14)}
              textAnchor="middle"
              className="visual-sub"
            >
              {bar.display ?? bar.value.toFixed(2)}
            </text>
            <text x={cx} y={signed ? 200 : 188} textAnchor="middle" className="visual-label">
              {bar.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export interface CircuitStep {
  type: 'single' | 'cnot' | 'measure';
  wire: number;
  target?: number;
  label?: string;
  active?: boolean;
}

export function CircuitLaneSvg({
  label,
  wires,
  steps,
  outputTags
}: {
  label: string;
  wires: readonly string[];
  steps: readonly CircuitStep[];
  outputTags?: readonly string[];
}) {
  const rowGap = wires.length <= 2 ? 54 : wires.length === 3 ? 42 : 34;
  const top = 36;
  const height = top + (wires.length - 1) * rowGap + 36;
  const left = 64;
  const colStep = steps.length > 0 ? Math.min(54, 224 / Math.max(1, steps.length)) : 54;
  const right = Math.max(304, left + steps.length * colStep + 26);

  return (
    <svg viewBox={`0 0 380 ${height}`} role="img" aria-label={label}>
      {wires.map((name, w) => {
        const y = top + w * rowGap;
        return (
          <g key={w}>
            <text x="12" y={y + 5} className="visual-label">
              {name}
            </text>
            <line x1={left - 8} y1={y} x2={right} y2={y} className="visual-wire" />
            {outputTags?.[w] && (
              <text x={right + 8} y={y + 5} className="visual-label">
                {outputTags[w]}
              </text>
            )}
          </g>
        );
      })}
      {steps.map((step, i) => {
        const x = left + 16 + i * colStep;
        const y1 = top + step.wire * rowGap;
        if (step.type === 'cnot' && step.target !== undefined) {
          const y2 = top + step.target * rowGap;
          return (
            <g key={i}>
              <line x1={x} y1={y1} x2={x} y2={y2} className={step.active ? 'visual-vector' : 'visual-axis'} />
              <circle cx={x} cy={y1} r="5.5" className={step.active ? 'visual-secondary' : 'visual-dot'} />
              <circle cx={x} cy={y2} r="12" className="visual-outline" />
              <path d={`M ${x - 8} ${y2} H ${x + 8} M ${x} ${y2 - 8} V ${y2 + 8}`} className="visual-axis" />
            </g>
          );
        }
        if (step.type === 'measure') {
          return (
            <g key={i}>
              <rect x={x - 14} y={y1 - 14} width="28" height="28" rx="4" className="visual-outline" />
              <path d={`M ${x - 9} ${y1 + 5} A 10 10 0 0 1 ${x + 9} ${y1 + 5}`} className="visual-axis" />
              <line x1={x} y1={y1 + 6} x2={x + 6} y2={y1 - 6} className="visual-vector" />
            </g>
          );
        }
        return (
          <g key={i}>
            <rect
              x={x - 16}
              y={y1 - 15}
              width="32"
              height="30"
              rx="5"
              className={step.active ? 'visual-card-accent' : 'visual-tensor'}
            />
            <text x={x} y={y1 + 5} textAnchor="middle" className="visual-label">
              {step.label ?? 'U'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  label: string;
  highlight?: 'primary' | 'secondary' | 'muted';
}

export interface GraphEdge {
  from: number;
  to: number;
  label?: string;
  active?: boolean;
  dashed?: boolean;
}

export function NetworkGraphSvg({
  label,
  nodes,
  edges,
  height = 200,
  extra
}: {
  label: string;
  nodes: readonly GraphNode[];
  edges: readonly GraphEdge[];
  height?: number;
  extra?: ReactNode;
}) {
  return (
    <svg viewBox={`0 0 360 ${height}`} role="img" aria-label={label}>
      {edges.map((e, i) => {
        const a = nodes[e.from];
        const b = nodes[e.to];
        if (!a || !b) return null;
        const cls = e.active ? 'visual-edge-active' : e.dashed ? 'visual-curve' : 'visual-edge';
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={cls} />
            {e.label && (
              <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 5} textAnchor="middle" className="visual-sub">
                {e.label}
              </text>
            )}
          </g>
        );
      })}
      {extra}
      {nodes.map((node) => {
        const w = Math.max(42, Math.min(118, node.label.length * 8.2 + 18));
        const h = 34;
        const cls =
          node.highlight === 'primary'
            ? 'visual-tensor'
            : node.highlight === 'secondary'
              ? 'visual-card-accent'
              : node.highlight === 'muted'
                ? 'visual-discarded'
                : 'visual-outline';
        return (
          <g key={node.id}>
            <rect x={node.x - w / 2} y={node.y - h / 2} width={w} height={h} rx="17" fill="var(--bg)" />
            <rect x={node.x - w / 2} y={node.y - h / 2} width={w} height={h} rx="17" className={cls} />
            <text x={node.x} y={node.y + 4.5} textAnchor="middle" className="visual-label">
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export interface MatrixCell {
  text: string;
  tone?: 'primary' | 'secondary' | 'muted' | 'none';
}

export function MatrixGridSvg({
  label,
  colHeaders,
  rowHeaders,
  rows
}: {
  label: string;
  colHeaders?: readonly string[];
  rowHeaders?: readonly string[];
  rows: readonly (readonly MatrixCell[])[];
}) {
  const cols = rows[0]?.length ?? 1;
  const rCount = rows.length;
  const left = rowHeaders ? 82 : 20;
  const top = colHeaders ? 34 : 16;
  const cellW = Math.min(54, (340 - left) / cols);
  const cellH = Math.min(34, 180 / Math.max(1, rCount));
  const width = Math.max(320, left + cols * cellW + 18);
  const height = top + rCount * cellH + 14;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {colHeaders?.map((h, c) => (
        <text key={c} x={left + (c + 0.5) * cellW} y={top - 10} textAnchor="middle" className="visual-sub">
          {h}
        </text>
      ))}
      {rows.map((row, r) => (
        <g key={r}>
          {rowHeaders?.[r] && (
            <text x={left - 10} y={top + (r + 0.5) * cellH + 4} textAnchor="end" className="visual-sub">
              {rowHeaders[r]}
            </text>
          )}
          {row.map((cell, c) => {
            const cls =
              cell.tone === 'primary'
                ? 'visual-tensor'
                : cell.tone === 'secondary'
                  ? 'visual-card-accent'
                  : cell.tone === 'muted'
                    ? 'visual-discarded'
                    : 'visual-matrix-cell';
            return (
              <g key={c}>
                <rect
                  x={left + c * cellW + 2}
                  y={top + r * cellH + 2}
                  width={cellW - 4}
                  height={cellH - 4}
                  rx="4"
                  className={cls}
                />
                <text
                  x={left + (c + 0.5) * cellW}
                  y={top + (r + 0.5) * cellH + 5}
                  textAnchor="middle"
                  className="visual-sub"
                >
                  {cell.text}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
