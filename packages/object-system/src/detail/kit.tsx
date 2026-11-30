import React from 'react';
import type { ColorPalette } from '@papercraft/project-schema';

/**
 * Detailed paper-craft object kit.
 *
 * Every object is drawn inside a 200 x 200 art box centred on the origin
 * (x: -100..100, y: -100..100, negative y is up). Objects are composed from
 * the primitives below so silhouettes stay consistent: flat cut-paper fills,
 * a darker thickness layer underneath, a hairline cut edge and a light rim.
 */

export interface ArtProps {
  palette: ColorPalette;
}
export type ObjectArt = React.FC<ArtProps>;

/* ------------------------------------------------------------------ */
/* Colour utilities                                                    */
/* ------------------------------------------------------------------ */

function parseHex(color: string): [number, number, number] {
  const value = color.trim();
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value);
  if (short) {
    return [
      parseInt(short[1] + short[1], 16),
      parseInt(short[2] + short[2], 16),
      parseInt(short[3] + short[3], 16),
    ];
  }
  const full = /^#([0-9a-f]{6})$/i.exec(value);
  if (full) {
    const n = parseInt(full[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return [140, 125, 105];
}

function toHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
}

/** amount < 0 darkens toward ink, amount > 0 lightens toward paper white. */
export function shade(color: string, amount: number): string {
  const [r, g, b] = parseHex(color);
  const t = Math.max(-1, Math.min(1, amount));
  const target = t < 0 ? [24, 18, 13] : [255, 249, 238];
  const k = Math.abs(t);
  return toHex(
    r + (target[0] - r) * k,
    g + (target[1] - g) * k,
    b + (target[2] - b) * k,
  );
}

export function withAlpha(color: string, alpha: number): string {
  const [r, g, b] = parseHex(color);
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = parseHex(a);
  const [r2, g2, b2] = parseHex(b);
  const k = Math.max(0, Math.min(1, t));
  return toHex(r1 + (r2 - r1) * k, g1 + (g2 - g1) * k, b1 + (b2 - b1) * k);
}

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */

export function rectPath(x: number, y: number, w: number, h: number, r = 0): string {
  const left = x - w / 2;
  const top = y - h / 2;
  if (r <= 0) {
    return `M ${left} ${top} H ${left + w} V ${top + h} H ${left} Z`;
  }
  const rr = Math.min(r, w / 2, h / 2);
  return [
    `M ${left + rr} ${top}`,
    `H ${left + w - rr}`,
    `A ${rr} ${rr} 0 0 1 ${left + w} ${top + rr}`,
    `V ${top + h - rr}`,
    `A ${rr} ${rr} 0 0 1 ${left + w - rr} ${top + h}`,
    `H ${left + rr}`,
    `A ${rr} ${rr} 0 0 1 ${left} ${top + h - rr}`,
    `V ${top + rr}`,
    `A ${rr} ${rr} 0 0 1 ${left + rr} ${top} Z`,
  ].join(' ');
}

export function polyPath(points: Array<[number, number]>): string {
  return `M ${points.map(([px, py]) => `${px.toFixed(2)} ${py.toFixed(2)}`).join(' L ')} Z`;
}

/** Rounded arch: x/y is the bottom-left corner, height includes the round top. */
export function archPath(x: number, y: number, w: number, h: number): string {
  const r = w / 2;
  const shoulder = Math.min(y - h + r, y - 1);
  return `M ${x} ${y} L ${x} ${shoulder} A ${r} ${r} 0 0 1 ${x + w} ${shoulder} L ${x + w} ${y} Z`;
}

/* ------------------------------------------------------------------ */
/* Core cut-paper piece                                                */
/* ------------------------------------------------------------------ */

export const Piece: React.FC<{
  d: string;
  fill: string;
  depth?: number;
  edge?: string;
  edgeWidth?: number;
  opacity?: number;
  rim?: boolean;
}> = ({ d, fill, depth = 3, edge, edgeWidth = 0.9, opacity = 1, rim = true }) => (
  <g opacity={opacity}>
    {depth > 0 && (
      <path
        d={d}
        transform={`translate(${(depth * 0.3).toFixed(2)}, ${depth.toFixed(2)})`}
        fill={shade(fill, -0.55)}
        opacity={0.42}
      />
    )}
    <path d={d} fill={fill} />
    {rim && (
      <path
        d={d}
        fill="none"
        stroke={shade(fill, 0.42)}
        strokeWidth={0.9}
        opacity={0.5}
        strokeLinejoin="round"
      />
    )}
    <path
      d={d}
      fill="none"
      stroke={edge ?? withAlpha(shade(fill, -0.7), 0.55)}
      strokeWidth={edgeWidth}
      strokeLinejoin="round"
    />
  </g>
);

/** Soft contact shadow on the ground plane. */
export const Ground: React.FC<{ p: ColorPalette; x?: number; y?: number; rx?: number; ry?: number; opacity?: number }> = ({
  p,
  x = 0,
  y = 92,
  rx = 62,
  ry = 8,
  opacity = 0.16,
}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={p.inkPrimary} opacity={opacity} />;

/* ------------------------------------------------------------------ */
/* Masonry and walls                                                   */
/* ------------------------------------------------------------------ */

export const BrickWall: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  rows?: number;
  radius?: number;
  depth?: number;
}> = ({ p, x, y, w, h, fill, rows = 9, radius = 1, depth = 4 }) => {
  const tone = fill ?? p.paperWarm;
  const mortar = withAlpha(shade(tone, -0.45), 0.45);
  const rowH = h / rows;
  const left = x - w / 2;
  const top = y - h / 2;
  const joints: React.ReactNode[] = [];
  for (let r = 1; r < rows; r++) {
    const ly = top + rowH * r;
    joints.push(<line key={`h${r}`} x1={left} y1={ly} x2={left + w} y2={ly} stroke={mortar} strokeWidth={0.7} />);
    const cols = r % 2 === 0 ? 5 : 4;
    for (let c = 1; c < cols; c++) {
      const lx = left + (w / cols) * c + (r % 2 === 0 ? 0 : w / (cols * 2));
      if (lx < left + 1 || lx > left + w - 1) continue;
      joints.push(
        <line
          key={`v${r}-${c}`}
          x1={lx}
          y1={ly}
          x2={lx}
          y2={Math.min(ly + rowH, top + h)}
          stroke={mortar}
          strokeWidth={0.7}
        />,
      );
    }
  }
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, radius)} fill={tone} depth={depth} />
      <g clipPath={`url(#brick-${Math.round(x)}-${Math.round(y)}-${Math.round(w)}-${Math.round(h)})`} opacity={0.9}>
        {joints}
      </g>
      <path d={rectPath(x, y, w, h, radius)} fill="none" stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={1} />
    </g>
  );
};

export const StoneWall: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  rows?: number;
  depth?: number;
}> = ({ p, x, y, w, h, fill, rows = 5, depth = 4 }) => {
  const tone = fill ?? p.paperWarm;
  const line = withAlpha(shade(tone, -0.4), 0.4);
  const left = x - w / 2;
  const top = y - h / 2;
  const rowH = h / rows;
  const stones: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    let cursor = left + (r % 2 === 0 ? 0 : w * 0.08);
    const ly = top + rowH * r;
    while (cursor < left + w - 2) {
      const sw = Math.min(w * (0.18 + ((r * 7 + stones.length * 3) % 5) * 0.035), left + w - cursor);
      stones.push(
        <rect
          key={`s${r}-${cursor.toFixed(1)}`}
          x={cursor + 0.6}
          y={ly + 0.6}
          width={Math.max(0, sw - 1.2)}
          height={Math.max(0, rowH - 1.2)}
          rx={1.5}
          fill={shade(tone, r % 2 === 0 ? 0.06 : -0.05)}
          opacity={0.5}
        />,
      );
      cursor += sw;
    }
  }
  return (
    <g>
      <Piece d={rectPath(x, y, w, h)} fill={tone} depth={depth} />
      <g opacity={0.75}>{stones}</g>
      <path d={rectPath(x, y, w, h)} fill="none" stroke={line} strokeWidth={1} />
    </g>
  );
};

export const SidingWall: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  step?: number;
  depth?: number;
}> = ({ p, x, y, w, h, fill, step = 7, depth = 4 }) => {
  const tone = fill ?? p.paperWarm;
  const left = x - w / 2;
  const top = y - h / 2;
  const lines: React.ReactNode[] = [];
  for (let ly = top + step; ly < top + h; ly += step) {
    lines.push(<line key={ly} x1={left} y1={ly} x2={left + w} y2={ly} stroke={withAlpha(shade(tone, -0.4), 0.4)} strokeWidth={0.8} />);
  }
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, 1)} fill={tone} depth={depth} />
      {lines}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Roofs                                                               */
/* ------------------------------------------------------------------ */

export const GableRoof: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  shingles?: boolean;
  depth?: number;
}> = ({ p, x, y, w, h, fill, shingles = true, depth = 5 }) => {
  const tone = fill ?? p.accentPrimary;
  const apexY = y - h / 2;
  const eaveY = y + h / 2;
  const d = polyPath([
    [x - w / 2, eaveY],
    [x, apexY],
    [x + w / 2, eaveY],
  ]);
  const rows: React.ReactNode[] = [];
  if (shingles) {
    const courses = Math.max(3, Math.round(h / 9));
    for (let i = 1; i < courses; i++) {
      const t = i / courses;
      const hw = (w / 2) * t;
      const ly = apexY + h * t;
      rows.push(<line key={`r${i}`} x1={x - hw} y1={ly} x2={x + hw} y2={ly} stroke={withAlpha(shade(tone, -0.45), 0.42)} strokeWidth={0.8} />);
      const ticks = Math.max(2, Math.round(hw / 7));
      for (let j = 1; j < ticks; j++) {
        const tx = x - hw + (hw * 2 * j) / ticks;
        rows.push(<line key={`t${i}-${j}`} x1={tx} y1={ly} x2={tx} y2={Math.min(ly + h / courses, eaveY)} stroke={withAlpha(shade(tone, -0.4), 0.28)} strokeWidth={0.7} />);
      }
    }
  }
  return (
    <g>
      <Piece d={d} fill={tone} depth={depth} />
      <g opacity={0.85}>{rows}</g>
      <path d={`M ${x} ${apexY} L ${x} ${eaveY}`} stroke={withAlpha(shade(tone, -0.5), 0.3)} strokeWidth={1} />
      <path d={`M ${x - w / 2 - 3} ${eaveY + 1.5} H ${x + w / 2 + 3}`} stroke={shade(tone, -0.55)} strokeWidth={3} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

export const HipRoof: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  ridge?: number;
  fill?: string;
  depth?: number;
}> = ({ p, x, y, w, h, ridge = 0.45, fill, depth = 5 }) => {
  const tone = fill ?? p.accentPrimary;
  const topW = w * ridge;
  const d = polyPath([
    [x - w / 2, y + h / 2],
    [x - topW / 2, y - h / 2],
    [x + topW / 2, y - h / 2],
    [x + w / 2, y + h / 2],
  ]);
  return (
    <g>
      <Piece d={d} fill={tone} depth={depth} />
      <line x1={x - topW / 2} y1={y - h / 2 + 2} x2={x + topW / 2} y2={y - h / 2 + 2} stroke={withAlpha(shade(tone, 0.4), 0.6)} strokeWidth={1.4} />
      <line x1={x - w / 2 - 3} y1={y + h / 2 + 1.5} x2={x + w / 2 + 3} y2={y + h / 2 + 1.5} stroke={shade(tone, -0.55)} strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

export const ConeRoof: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  depth?: number;
}> = ({ p, x, y, w, h, fill, depth = 5 }) => {
  const tone = fill ?? p.accentPrimary;
  const d = `M ${x - w / 2} ${y + h / 2} Q ${x - w * 0.18} ${y - h * 0.05} ${x} ${y - h / 2} Q ${x + w * 0.18} ${y - h * 0.05} ${x + w / 2} ${y + h / 2} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={depth} />
      {[0.25, 0.5, 0.75].map((t) => (
        <path
          key={t}
          d={`M ${x - (w / 2) * (1 - t)} ${y + h / 2 - h * t} Q ${x} ${y + h / 2 - h * t - 3} ${x + (w / 2) * (1 - t)} ${y + h / 2 - h * t}`}
          fill="none"
          stroke={withAlpha(shade(tone, -0.4), 0.35)}
          strokeWidth={0.8}
        />
      ))}
    </g>
  );
};

export const DomeRoof: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  ribs?: boolean;
  depth?: number;
}> = ({ p, x, y, w, h, fill, ribs = true, depth = 5 }) => {
  const tone = fill ?? p.accentSecondary;
  const d = `M ${x - w / 2} ${y + h / 2} A ${w / 2} ${h} 0 0 1 ${x + w / 2} ${y + h / 2} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={depth} />
      {ribs &&
        [-0.62, -0.3, 0, 0.3, 0.62].map((k) => (
          <path
            key={k}
            d={`M ${x + k * (w / 2)} ${y + h / 2} Q ${x + k * (w / 2) * 0.7} ${y - h * 0.45} ${x} ${y - h / 2 + 1}`}
            fill="none"
            stroke={withAlpha(shade(tone, -0.35), 0.3)}
            strokeWidth={0.8}
          />
        ))}
    </g>
  );
};

export const ThatchRoof: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  depth?: number;
}> = ({ p, x, y, w, h, fill, depth = 5 }) => {
  const tone = fill ?? p.goldHighlight;
  const apexY = y - h / 2;
  const eaveY = y + h / 2;
  const strands: React.ReactNode[] = [];
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const sx = x - w / 2 + w * t;
    const sy = apexY + (1 - Math.abs(t - 0.5) * 2) * h;
    strands.push(<line key={i} x1={sx} y1={sy} x2={sx + 1.5} y2={Math.min(eaveY + 4, sy + 16)} stroke={withAlpha(shade(tone, -0.4), 0.4)} strokeWidth={1.1} />);
  }
  return (
    <g>
      <Piece d={polyPath([[x - w / 2, eaveY], [x, apexY], [x + w / 2, eaveY]])} fill={tone} depth={depth} />
      <g opacity={0.75}>{strands}</g>
      <path d={`M ${x - w / 2 - 2} ${eaveY} Q ${x} ${eaveY + 6} ${x + w / 2 + 2} ${eaveY}`} fill="none" stroke={shade(tone, -0.5)} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

export const PagodaRoof: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  depth?: number;
}> = ({ p, x, y, w, h, fill, depth = 5 }) => {
  const tone = fill ?? p.accentPrimary;
  const eaveY = y + h / 2;
  const d = `M ${x - w / 2} ${eaveY - 6} Q ${x - w / 4} ${eaveY + 1} ${x - w / 2 + 4} ${eaveY + 3} L ${x} ${y - h / 2} L ${x + w / 2 - 4} ${eaveY + 3} Q ${x + w / 4} ${eaveY + 1} ${x + w / 2} ${eaveY - 6} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={depth} />
      {[0.3, 0.55, 0.8].map((t) => (
        <path
          key={t}
          d={`M ${x - (w / 2) * (1 - t)} ${eaveY - h * t} L ${x} ${y - h / 2 + h * t * 0.2} L ${x + (w / 2) * (1 - t)} ${eaveY - h * t}`}
          fill="none"
          stroke={withAlpha(shade(tone, -0.4), 0.32)}
          strokeWidth={0.8}
        />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Openings and facade detail                                          */
/* ------------------------------------------------------------------ */

export const Window: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  arch?: boolean;
  mullions?: number;
  glow?: boolean;
  frame?: string;
  depth?: number;
}> = ({ p, x, y, w, h, arch = false, mullions = 2, glow = false, frame, depth = 2 }) => {
  const trim = frame ?? p.paperBase;
  const glass = glow ? p.goldHighlight : p.skyTop;
  const outer = arch ? archPath(x - w / 2, y + h / 2, w, h) : rectPath(x, y, w, h, 1);
  const insetW = Math.max(2, w - 5);
  const insetH = Math.max(2, h - 5);
  const inner = arch ? archPath(x - insetW / 2, y + insetH / 2, insetW, insetH) : rectPath(x, y, insetW, insetH, 0.5);
  return (
    <g>
      <Piece d={outer} fill={trim} depth={depth} edge={withAlpha(shade(trim, -0.6), 0.5)} />
      <path d={inner} fill={glass} opacity={glow ? 0.95 : 0.9} />
      <path d={inner} fill="none" stroke={withAlpha(shade(glass, -0.5), 0.4)} strokeWidth={0.7} />
      {Array.from({ length: Math.max(0, mullions - 1) }, (_, i) => {
        const mx = x - insetW / 2 + (insetW * (i + 1)) / mullions;
        return <line key={`m${i}`} x1={mx} y1={y - insetH / 2} x2={mx} y2={y + insetH / 2} stroke={trim} strokeWidth={1.2} />;
      })}
      <line x1={x - insetW / 2} y1={y} x2={x + insetW / 2} y2={y} stroke={trim} strokeWidth={1.1} />
      <rect x={x - w / 2 - 2} y={y + h / 2 + 1} width={w + 4} height={2.6} rx={1} fill={shade(trim, -0.25)} />
    </g>
  );
};

export const Door: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  arch?: boolean;
  fill?: string;
  panels?: number;
  depth?: number;
}> = ({ p, x, y, w, h, arch = false, fill, panels = 2, depth = 3 }) => {
  const tone = fill ?? p.paperDark;
  const d = arch ? archPath(x - w / 2, y + h / 2, w, h) : rectPath(x, y, w, h, 1.5);
  const innerW = w - 6;
  const innerH = h - 6;
  return (
    <g>
      <Piece d={d} fill={tone} depth={depth} />
      {Array.from({ length: panels }, (_, i) => {
        const ph = innerH / panels - 2;
        const py = y - innerH / 2 + (innerH / panels) * (i + 0.5);
        return (
          <rect
            key={i}
            x={x - innerW / 2}
            y={py - ph / 2}
            width={innerW}
            height={ph}
            rx={1}
            fill={shade(tone, 0.1)}
            stroke={withAlpha(shade(tone, -0.45), 0.5)}
            strokeWidth={0.8}
          />
        );
      })}
      <circle cx={x + w / 2 - 4} cy={y + 1} r={1.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.5} />
    </g>
  );
};

export const ArchRow: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  bays: number;
  fill?: string;
  recess?: string;
  depth?: number;
}> = ({ p, x, y, w, h, bays, fill, recess, depth = 2 }) => {
  const tone = fill ?? p.paperWarm;
  const dark = recess ?? p.inkSecondary;
  const bayW = w / bays;
  return (
    <g>
      {Array.from({ length: bays }, (_, i) => {
        const cx = x - w / 2 + bayW * (i + 0.5);
        const aw = bayW * 0.62;
        return (
          <g key={i}>
            <path d={archPath(cx - aw / 2, y + h / 2, aw, h)} fill={dark} opacity={0.82} />
            <path d={archPath(cx - aw / 2, y + h / 2, aw, h)} fill="none" stroke={shade(tone, -0.3)} strokeWidth={1.6} />
          </g>
        );
      })}
      <rect x={x - w / 2} y={y + h / 2 - 3} width={w} height={3.4} fill={tone} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.6} />
    </g>
  );
};

export const Column: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
}> = ({ p, x, y, w, h, fill }) => {
  const tone = fill ?? p.paperBase;
  const top = y - h / 2;
  const bottom = y + h / 2;
  return (
    <g>
      <rect x={x - w * 0.62} y={top} width={w * 1.24} height={3.4} rx={1} fill={shade(tone, -0.12)} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.6} />
      <rect x={x - w * 0.7} y={bottom - 4} width={w * 1.4} height={4.4} rx={1} fill={shade(tone, -0.12)} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.6} />
      <rect x={x - w / 2} y={top + 3} width={w} height={h - 7.5} fill={tone} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.7} />
      {[-0.22, 0, 0.22].map((k) => (
        <line key={k} x1={x + k * w} y1={top + 5} x2={x + k * w} y2={bottom - 6} stroke={withAlpha(shade(tone, -0.35), 0.35)} strokeWidth={0.8} />
      ))}
    </g>
  );
};

export const Chimney: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
}> = ({ p, x, y, w, h, fill }) => {
  const tone = fill ?? p.accentPrimary;
  const rows = Math.max(3, Math.round(h / 12));
  return (
    <g>
      <Piece d={polyPath([[x - w / 2, y + h / 2], [x - w * 0.4, y - h / 2], [x + w * 0.4, y - h / 2], [x + w / 2, y + h / 2]])} fill={tone} depth={3} />
      {Array.from({ length: rows }, (_, i) => {
        const t = (i + 1) / (rows + 1);
        const ly = y - h / 2 + h * t;
        return <line key={i} x1={x - w * 0.45} y1={ly} x2={x + w * 0.45} y2={ly} stroke={withAlpha(shade(tone, -0.45), 0.4)} strokeWidth={0.7} />;
      })}
      <rect x={x - w * 0.52} y={y - h / 2 - 2} width={w * 1.04} height={4} rx={1} fill={shade(tone, -0.2)} stroke={withAlpha(shade(tone, -0.6), 0.5)} strokeWidth={0.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Mechanical parts                                                    */
/* ------------------------------------------------------------------ */

export const Gear: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  r: number;
  teeth?: number;
  fill?: string;
  hub?: boolean;
  spokes?: number;
}> = ({ p, x, y, r, teeth = 12, fill, hub = true, spokes = 0 }) => {
  const tone = fill ?? p.goldHighlight;
  const step = (Math.PI * 2) / teeth;
  const outer = r;
  const root = r * 0.78;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    for (const [ang, rad] of [
      [a, root],
      [a + step * 0.2, outer],
      [a + step * 0.5, outer],
      [a + step * 0.7, root],
    ] as Array<[number, number]>) {
      pts.push(`${(x + Math.cos(ang) * rad).toFixed(2)} ${(y + Math.sin(ang) * rad).toFixed(2)}`);
    }
  }
  const d = `M ${pts.join(' L ')} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={2.5} />
      <circle cx={x} cy={y} r={root * 0.66} fill={shade(tone, -0.12)} stroke={withAlpha(shade(tone, -0.5), 0.5)} strokeWidth={0.8} />
      {spokes > 0 &&
        Array.from({ length: spokes }, (_, i) => {
          const a = (i / spokes) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x + Math.cos(a) * root * 0.6}
              y2={y + Math.sin(a) * root * 0.6}
              stroke={shade(tone, -0.3)}
              strokeWidth={1.4}
            />
          );
        })}
      {hub && <circle cx={x} cy={y} r={r * 0.16} fill={shade(tone, -0.3)} stroke={withAlpha(shade(tone, -0.7), 0.5)} strokeWidth={0.6} />}
      {hub && <circle cx={x} cy={y} r={r * 0.07} fill={p.inkPrimary} opacity={0.6} />}
      {Array.from({ length: 4 }, (_, i) => {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        return <circle key={`b${i}`} cx={x + Math.cos(a) * root * 0.45} cy={y + Math.sin(a) * root * 0.45} r={r * 0.035} fill={shade(tone, -0.4)} />;
      })}
    </g>
  );
};

export const SpokedWheel: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  r: number;
  spokes?: number;
  tire?: string;
  rim?: string;
}> = ({ p, x, y, r, spokes = 8, tire, rim }) => {
  const tireTone = tire ?? p.inkPrimary;
  const rimTone = rim ?? p.paperDark;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={tireTone} strokeWidth={r * 0.14} opacity={0.9} />
      <circle cx={x} cy={y} r={r * 0.86} fill="none" stroke={rimTone} strokeWidth={r * 0.1} />
      {Array.from({ length: spokes }, (_, i) => {
        const a = (i / spokes) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={x + Math.cos(a) * r * 0.16}
            y1={y + Math.sin(a) * r * 0.16}
            x2={x + Math.cos(a) * r * 0.8}
            y2={y + Math.sin(a) * r * 0.8}
            stroke={rimTone}
            strokeWidth={Math.max(1, r * 0.055)}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={x} cy={y} r={r * 0.2} fill={shade(rimTone, -0.15)} stroke={shade(rimTone, -0.5)} strokeWidth={0.8} />
      <circle cx={x} cy={y} r={r * 0.07} fill={p.inkPrimary} opacity={0.7} />
    </g>
  );
};

export const ClockDial: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  r: number;
  hands?: [number, number];
  face?: string;
  ring?: string;
}> = ({ p, x, y, r, hands = [10, 2], face, ring }) => {
  const faceTone = face ?? p.paperBase;
  const ringTone = ring ?? p.paperDark;
  const angle = (h: number) => ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={ringTone} stroke={shade(ringTone, -0.4)} strokeWidth={1} />
      <circle cx={x} cy={y} r={r * 0.86} fill={faceTone} stroke={withAlpha(shade(faceTone, -0.5), 0.45)} strokeWidth={0.8} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const long = i % 3 === 0;
        return (
          <line
            key={i}
            x1={x + Math.cos(a) * r * (long ? 0.62 : 0.7)}
            y1={y + Math.sin(a) * r * (long ? 0.62 : 0.7)}
            x2={x + Math.cos(a) * r * 0.78}
            y2={y + Math.sin(a) * r * 0.78}
            stroke={p.inkPrimary}
            strokeWidth={long ? 1.6 : 0.9}
            opacity={0.8}
          />
        );
      })}
      <line x1={x} y1={y} x2={x + Math.cos(angle(hands[0])) * r * 0.46} y2={y + Math.sin(angle(hands[0])) * r * 0.46} stroke={p.inkPrimary} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.cos(angle(hands[1])) * r * 0.66} y2={y + Math.sin(angle(hands[1])) * r * 0.66} stroke={p.inkPrimary} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={Math.max(1.4, r * 0.07)} fill={p.inkPrimary} />
    </g>
  );
};

export const Gauge: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  r: number;
  value?: number;
  face?: string;
}> = ({ p, x, y, r, value = 0.62, face }) => {
  const faceTone = face ?? p.paperBase;
  const start = Math.PI * 0.8;
  const sweep = Math.PI * 1.4;
  const a = start + sweep * Math.max(0, Math.min(1, value));
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={1.2} />
      <circle cx={x} cy={y} r={r * 0.82} fill={faceTone} stroke={withAlpha(shade(faceTone, -0.45), 0.4)} strokeWidth={0.7} />
      {Array.from({ length: 9 }, (_, i) => {
        const ta = start + (sweep * i) / 8;
        return (
          <line
            key={i}
            x1={x + Math.cos(ta) * r * 0.6}
            y1={y + Math.sin(ta) * r * 0.6}
            x2={x + Math.cos(ta) * r * 0.74}
            y2={y + Math.sin(ta) * r * 0.74}
            stroke={p.inkPrimary}
            strokeWidth={i % 2 === 0 ? 1.3 : 0.7}
            opacity={0.8}
          />
        );
      })}
      <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.62} y2={y + Math.sin(a) * r * 0.62} stroke={p.accentPrimary} strokeWidth={2} strokeLinecap="round" />
      <circle cx={x} cy={y} r={r * 0.08} fill={p.inkPrimary} />
    </g>
  );
};

export const Pipe: React.FC<{
  p: ColorPalette;
  points: Array<[number, number]>;
  width?: number;
  fill?: string;
}> = ({ p, points, width = 7, fill }) => {
  const tone = fill ?? p.accentSecondary;
  const d = `M ${points.map(([px, py]) => `${px} ${py}`).join(' L ')}`;
  return (
    <g>
      <path d={d} fill="none" stroke={shade(tone, -0.45)} strokeWidth={width + 3} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
      <path d={d} fill="none" stroke={tone} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={withAlpha(shade(tone, 0.4), 0.6)} strokeWidth={width * 0.28} strokeLinecap="round" strokeLinejoin="round" />
      {points.map(([px, py], i) => (
        <rect key={i} x={px - width * 0.8} y={py - width * 0.8} width={width * 1.6} height={width * 1.6} rx={1.5} fill={shade(tone, -0.15)} stroke={withAlpha(shade(tone, -0.6), 0.5)} strokeWidth={0.7} />
      ))}
    </g>
  );
};

export const Boiler: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  rivets?: boolean;
}> = ({ p, x, y, w, h, fill, rivets = true }) => {
  const tone = fill ?? p.accentSecondary;
  const left = x - w / 2;
  const top = y - h / 2;
  const rivetRow = (ry: number) =>
    Array.from({ length: Math.max(3, Math.round(w / 9)) }, (_, i) => (
      <circle key={`${ry}-${i}`} cx={left + 5 + (i * (w - 10)) / Math.max(1, Math.round(w / 9) - 1)} cy={ry} r={1.3} fill={withAlpha(shade(tone, -0.5), 0.55)} />
    ));
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, Math.min(8, h / 2))} fill={tone} depth={4} />
      <rect x={left + 4} y={top + 4} width={w - 8} height={h - 8} rx={Math.min(6, h / 2 - 3)} fill="none" stroke={withAlpha(shade(tone, 0.3), 0.35)} strokeWidth={0.9} />
      {rivets && (
        <g opacity={0.7}>
          {rivetRow(top + 8)}
          {rivetRow(y)}
          {rivetRow(top + h - 8)}
        </g>
      )}
    </g>
  );
};

export const Funnel: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  bands?: number;
}> = ({ p, x, y, w, h, fill, bands = 3 }) => {
  const tone = fill ?? p.accentPrimary;
  const topW = w * 0.62;
  const d = polyPath([
    [x - w / 2, y + h / 2],
    [x - topW / 2, y - h / 2],
    [x + topW / 2, y - h / 2],
    [x + w / 2, y + h / 2],
  ]);
  return (
    <g>
      <Piece d={d} fill={tone} depth={3} />
      {Array.from({ length: bands }, (_, i) => {
        const t = (i + 1) / (bands + 1);
        const ly = y - h / 2 + h * t;
        const hw = (topW + (w - topW) * t) / 2;
        return <line key={i} x1={x - hw} y1={ly} x2={x + hw} y2={ly} stroke={withAlpha(shade(tone, -0.5), 0.45)} strokeWidth={1.2} />;
      })}
      <rect x={x - topW / 2 - 1.5} y={y - h / 2 - 2} width={topW + 3} height={4} rx={1.4} fill={shade(tone, -0.2)} stroke={withAlpha(shade(tone, -0.6), 0.5)} strokeWidth={0.6} />
    </g>
  );
};

export const Smoke: React.FC<{ p: ColorPalette; x: number; y: number; scale?: number; opacity?: number }> = ({
  p,
  x,
  y,
  scale = 1,
  opacity = 0.5,
}) => (
  <g opacity={opacity} fill={p.paperBase}>
    <ellipse cx={x} cy={y} rx={10 * scale} ry={7 * scale} />
    <ellipse cx={x + 7 * scale} cy={y - 8 * scale} rx={7 * scale} ry={5.5 * scale} />
    <ellipse cx={x - 6 * scale} cy={y - 9 * scale} rx={6 * scale} ry={5 * scale} />
    <ellipse cx={x + 2 * scale} cy={y - 16 * scale} rx={5 * scale} ry={4 * scale} />
  </g>
);

/* ------------------------------------------------------------------ */
/* Documents, instruments and small props                              */
/* ------------------------------------------------------------------ */

export const Book: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  open?: boolean;
  bands?: boolean;
}> = ({ p, x, y, w, h, fill, open = false, bands = true }) => {
  const cover = fill ?? p.accentPrimary;
  if (open) {
    return (
      <g>
        <Piece d={polyPath([[x - w / 2, y + h / 2], [x - w / 2, y - h / 2], [x, y - h / 2 + 4], [x, y + h / 2 - 3]])} fill={p.paperBase} depth={2} />
        <Piece d={polyPath([[x + w / 2, y + h / 2], [x + w / 2, y - h / 2], [x, y - h / 2 + 4], [x, y + h / 2 - 3]])} fill={p.paperBase} depth={2} />
        {Array.from({ length: 5 }, (_, i) => {
          const ly = y - h / 2 + 8 + i * ((h - 14) / 5);
          return (
            <g key={i}>
              <line x1={x - w / 2 + 4} y1={ly} x2={x - 4} y2={ly + 3} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.7} />
              <line x1={x + 4} y1={ly + 3} x2={x + w / 2 - 4} y2={ly} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.7} />
            </g>
          );
        })}
        <line x1={x} y1={y - h / 2 + 4} x2={x} y2={y + h / 2 - 3} stroke={withAlpha(shade(cover, -0.4), 0.5)} strokeWidth={1.2} />
      </g>
    );
  }
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, 2)} fill={p.paperBase} depth={4} />
      <rect x={x - w / 2} y={y - h / 2} width={w * 0.16} height={h} fill={shade(cover, -0.15)} />
      <rect x={x - w / 2 + w * 0.18} y={y - h / 2} width={w * 0.82} height={h} fill={cover} stroke={withAlpha(shade(cover, -0.5), 0.4)} strokeWidth={0.8} />
      {bands && (
        <>
          <rect x={x - w / 2 + w * 0.24} y={y - h / 2 + 5} width={w * 0.66} height={2.2} fill={withAlpha(p.goldHighlight, 0.9)} />
          <rect x={x - w / 2 + w * 0.24} y={y + h / 2 - 8} width={w * 0.66} height={2.2} fill={withAlpha(p.goldHighlight, 0.9)} />
        </>
      )}
      <rect x={x + w / 2 - 3} y={y - h / 2 + 1} width={3} height={h - 2} fill={p.paperBase} opacity={0.9} />
      {Array.from({ length: 3 }, (_, i) => (
        <line key={i} x1={x + w / 2 - 2.4} y1={y - h / 2 + 4 + i * ((h - 8) / 3)} x2={x + w / 2 - 0.6} y2={y - h / 2 + 4 + i * ((h - 8) / 3)} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.6} />
      ))}
    </g>
  );
};

export const Sheet: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fold?: number;
  lines?: number;
  tilt?: number;
  fill?: string;
}> = ({ p, x, y, w, h, fold = 14, lines = 6, tilt = 0, fill }) => {
  const tone = fill ?? p.paperBase;
  const left = x - w / 2;
  const top = y - h / 2;
  const d = `M ${left} ${top} H ${left + w - fold} L ${left + w} ${top + fold} V ${top + h} H ${left} Z`;
  const content = (
    <g>
      <Piece d={d} fill={tone} depth={3} />
      <path d={`M ${left + w - fold} ${top} L ${left + w - fold} ${top + fold} L ${left + w} ${top + fold} Z`} fill={shade(tone, -0.22)} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.6} />
      <rect x={left + 8} y={top + 10} width={w * 0.5} height={3} rx={1} fill={withAlpha(p.inkSecondary, 0.65)} />
      {Array.from({ length: lines }, (_, i) => (
        <line
          key={i}
          x1={left + 8}
          y1={top + 21 + i * ((h - 30) / Math.max(1, lines))}
          x2={left + w - 9 - (i === lines - 1 ? w * 0.3 : 0)}
          y2={top + 21 + i * ((h - 30) / Math.max(1, lines))}
          stroke={withAlpha(p.inkSecondary, 0.32)}
          strokeWidth={0.9}
        />
      ))}
    </g>
  );
  return tilt ? <g transform={`rotate(${tilt} ${x} ${y})`}>{content}</g> : content;
};

export const Envelope: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  seal?: boolean;
  fill?: string;
}> = ({ p, x, y, w, h, seal = true, fill }) => {
  const tone = fill ?? p.paperWarm;
  const left = x - w / 2;
  const top = y - h / 2;
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, 1.5)} fill={tone} depth={3} />
      <path d={`M ${left} ${top} L ${x} ${top + h * 0.52} L ${left + w} ${top} `} fill="none" stroke={withAlpha(shade(tone, -0.45), 0.55)} strokeWidth={1.2} />
      <path d={`M ${left} ${top + h} L ${x} ${top + h * 0.46}`} fill="none" stroke={withAlpha(shade(tone, -0.4), 0.35)} strokeWidth={1} />
      <path d={`M ${left + w} ${top + h} L ${x} ${top + h * 0.46}`} fill="none" stroke={withAlpha(shade(tone, -0.4), 0.35)} strokeWidth={1} />
      {seal && (
        <g>
          <circle cx={x} cy={y + h * 0.08} r={Math.min(w, h) * 0.14} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.45)} strokeWidth={1} />
          <circle cx={x} cy={y + h * 0.08} r={Math.min(w, h) * 0.09} fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={0.9} />
        </g>
      )}
    </g>
  );
};

export const Scroll: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
}> = ({ p, x, y, w, h, fill }) => {
  const tone = fill ?? p.paperWarm;
  const roll = h * 0.16;
  return (
    <g>
      <Piece d={rectPath(x, y, w, h - roll, 1)} fill={tone} depth={3} />
      <ellipse cx={x} cy={y - h / 2 + roll * 0.7} rx={w / 2} ry={roll} fill={shade(tone, 0.1)} stroke={withAlpha(shade(tone, -0.5), 0.5)} strokeWidth={0.9} />
      <ellipse cx={x} cy={y + h / 2 - roll * 0.7} rx={w / 2} ry={roll} fill={shade(tone, 0.05)} stroke={withAlpha(shade(tone, -0.5), 0.5)} strokeWidth={0.9} />
      {Array.from({ length: 4 }, (_, i) => (
        <line key={i} x1={x - w * 0.36} y1={y - h * 0.2 + i * (h * 0.13)} x2={x + w * 0.36} y2={y - h * 0.2 + i * (h * 0.13)} stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={0.8} />
      ))}
    </g>
  );
};

export const WaxSeal: React.FC<{ p: ColorPalette; x: number; y: number; r: number; ribbon?: boolean }> = ({
  p,
  x,
  y,
  r,
  ribbon = true,
}) => {
  const tone = p.accentPrimary;
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rad = r * (i % 2 === 0 ? 1 : 0.88);
    pts.push(`${(x + Math.cos(a) * rad).toFixed(2)} ${(y + Math.sin(a) * rad).toFixed(2)}`);
  }
  return (
    <g>
      {ribbon && (
        <>
          <path d={`M ${x - r * 0.5} ${y + r * 0.6} L ${x - r * 1.5} ${y + r * 2.2} L ${x - r * 0.7} ${y + r * 1.9} L ${x - r * 0.9} ${y + r * 2.6} L ${x + r * 0.2} ${y + r * 1.2} Z`} fill={p.accentSecondary} opacity={0.9} />
          <path d={`M ${x + r * 0.5} ${y + r * 0.6} L ${x + r * 1.5} ${y + r * 2.2} L ${x + r * 0.7} ${y + r * 1.9} L ${x + r * 0.9} ${y + r * 2.6} L ${x - r * 0.2} ${y + r * 1.2} Z`} fill={shade(p.accentSecondary, -0.12)} opacity={0.9} />
        </>
      )}
      <Piece d={`M ${pts.join(' L ')} Z`} fill={tone} depth={2} />
      <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1} />
      <circle cx={x} cy={y} r={r * 0.22} fill={shade(tone, -0.15)} />
    </g>
  );
};

export const Stamp: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.accentSecondary;
  const left = x - w / 2;
  const top = y - h / 2;
  const holes: React.ReactNode[] = [];
  const step = 4.6;
  for (let hx = left + 2; hx < left + w; hx += step) {
    holes.push(<circle key={`t${hx}`} cx={hx} cy={top} r={1.1} fill={p.paperBase} />);
    holes.push(<circle key={`b${hx}`} cx={hx} cy={top + h} r={1.1} fill={p.paperBase} />);
  }
  for (let hy = top + 2; hy < top + h; hy += step) {
    holes.push(<circle key={`l${hy}`} cx={left} cy={hy} r={1.1} fill={p.paperBase} />);
    holes.push(<circle key={`r${hy}`} cx={left + w} cy={hy} r={1.1} fill={p.paperBase} />);
  }
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, 0.5)} fill={tone} depth={2} />
      <rect x={left + 4} y={top + 4} width={w - 8} height={h - 8} fill="none" stroke={withAlpha(p.paperBase, 0.75)} strokeWidth={0.9} />
      <circle cx={x} cy={y - h * 0.1} r={Math.min(w, h) * 0.18} fill={p.paperBase} opacity={0.85} />
      <rect x={x - w * 0.22} y={y + h * 0.14} width={w * 0.44} height={2} fill={p.paperBase} opacity={0.7} />
      {holes}
    </g>
  );
};

export const Barrel: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.paperDark;
  const bulge = w * 0.08;
  const d = `M ${x - w / 2} ${y - h / 2} Q ${x - w / 2 - bulge} ${y} ${x - w / 2} ${y + h / 2} L ${x + w / 2} ${y + h / 2} Q ${x + w / 2 + bulge} ${y} ${x + w / 2} ${y - h / 2} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={3} />
      {[-0.3, 0, 0.3].map((k) => (
        <path
          key={k}
          d={`M ${x - w / 2 - bulge * (1 - Math.abs(k))} ${y + h * k} Q ${x} ${y + h * k + 4} ${x + w / 2 + bulge * (1 - Math.abs(k))} ${y + h * k}`}
          fill="none"
          stroke={p.inkSecondary}
          strokeWidth={1.6}
          opacity={0.7}
        />
      ))}
      {[-0.32, -0.16, 0, 0.16, 0.32].map((k) => (
        <line key={k} x1={x + w * k} y1={y - h / 2 + 3} x2={x + w * k} y2={y + h / 2 - 3} stroke={withAlpha(shade(tone, -0.45), 0.35)} strokeWidth={0.7} />
      ))}
    </g>
  );
};

export const Crate: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.paperWarm;
  const left = x - w / 2;
  const top = y - h / 2;
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, 1)} fill={tone} depth={3} />
      {Array.from({ length: 4 }, (_, i) => (
        <line key={i} x1={left} y1={top + (h / 4) * (i + 1)} x2={left + w} y2={top + (h / 4) * (i + 1)} stroke={withAlpha(shade(tone, -0.45), 0.4)} strokeWidth={0.8} />
      ))}
      <line x1={left + 3} y1={top + 3} x2={left + w - 3} y2={top + h - 3} stroke={shade(tone, -0.35)} strokeWidth={2.2} opacity={0.6} />
      <line x1={left + w - 3} y1={top + 3} x2={left + 3} y2={top + h - 3} stroke={shade(tone, -0.35)} strokeWidth={2.2} opacity={0.6} />
      <rect x={left} y={top} width={w} height={3} fill={shade(tone, -0.2)} />
      <rect x={left} y={top + h - 3} width={w} height={3} fill={shade(tone, -0.2)} />
    </g>
  );
};

export const Bottle: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string; label?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
  label,
}) => {
  const tone = fill ?? p.water;
  const bodyH = h * 0.62;
  const bodyY = y + h / 2 - bodyH / 2;
  const neckW = w * 0.34;
  return (
    <g>
      <Piece d={rectPath(x, bodyY, w, bodyH, 4)} fill={tone} depth={3} />
      <Piece d={polyPath([[x - neckW / 2, bodyY - bodyH / 2 + 2], [x - neckW / 2, y - h / 2 + 6], [x + neckW / 2, y - h / 2 + 6], [x + neckW / 2, bodyY - bodyH / 2 + 2]])} fill={tone} depth={2} />
      <rect x={x - neckW / 2 - 1} y={y - h / 2} width={neckW + 2} height={6} rx={1.5} fill={p.paperWarm} stroke={withAlpha(shade(p.paperWarm, -0.5), 0.4)} strokeWidth={0.6} />
      <rect x={x - w * 0.32} y={bodyY - 3} width={w * 0.64} height={bodyH * 0.44} rx={1} fill={label ?? p.paperBase} opacity={0.92} stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={0.6} />
      <line x1={x - w * 0.22} y1={bodyY + bodyH * 0.04} x2={x + w * 0.22} y2={bodyY + bodyH * 0.04} stroke={withAlpha(p.inkSecondary, 0.5)} strokeWidth={0.8} />
      <line x1={x - w * 0.16} y1={bodyY + bodyH * 0.14} x2={x + w * 0.16} y2={bodyY + bodyH * 0.14} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.7} />
    </g>
  );
};

export const Lantern: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; lit?: boolean }> = ({
  p,
  x,
  y,
  w,
  h,
  lit = true,
}) => {
  const top = y - h / 2;
  const glass = lit ? p.goldHighlight : p.skyTop;
  return (
    <g>
      <path d={`M ${x - w * 0.3} ${top} Q ${x} ${top - h * 0.28} ${x + w * 0.3} ${top}`} fill="none" stroke={p.inkSecondary} strokeWidth={1.6} />
      <rect x={x - w / 2} y={top} width={w} height={h * 0.14} rx={1} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
      <rect x={x - w * 0.38} y={top + h * 0.14} width={w * 0.76} height={h * 0.58} fill={glass} opacity={0.92} stroke={p.paperDark} strokeWidth={1.2} />
      <line x1={x} y1={top + h * 0.14} x2={x} y2={top + h * 0.72} stroke={p.paperDark} strokeWidth={0.9} />
      {lit && <ellipse cx={x} cy={top + h * 0.42} rx={w * 0.12} ry={h * 0.1} fill={p.accentPrimary} opacity={0.85} />}
      <rect x={x - w / 2} y={top + h * 0.72} width={w} height={h * 0.12} rx={1} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
      <path d={`M ${x - w * 0.24} ${top + h * 0.84} L ${x + w * 0.24} ${top + h * 0.84} L ${x + w * 0.14} ${top + h} L ${x - w * 0.14} ${top + h} Z`} fill={p.paperDark} />
    </g>
  );
};

export const Candle: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number }> = ({ p, x, y, w, h }) => {
  const top = y - h / 2;
  return (
    <g>
      <rect x={x - w / 2} y={top + h * 0.24} width={w} height={h * 0.76} rx={1.5} fill={p.paperBase} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.7} />
      <path d={`M ${x - w / 2} ${top + h * 0.3} q ${w * 0.2} ${h * 0.08} ${w * 0.34} 0 l 0 ${h * 0.1} q ${-w * 0.18} ${h * 0.06} ${-w * 0.34} 0 Z`} fill={p.paperBase} opacity={0.85} />
      <line x1={x} y1={top + h * 0.24} x2={x} y2={top + h * 0.14} stroke={p.inkPrimary} strokeWidth={1.2} />
      <path d={`M ${x} ${top - h * 0.04} q ${w * 0.4} ${h * 0.1} 0 ${h * 0.2} q ${-w * 0.4} ${-h * 0.1} 0 ${-h * 0.2} Z`} fill={p.goldHighlight} />
      <path d={`M ${x} ${top + h * 0.02} q ${w * 0.18} ${h * 0.06} 0 ${h * 0.1} q ${-w * 0.18} ${-h * 0.04} 0 ${-h * 0.1} Z`} fill={p.accentPrimary} opacity={0.9} />
    </g>
  );
};

export const Key: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.goldHighlight;
  const left = x - w / 2;
  const cy = y - h * 0.18;
  return (
    <g>
      <circle cx={left + w * 0.2} cy={cy} r={w * 0.18} fill="none" stroke={tone} strokeWidth={w * 0.09} />
      <circle cx={left + w * 0.2} cy={cy} r={w * 0.07} fill="none" stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.8} />
      <rect x={left + w * 0.36} y={cy - w * 0.04} width={w * 0.62} height={w * 0.08} rx={1} fill={tone} stroke={shade(tone, -0.45)} strokeWidth={0.6} />
      <rect x={left + w * 0.72} y={cy} width={w * 0.08} height={h * 0.2} rx={0.8} fill={tone} stroke={shade(tone, -0.45)} strokeWidth={0.6} />
      <rect x={left + w * 0.86} y={cy} width={w * 0.08} height={h * 0.28} rx={0.8} fill={tone} stroke={shade(tone, -0.45)} strokeWidth={0.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Nature                                                              */
/* ------------------------------------------------------------------ */

export const Trunk: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  lean?: number;
  fill?: string;
  bark?: boolean;
}> = ({ p, x, y, w, h, lean = 0, fill, bark = true }) => {
  const tone = fill ?? p.paperDark;
  const bottom = y + h / 2;
  const top = y - h / 2;
  const d = `M ${x - w * 0.55} ${bottom} Q ${x - w * 0.4 + lean * 0.4} ${y} ${x - w * 0.28 + lean} ${top} L ${x + w * 0.28 + lean} ${top} Q ${x + w * 0.4 + lean * 0.4} ${y} ${x + w * 0.55} ${bottom} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={3} />
      {bark &&
        Array.from({ length: 5 }, (_, i) => (
          <path
            key={i}
            d={`M ${x - w * 0.3 + lean * 0.6} ${top + 6 + i * (h / 6)} q ${w * 0.3} 4 ${w * 0.6} 0`}
            fill="none"
            stroke={withAlpha(shade(tone, -0.4), 0.4)}
            strokeWidth={0.9}
          />
        ))}
      <path d={`M ${x - w * 0.18 + lean} ${top} L ${x - w * 0.5} ${bottom}`} stroke={withAlpha(shade(tone, 0.25), 0.35)} strokeWidth={1.4} />
    </g>
  );
};

export const Canopy: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  lobes?: number;
}> = ({ p, x, y, w, h, fill, lobes = 6 }) => {
  const tone = fill ?? p.foliage;
  const blobs: React.ReactNode[] = [];
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2;
    const rx = w * 0.28;
    const ry = h * 0.26;
    blobs.push(
      <circle
        key={i}
        cx={x + Math.cos(a) * w * 0.26}
        cy={y + Math.sin(a) * h * 0.22}
        r={i % 2 === 0 ? rx : ry}
        fill={i % 3 === 0 ? shade(tone, 0.1) : i % 3 === 1 ? tone : shade(tone, -0.08)}
        stroke={withAlpha(shade(tone, -0.5), 0.35)}
        strokeWidth={0.8}
      />,
    );
  }
  return (
    <g>
      <ellipse cx={x} cy={y + h * 0.2} rx={w * 0.42} ry={h * 0.22} fill={shade(tone, -0.25)} opacity={0.55} />
      {blobs}
      <circle cx={x - w * 0.12} cy={y - h * 0.16} r={w * 0.16} fill={shade(tone, 0.16)} opacity={0.7} />
    </g>
  );
};

export const Conifer: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  w: number;
  h: number;
  tiers?: number;
  fill?: string;
}> = ({ p, x, y, w, h, tiers = 5, fill }) => {
  const tone = fill ?? p.foliage;
  const bottom = y + h / 2;
  return (
    <g>
      {Array.from({ length: tiers }, (_, i) => {
        const t = i / tiers;
        const tierW = w * (1 - t * 0.62);
        const tierY = bottom - h * t;
        const tierH = (h / tiers) * 1.55;
        return (
          <g key={i}>
            <Piece
              d={polyPath([
                [x - tierW / 2, tierY],
                [x - tierW * 0.34, tierY - tierH * 0.42],
                [x - tierW * 0.18, tierY - tierH * 0.34],
                [x, tierY - tierH],
                [x + tierW * 0.18, tierY - tierH * 0.34],
                [x + tierW * 0.34, tierY - tierH * 0.42],
                [x + tierW / 2, tierY],
              ])}
              fill={i % 2 === 0 ? tone : shade(tone, 0.07)}
              depth={2}
            />
          </g>
        );
      })}
    </g>
  );
};

export const Frond: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  len: number;
  angle: number;
  fill?: string;
}> = ({ p, x, y, len, angle, fill }) => {
  const tone = fill ?? p.foliage;
  const tipX = x + Math.cos(angle) * len;
  const tipY = y + Math.sin(angle) * len;
  const leaflets: React.ReactNode[] = [];
  const count = 9;
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1);
    const px = x + (tipX - x) * t;
    const py = y + (tipY - y) * t + Math.sin(t * Math.PI) * len * 0.14;
    const lw = len * 0.24 * (1 - t * 0.65);
    const spread = 0.9;
    leaflets.push(
      <path
        key={`a${i}`}
        d={`M ${px} ${py} Q ${px + Math.cos(angle - spread) * lw * 0.6} ${py + Math.sin(angle - spread) * lw * 0.6} ${px + Math.cos(angle - spread) * lw} ${py + Math.sin(angle - spread) * lw + lw * 0.2}`}
        fill="none"
        stroke={tone}
        strokeWidth={2.2}
        strokeLinecap="round"
      />,
      <path
        key={`b${i}`}
        d={`M ${px} ${py} Q ${px + Math.cos(angle + spread) * lw * 0.6} ${py + Math.sin(angle + spread) * lw * 0.6} ${px + Math.cos(angle + spread) * lw} ${py + Math.sin(angle + spread) * lw + lw * 0.2}`}
        fill="none"
        stroke={shade(tone, -0.08)}
        strokeWidth={2.2}
        strokeLinecap="round"
      />,
    );
  }
  return (
    <g>
      <path d={`M ${x} ${y} Q ${(x + tipX) / 2} ${(y + tipY) / 2 - len * 0.12} ${tipX} ${tipY}`} fill="none" stroke={shade(tone, -0.25)} strokeWidth={2.6} strokeLinecap="round" />
      {leaflets}
    </g>
  );
};

export const Leaf: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; angle?: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  angle = 0,
  fill,
}) => {
  const tone = fill ?? p.foliage;
  return (
    <g transform={`rotate(${angle} ${x} ${y})`}>
      <Piece d={`M ${x} ${y + h / 2} Q ${x - w / 2} ${y} ${x} ${y - h / 2} Q ${x + w / 2} ${y} ${x} ${y + h / 2} Z`} fill={tone} depth={1.5} />
      <line x1={x} y1={y + h / 2} x2={x} y2={y - h / 2} stroke={withAlpha(shade(tone, -0.45), 0.5)} strokeWidth={0.9} />
      {[-0.25, 0, 0.25].map((k) => (
        <line key={k} x1={x} y1={y + h * k} x2={x + w * 0.3} y2={y + h * k - h * 0.16} stroke={withAlpha(shade(tone, -0.4), 0.35)} strokeWidth={0.7} />
      ))}
    </g>
  );
};

export const Flower: React.FC<{ p: ColorPalette; x: number; y: number; r: number; petals?: number; fill?: string; center?: string }> = ({
  p,
  x,
  y,
  r,
  petals = 6,
  fill,
  center,
}) => {
  const tone = fill ?? p.accentPrimary;
  return (
    <g>
      {Array.from({ length: petals }, (_, i) => {
        const a = (i / petals) * Math.PI * 2;
        return (
          <ellipse
            key={i}
            cx={x + Math.cos(a) * r * 0.55}
            cy={y + Math.sin(a) * r * 0.55}
            rx={r * 0.4}
            ry={r * 0.28}
            transform={`rotate(${(a * 180) / Math.PI} ${x + Math.cos(a) * r * 0.55} ${y + Math.sin(a) * r * 0.55})`}
            fill={i % 2 === 0 ? tone : shade(tone, 0.1)}
            stroke={withAlpha(shade(tone, -0.45), 0.35)}
            strokeWidth={0.7}
          />
        );
      })}
      <circle cx={x} cy={y} r={r * 0.3} fill={center ?? p.goldHighlight} stroke={withAlpha(shade(center ?? p.goldHighlight, -0.45), 0.4)} strokeWidth={0.7} />
    </g>
  );
};

export const Rock: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.paperWarm;
  const d = polyPath([
    [x - w / 2, y + h / 2],
    [x - w * 0.36, y - h * 0.2],
    [x - w * 0.08, y - h / 2],
    [x + w * 0.3, y - h * 0.36],
    [x + w / 2, y + h * 0.1],
    [x + w * 0.34, y + h / 2],
  ]);
  return (
    <g>
      <Piece d={d} fill={tone} depth={3} />
      <path d={`M ${x - w * 0.36} ${y - h * 0.2} L ${x - w * 0.08} ${y - h / 2} L ${x + w * 0.06} ${y - h * 0.1} Z`} fill={shade(tone, 0.12)} opacity={0.75} />
      <path d={`M ${x + w * 0.06} ${y - h * 0.1} L ${x + w * 0.3} ${y - h * 0.36} L ${x + w / 2} ${y + h * 0.1} L ${x + w * 0.18} ${y + h * 0.16} Z`} fill={shade(tone, -0.12)} opacity={0.7} />
    </g>
  );
};

export const Wave: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.water;
  const d = `M ${x - w / 2} ${y + h / 2} L ${x - w / 2} ${y} Q ${x - w * 0.3} ${y - h * 0.5} ${x - w * 0.05} ${y - h * 0.1} Q ${x + w * 0.2} ${y - h * 0.55} ${x + w * 0.42} ${y - h * 0.05} Q ${x + w * 0.6} ${y - h * 0.25} ${x + w / 2} ${y} L ${x + w / 2} ${y + h / 2} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={2} />
      <path d={`M ${x - w * 0.4} ${y + h * 0.16} q ${w * 0.12} ${-h * 0.16} ${w * 0.26} 0 q ${w * 0.12} ${h * 0.16} ${w * 0.26} 0`} fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={1.4} />
      <path d={`M ${x - w * 0.2} ${y + h * 0.34} q ${w * 0.1} ${-h * 0.12} ${w * 0.2} 0 q ${w * 0.1} ${h * 0.12} ${w * 0.2} 0`} fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.1} />
    </g>
  );
};

export const Cloud: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.paperBase;
  return (
    <g>
      <ellipse cx={x} cy={y + h * 0.2} rx={w * 0.48} ry={h * 0.3} fill={shade(tone, -0.12)} opacity={0.5} />
      <ellipse cx={x - w * 0.26} cy={y + h * 0.12} rx={w * 0.24} ry={h * 0.28} fill={tone} />
      <ellipse cx={x + w * 0.24} cy={y + h * 0.14} rx={w * 0.26} ry={h * 0.26} fill={shade(tone, 0.03)} />
      <ellipse cx={x} cy={y - h * 0.12} rx={w * 0.34} ry={h * 0.34} fill={shade(tone, 0.08)} />
      <ellipse cx={x + w * 0.06} cy={y + h * 0.24} rx={w * 0.4} ry={h * 0.2} fill={tone} />
    </g>
  );
};

export const Mountain: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string; snow?: boolean }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
  snow = true,
}) => {
  const tone = fill ?? p.accentSecondary;
  const apexY = y - h / 2;
  const baseY = y + h / 2;
  return (
    <g>
      <Piece d={polyPath([[x - w / 2, baseY], [x - w * 0.12, apexY], [x, apexY + h * 0.06], [x + w * 0.22, apexY + h * 0.02], [x + w / 2, baseY]])} fill={tone} depth={4} />
      <path d={`M ${x - w * 0.12} ${apexY} L ${x + w * 0.22} ${apexY + h * 0.02} L ${x + w * 0.08} ${baseY} L ${x - w * 0.06} ${baseY} Z`} fill={shade(tone, -0.16)} opacity={0.55} />
      {snow && (
        <path d={`M ${x - w * 0.12} ${apexY} L ${x - w * 0.04} ${apexY + h * 0.2} L ${x + w * 0.04} ${apexY + h * 0.12} L ${x + w * 0.1} ${apexY + h * 0.22} L ${x + w * 0.22} ${apexY + h * 0.02} Z`} fill={p.paperBase} opacity={0.92} />
      )}
    </g>
  );
};

export const StarShape: React.FC<{ p: ColorPalette; x: number; y: number; r: number; points?: number; fill?: string }> = ({
  p,
  x,
  y,
  r,
  points = 5,
  fill,
}) => {
  const tone = fill ?? p.goldHighlight;
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.44;
    pts.push(`${(x + Math.cos(a) * rad).toFixed(2)} ${(y + Math.sin(a) * rad).toFixed(2)}`);
  }
  return (
    <g>
      <Piece d={`M ${pts.join(' L ')} Z`} fill={tone} depth={2} />
      <circle cx={x} cy={y} r={r * 0.16} fill={withAlpha(p.paperBase, 0.5)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Structural helpers                                                  */
/* ------------------------------------------------------------------ */

export const Rope: React.FC<{ p: ColorPalette; x1: number; y1: number; x2: number; y2: number; sag?: number; width?: number; fill?: string }> = ({
  p,
  x1,
  y1,
  x2,
  y2,
  sag = 14,
  width = 2.2,
  fill,
}) => {
  const tone = fill ?? p.paperDark;
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + sag;
  const ticks: React.ReactNode[] = [];
  for (let i = 1; i < 14; i++) {
    const t = i / 14;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    ticks.push(<line key={i} x1={px - 1.6} y1={py + 1.4} x2={px + 1.6} y2={py - 1.4} stroke={withAlpha(shade(tone, -0.4), 0.5)} strokeWidth={0.7} />);
  }
  return (
    <g>
      <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" stroke={tone} strokeWidth={width} strokeLinecap="round" />
      {ticks}
    </g>
  );
};

export const Ladder: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string; rungs?: number }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
  rungs = 6,
}) => {
  const tone = fill ?? p.paperWarm;
  const top = y - h / 2;
  const bottom = y + h / 2;
  return (
    <g>
      <rect x={x - w / 2} y={top} width={2.4} height={h} fill={tone} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.5} />
      <rect x={x + w / 2 - 2.4} y={top} width={2.4} height={h} fill={tone} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.5} />
      {Array.from({ length: rungs }, (_, i) => (
        <rect key={i} x={x - w / 2} y={top + 4 + (i * (h - 8)) / Math.max(1, rungs - 1)} width={w} height={2} fill={shade(tone, -0.08)} stroke={withAlpha(shade(tone, -0.45), 0.35)} strokeWidth={0.4} />
      ))}
    </g>
  );
};

export const Awning: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string; stripes?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
  stripes,
}) => {
  const tone = fill ?? p.accentPrimary;
  const stripe = stripes ?? p.paperBase;
  const left = x - w / 2;
  const top = y - h / 2;
  const n = Math.max(4, Math.round(w / 14));
  const d = `M ${left} ${top} H ${left + w} L ${left + w - 4} ${top + h} H ${left + 4} Z`;
  return (
    <g>
      <Piece d={d} fill={tone} depth={3} />
      {Array.from({ length: n }, (_, i) => {
        if (i % 2 === 0) return null;
        const sw = w / n;
        return <path key={i} d={`M ${left + sw * i} ${top} L ${left + sw * (i + 1)} ${top} L ${left + sw * (i + 1) - 4} ${top + h} L ${left + sw * i - 4} ${top + h} Z`} fill={stripe} opacity={0.9} />;
      })}
      <path d={`M ${left + 4} ${top + h} q ${w / n / 2} 6 ${w / n} 0 q ${w / n / 2} 6 ${w / n} 0 q ${w / n / 2} 6 ${w / n} 0 q ${w / n / 2} 6 ${w / n} 0`} fill="none" stroke={shade(tone, -0.3)} strokeWidth={1.6} />
    </g>
  );
};

export const Ribbon: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.accentPrimary;
  const left = x - w / 2;
  const top = y - h / 2;
  return (
    <g>
      <path d={`M ${left} ${top} H ${left + w} L ${left + w - 8} ${top + h / 2} L ${left + w} ${top + h} H ${left} L ${left + 8} ${top + h / 2} Z`} fill={tone} stroke={withAlpha(shade(tone, -0.5), 0.45)} strokeWidth={0.9} />
      <path d={`M ${left + 4} ${top + 4} H ${left + w - 4}`} stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1} />
      <path d={`M ${left + 4} ${top + h - 4} H ${left + w - 4}`} stroke={withAlpha(shade(tone, -0.4), 0.4)} strokeWidth={1} />
    </g>
  );
};

export const Arrow: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string; angle?: number }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
  angle = 0,
}) => {
  const tone = fill ?? p.accentPrimary;
  const d = `M ${x - w / 2} ${y - h * 0.18} H ${x + w * 0.1} V ${y - h * 0.44} L ${x + w / 2} ${y} L ${x + w * 0.1} ${y + h * 0.44} V ${y + h * 0.18} H ${x - w / 2} Z`;
  return (
    <g transform={`rotate(${angle} ${x} ${y})`}>
      <Piece d={d} fill={tone} depth={2} />
    </g>
  );
};

export const Lightning: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  fill,
}) => {
  const tone = fill ?? p.goldHighlight;
  const d = `M ${x + w * 0.1} ${y - h / 2} L ${x - w * 0.34} ${y + h * 0.06} L ${x - w * 0.02} ${y + h * 0.04} L ${x - w * 0.16} ${y + h / 2} L ${x + w * 0.36} ${y - h * 0.1} L ${x + w * 0.04} ${y - h * 0.08} Z`;
  return <Piece d={d} fill={tone} depth={2} />;
};

export const Bolt: React.FC<{ p: ColorPalette; x: number; y: number; r?: number; fill?: string }> = ({ p, x, y, r = 2, fill }) => (
  <circle cx={x} cy={y} r={r} fill={fill ?? p.inkSecondary} stroke={withAlpha(p.inkPrimary, 0.5)} strokeWidth={0.5} />
);

export const PlankLines: React.FC<{ p: ColorPalette; x: number; y: number; w: number; h: number; step?: number; fill?: string }> = ({
  p,
  x,
  y,
  w,
  h,
  step = 6,
  fill,
}) => {
  const tone = fill ?? p.paperDark;
  const left = x - w / 2;
  const top = y - h / 2;
  const lines: React.ReactNode[] = [];
  for (let ly = top + step; ly < top + h; ly += step) {
    lines.push(<line key={ly} x1={left} y1={ly} x2={left + w} y2={ly} stroke={withAlpha(shade(tone, -0.5), 0.4)} strokeWidth={0.7} />);
  }
  return <g opacity={0.8}>{lines}</g>;
};
