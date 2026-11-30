import React from 'react';
import {
  Ground,
  Piece,
  Ribbon,
  Stamp,
  WaxSeal,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
} from './kit';
import type { ObjectArt } from './kit';

/* ------------------------------------------------------------------ */
/* Documents — 16 hand-composed paper-craft objects                    */
/* ------------------------------------------------------------------ */

/** Thin ruled bars standing in for lines of text. */
const InkLines: React.FC<{
  x: number;
  y: number;
  w: number;
  count: number;
  gap?: number;
  color: string;
  thickness?: number;
  opacity?: number;
  indent?: number;
  widths?: number[];
  center?: boolean;
}> = ({ x, y, w, count, gap = 6, color, thickness = 1.5, opacity = 0.55, indent = 0, widths, center = false }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }, (_, i) => {
      const ratio = widths ? widths[i % widths.length] : i === count - 1 ? 0.6 : 0.88 + ((i * 3) % 4) * 0.03;
      const lw = Math.max(3, w * ratio);
      const lx = center ? x - lw / 2 : x + (i === 0 ? indent : 0);
      return <rect key={i} x={lx} y={y + i * gap} width={lw} height={thickness} rx={thickness / 2} fill={color} />;
    })}
  </g>
);

/** Flowing cursive stroke, drawn as a chain of linked loops. */
const Cursive: React.FC<{
  x: number;
  y: number;
  w: number;
  color: string;
  seed?: number;
  opacity?: number;
  size?: number;
}> = ({ x, y, w, color, seed = 0, opacity = 0.62, size = 2.4 }) => {
  const n = Math.max(3, Math.round(w / 15));
  let d = `M ${x} ${y}`;
  for (let i = 0; i < n; i++) {
    const x0 = x + (w / n) * i;
    const x1 = x + (w / n) * (i + 1);
    const up = (i + seed) % 2 === 0;
    d += ` Q ${(x0 + (x1 - x0) * 0.25).toFixed(1)} ${(y + (up ? -size : size)).toFixed(1)} ${(x0 + (x1 - x0) * 0.55).toFixed(1)} ${y}`;
    d += ` Q ${(x0 + (x1 - x0) * 0.8).toFixed(1)} ${(y + (up ? size : -size)).toFixed(1)} ${x1.toFixed(1)} ${y}`;
  }
  return <path d={d} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={opacity} />;
};

/** Deterministic pseudo-random in [0,1) — no Math.random. */
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Foxing / age speckles scattered inside a rectangle. */
const Speckles: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  count?: number;
  opacity?: number;
  seed?: number;
}> = ({ x, y, w, h, color, count = 14, opacity = 0.18, seed = 1 }) => (
  <g fill={color} opacity={opacity}>
    {Array.from({ length: count }, (_, i) => (
      <circle
        key={i}
        cx={x + rnd(i + seed) * w}
        cy={y + rnd(i + seed + 50) * h}
        r={0.45 + rnd(i + seed + 99) * 1.15}
      />
    ))}
  </g>
);

/** A fold crease: light rim above a soft shadow. */
const Crease: React.FC<{ x1: number; y1: number; x2: number; y2: number; color: string; opacity?: number }> = ({
  x1,
  y1,
  x2,
  y2,
  color,
  opacity = 0.4,
}) => (
  <g opacity={opacity}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={withAlpha(shade(color, -0.5), 0.45)} strokeWidth={1.3} />
    <line x1={x1 + 1} y1={y1 + 1} x2={x2 + 1} y2={y2 + 1} stroke={withAlpha(shade(color, 0.5), 0.5)} strokeWidth={0.8} />
  </g>
);

/** Folded-back corner with its shadow triangle. */
const CornerFold: React.FC<{ x: number; y: number; size: number; paper: string; dir?: 'br' | 'tr' }> = ({
  x,
  y,
  size,
  paper,
  dir = 'br',
}) => {
  const s = dir === 'br' ? size : -size;
  return (
    <g>
      <path d={`M ${x} ${y} L ${x} ${y - s} L ${x - s} ${y} Z`} fill={shade(paper, -0.16)} stroke={withAlpha(shade(paper, -0.55), 0.5)} strokeWidth={0.7} />
      <path d={`M ${x} ${y - s} L ${x - s} ${y}`} stroke={withAlpha(paper, 0.7)} strokeWidth={0.9} />
    </g>
  );
};

/** Eight-point compass rose. */
const CompassRose: React.FC<{ x: number; y: number; r: number; ink: string; gold: string; paper: string }> = ({
  x,
  y,
  r,
  ink,
  gold,
  paper,
}) => {
  const star = (rad: number, inner: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 === 0 ? rad : inner;
      pts.push(`${(x + Math.cos(a) * rr).toFixed(2)} ${(y + Math.sin(a) * rr).toFixed(2)}`);
    }
    return `M ${pts.join(' L ')} Z`;
  };
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={paper} opacity={0.92} stroke={withAlpha(ink, 0.7)} strokeWidth={0.9} />
      <circle cx={x} cy={y} r={r * 0.74} fill="none" stroke={withAlpha(ink, 0.4)} strokeWidth={0.6} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={x + Math.cos(a) * r * 0.8}
            y1={y + Math.sin(a) * r * 0.8}
            x2={x + Math.cos(a) * r * 0.95}
            y2={y + Math.sin(a) * r * 0.95}
            stroke={withAlpha(ink, 0.6)}
            strokeWidth={0.7}
          />
        );
      })}
      <path d={star(r * 0.86, r * 0.3)} fill={gold} stroke={withAlpha(ink, 0.55)} strokeWidth={0.5} />
      <path d={`M ${x} ${y - r * 0.86} L ${x + r * 0.12} ${y} L ${x} ${y + r * 0.3} L ${x - r * 0.12} ${y} Z`} fill={ink} opacity={0.72} />
      <circle cx={x} cy={y} r={r * 0.11} fill={paper} stroke={ink} strokeWidth={0.5} />
    </g>
  );
};

/** Group of tally strokes (four uprights plus a diagonal). */
const Tally: React.FC<{ x: number; y: number; color: string; count?: number; h?: number }> = ({
  x,
  y,
  color,
  count = 5,
  h = 5,
}) => (
  <g stroke={color} strokeWidth={0.9} strokeLinecap="round" opacity={0.75}>
    {Array.from({ length: Math.min(4, count) }, (_, i) => (
      <line key={i} x1={x + i * 2.4} y1={y} x2={x + i * 2.4} y2={y - h} />
    ))}
    {count >= 5 && <line x1={x - 1} y1={y - 1} x2={x + 8.2} y2={y - h + 1} />}
  </g>
);

/* ------------------------------------------------------------------ */

const Newspaper: ObjectArt = ({ palette: p }) => {
  const ink = p.inkPrimary;
  const rule = withAlpha(p.inkSecondary, 0.55);
  return (
    <g transform="rotate(-3.5 0 0)">
      <Ground p={p} rx={78} ry={8} opacity={0.16} />
      {/* stacked under-sheet */}
      <g transform="rotate(2.5 0 0)" opacity={0.9}>
        <Piece d={rectPath(2, 0, 154, 156, 1.5)} fill={shade(p.paperWarm, 0.1)} depth={3} />
        <Speckles x={-70} y={-70} w={144} h={148} color={p.paperDark} count={10} opacity={0.12} seed={4} />
      </g>
      {/* broadsheet */}
      <Piece d={rectPath(-2, -3, 156, 158, 1.5)} fill={p.paperBase} depth={4} />
      {/* masthead block */}
      <rect x={-70} y={-72} width={136} height={12} fill={ink} />
      <rect x={-70} y={-61} width={136} height={1.4} fill={p.goldHighlight} opacity={0.85} />
      <circle cx={-61} cy={-66} r={3.4} fill={p.paperBase} opacity={0.9} />
      <rect x={-54} y={-68.5} width={52} height={2.4} fill={p.paperBase} opacity={0.85} />
      <rect x={-54} y={-64.5} width={34} height={1.6} fill={p.paperBase} opacity={0.55} />
      <rect x={30} y={-68.5} width={30} height={1.8} fill={p.paperBase} opacity={0.6} />
      <rect x={30} y={-64.5} width={22} height={1.4} fill={p.paperBase} opacity={0.4} />
      {/* dateline + headline */}
      <rect x={-70} y={-55} width={64} height={1.2} fill={rule} />
      <rect x={-70} y={-50} width={136} height={6.5} rx={1} fill={ink} opacity={0.92} />
      <rect x={-70} y={-40.5} width={104} height={4.4} rx={0.8} fill={ink} opacity={0.8} />
      <rect x={-70} y={-33} width={136} height={0.9} fill={rule} />
      {/* photo box */}
      <rect x={-70} y={-28} width={50} height={38} fill={p.paperDark} />
      <path d={polyPath([[-67, 7], [-54, -13], [-46, 0], [-36, -17], [-23, 7]])} fill={p.paperBase} opacity={0.82} />
      <circle cx={-58} cy={-19} r={4.2} fill={p.paperBase} opacity={0.9} />
      <rect x={-70} y={-28} width={50} height={38} fill="none" stroke={p.paperBase} strokeWidth={1.4} />
      <rect x={-68} y={12.5} width={38} height={1.8} fill={p.paperBase} opacity={0.6} />
      <rect x={-68} y={15.8} width={26} height={1.2} fill={p.paperBase} opacity={0.4} />
      {/* right of photo: short column */}
      <InkLines x={-14} y={-25} w={80} count={6} gap={5.4} color={ink} thickness={1.4} opacity={0.5} widths={[1, 0.94, 0.98, 0.9, 0.96, 0.72]} />
      {/* divider */}
      <rect x={-70} y={17} width={136} height={1.1} fill={rule} />
      {/* three lower columns */}
      {[-70, -24, 22].map((cx, ci) => (
        <g key={ci}>
          <InkLines
            x={cx}
            y={23}
            w={42}
            count={8}
            gap={5.6}
            color={ink}
            thickness={1.3}
            opacity={0.46}
            widths={[1, 0.92, 0.98, 0.86, 0.95, 0.9, 0.98, 0.7]}
          />
          {ci < 2 && <line x1={cx + 46} y1={21} x2={cx + 46} y2={69} stroke={rule} strokeWidth={0.9} />}
        </g>
      ))}
      <rect x={-24} y={23} width={2} height={46} fill="none" />
      {/* sub-head inside middle column */}
      <rect x={-24} y={30} width={0.01} height={0.01} fill={ink} />
      {/* centre fold */}
      <rect x={-3.4} y={-72} width={2.8} height={146} fill={withAlpha(p.paperDark, 0.1)} />
      <Crease x1={-2} y1={-72} x2={-2} y2={74} color={p.paperBase} opacity={0.55} />
      {/* page number + corner fold */}
      <rect x={54} y={72} width={12} height={1.6} fill={rule} />
      <CornerFold x={76} y={76} size={15} paper={p.paperBase} />
      {/* postal stamp / cancellation */}
      <g transform="rotate(-12 44 -40)" opacity={0.72}>
        <circle cx={44} cy={-40} r={11.5} fill="none" stroke={p.accentPrimary} strokeWidth={1.6} />
        <circle cx={44} cy={-40} r={8.4} fill="none" stroke={p.accentPrimary} strokeWidth={0.8} />
        <path d="M 37 -44 L 51 -36 M 37 -40 L 51 -32" stroke={p.accentPrimary} strokeWidth={0.9} opacity={0.8} />
      </g>
      <Speckles x={-70} y={-56} w={134} h={128} color={p.paperDark} count={16} opacity={0.12} seed={8} />
      {/* page edge highlight */}
      <line x1={75} y1={-71} x2={75} y2={72} stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={1.2} />
    </g>
  );
};

const Ledger: ObjectArt = ({ palette: p }) => {
  const cover = p.paperDark;
  const gold = p.goldHighlight;
  return (
    <g transform="rotate(4 0 0)">
      <Ground p={p} rx={58} ry={8} opacity={0.18} />
      {/* page block */}
      <Piece d={rectPath(4, 5, 112, 144, 2)} fill={p.paperBase} depth={4} />
      {Array.from({ length: 11 }, (_, i) => (
        <line
          key={i}
          x1={58}
          y1={-63 + i * 12.6}
          x2={60}
          y2={-63 + i * 12.6}
          stroke={withAlpha(p.inkSecondary, 0.35)}
          strokeWidth={0.7}
        />
      ))}
      <rect x={-48} y={76} width={110} height={2.4} fill={shade(p.paperBase, -0.12)} />
      {/* cover */}
      <Piece d={rectPath(-5, 0, 108, 144, 3)} fill={cover} depth={4} />
      {/* spine */}
      <rect x={-59} y={-72} width={16} height={144} fill={shade(cover, -0.16)} stroke={withAlpha(shade(cover, -0.6), 0.5)} strokeWidth={0.7} />
      {[-48, -16, 16, 48].map((y) => (
        <g key={y}>
          <rect x={-60} y={y - 2.4} width={18} height={4.8} rx={1} fill={shade(cover, 0.06)} stroke={withAlpha(gold, 0.55)} strokeWidth={0.6} />
          <line x1={-59} y1={y + 2.4} x2={-43} y2={y + 2.4} stroke={withAlpha(p.inkPrimary, 0.4)} strokeWidth={0.7} />
        </g>
      ))}
      <line x1={-42.5} y1={-72} x2={-42.5} y2={72} stroke={withAlpha(shade(cover, 0.25), 0.4)} strokeWidth={1.1} />
      {/* cover panel */}
      <rect x={-38} y={-67} width={90} height={134} rx={2} fill={shade(cover, 0.07)} stroke={withAlpha(gold, 0.6)} strokeWidth={1} />
      <rect x={-34} y={-63} width={82} height={126} rx={1.5} fill="none" stroke={withAlpha(gold, 0.35)} strokeWidth={0.7} />
      {/* title label */}
      <rect x={-16} y={-16} width={58} height={40} rx={2} fill={p.paperWarm} stroke={withAlpha(gold, 0.8)} strokeWidth={1.1} />
      <rect x={-12} y={-12} width={50} height={32} rx={1} fill="none" stroke={withAlpha(p.inkSecondary, 0.45)} strokeWidth={0.6} />
      <rect x={-4} y={-6} width={34} height={2.4} fill={p.inkPrimary} opacity={0.8} />
      <rect x={-4} y={0} width={26} height={1.8} fill={p.inkSecondary} opacity={0.55} />
      <rect x={-4} y={5} width={30} height={1.4} fill={p.inkSecondary} opacity={0.4} />
      <rect x={-4} y={10} width={20} height={1.4} fill={p.inkSecondary} opacity={0.4} />
      <circle cx={30} cy={-6} r={3.2} fill="none" stroke={withAlpha(gold, 0.8)} strokeWidth={1} />
      {/* corner protectors */}
      {[
        [-37, -66, 1, 1],
        [51, -66, -1, 1],
        [-37, 66, 1, -1],
        [51, 66, -1, -1],
      ].map(([cx, cy, sx, sy], i) => (
        <g key={i}>
          <path d={polyPath([[cx, cy], [cx + sx * 13, cy], [cx, cy + sy * 13]])} fill={gold} opacity={0.92} stroke={shade(gold, -0.45)} strokeWidth={0.7} />
          <circle cx={cx + sx * 4} cy={cy + sy * 4} r={1.1} fill={shade(gold, -0.35)} />
        </g>
      ))}
      {/* ribbon marker */}
      <g>
        <path d={polyPath([[22, 70], [30, 70], [30, 88], [26, 84], [22, 90]])} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.7} />
        <line x1={26} y1={71} x2={26} y2={85} stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={0.8} />
      </g>
      <Speckles x={-32} y={-58} w={78} h={116} color={p.paperDark} count={12} opacity={0.14} seed={12} />
      <line x1={-56} y1={-70} x2={-56} y2={70} stroke={withAlpha(p.paperBase, 0.28)} strokeWidth={1.1} />
    </g>
  );
};

const WaxSealArt: ObjectArt = ({ palette: p }) => {
  const wax = p.accentPrimary;
  const ribbon = p.accentSecondary;
  return (
    <g>
      <Ground p={p} rx={58} ry={9} opacity={0.18} />
      {/* letter underneath */}
      <g transform="rotate(-9 0 0)">
        <Piece d={rectPath(-10, -6, 122, 146, 1.5)} fill={p.paperBase} depth={4} />
        <rect x={-62} y={-68} width={40} height={2.2} fill={p.inkPrimary} opacity={0.5} />
        <InkLines x={-62} y={-58} w={96} count={5} gap={6} color={p.inkPrimary} thickness={1.4} opacity={0.32} widths={[1, 0.9, 0.96, 0.82, 0.6]} />
        <CornerFold x={51} y={-74} size={13} paper={p.paperBase} dir="tr" />
        <Speckles x={-66} y={-72} w={112} h={136} color={p.paperDark} count={10} opacity={0.12} seed={21} />
      </g>
      {/* ribbon tails */}
      <path d={polyPath([[2, 24], [-8, 30], [-34, 82], [-24, 86], [-16, 80], [-12, 88], [6, 36]])} fill={ribbon} stroke={shade(ribbon, -0.45)} strokeWidth={0.8} />
      <path d={polyPath([[14, 24], [24, 30], [48, 78], [38, 84], [30, 78], [26, 88], [10, 36]])} fill={shade(ribbon, -0.12)} stroke={shade(ribbon, -0.5)} strokeWidth={0.8} />
      <path d="M -30 78 L -20 82 M 44 76 L 34 82" stroke={withAlpha(p.paperBase, 0.25)} strokeWidth={1.2} />
      {/* wax blob */}
      <g>
        {Array.from({ length: 22 }, (_, i) => {
          const a = (i / 22) * Math.PI * 2;
          const rr = 39 + (i % 3 === 0 ? 3.2 : i % 2 === 0 ? -1.6 : 1.2);
          return <circle key={i} cx={Math.cos(a) * rr} cy={8 + Math.sin(a) * rr * 0.96} r={i % 4 === 0 ? 6.4 : 5} fill={wax} />;
        })}
        <circle cx={0} cy={8} r={39} fill={wax} stroke={shade(wax, -0.35)} strokeWidth={1.1} />
        <circle cx={0} cy={8} r={39} fill="none" stroke={withAlpha(shade(wax, 0.35), 0.5)} strokeWidth={1.6} />
        {/* highlight */}
        <path d="M -28 -16 Q -10 -34 16 -27" fill="none" stroke={withAlpha(p.paperBase, 0.38)} strokeWidth={5} strokeLinecap="round" />
        <path d="M -30 26 Q -20 38 -2 42" fill="none" stroke={withAlpha(shade(wax, -0.4), 0.45)} strokeWidth={3.4} strokeLinecap="round" />
        {/* stamped impression */}
        <circle cx={0} cy={8} r={26.5} fill={shade(wax, 0.1)} stroke={withAlpha(p.goldHighlight, 0.55)} strokeWidth={1.3} />
        <circle cx={0} cy={8} r={22.5} fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={0.9} />
        <path d={polyPath([[0, -10], [9, -5], [8, 7], [0, 16], [-8, 7], [-9, -5]])} fill={shade(wax, 0.2)} stroke={withAlpha(p.goldHighlight, 0.8)} strokeWidth={0.9} />
        <path d={polyPath([[0, -6], [2.4, 0], [8.6, 0], [3.6, 3.8], [5.4, 10], [0, 6.2], [-5.4, 10], [-3.6, 3.8], [-8.6, 0], [-2.4, 0]])} fill={p.goldHighlight} opacity={0.92} />
        <line x1={-6} y1={13} x2={6} y2={13} stroke={withAlpha(p.goldHighlight, 0.7)} strokeWidth={0.8} />
        <line x1={-4} y1={16} x2={4} y2={16} stroke={withAlpha(p.goldHighlight, 0.5)} strokeWidth={0.7} />
      </g>
      {/* drips + crumbs */}
      <path d="M -18 44 Q -16 52 -12 46" fill={wax} stroke={shade(wax, -0.35)} strokeWidth={0.7} />
      <path d="M 20 45 Q 24 54 28 47" fill={wax} stroke={shade(wax, -0.35)} strokeWidth={0.7} />
      {[
        [-48, 40],
        [46, 30],
        [38, -20],
        [-44, -6],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={1.6 + (i % 2)} fill={wax} opacity={0.7} />
      ))}
    </g>
  );
};

const HandwrittenLetter: ObjectArt = ({ palette: p }) => {
  const ink = p.inkPrimary;
  return (
    <g transform="rotate(-4 0 0)">
      <Ground p={p} rx={72} ry={8} opacity={0.15} />
      {/* second sheet peeking */}
      <g transform="rotate(3 0 0)">
        <Piece d={rectPath(6, 0, 138, 150, 1)} fill={shade(p.paperWarm, 0.16)} depth={3} />
      </g>
      {/* deckled parchment */}
      <Piece
        d="M -74 -76 L 62 -76 Q 70 -76 73 -68 L 73 62 Q 73 70 65 74 L -66 74 Q -74 74 -74 66 L -74 -62 L -70 -58 L -74 -52 L -70 -46 L -74 -40 Z"
        fill={p.paperBase}
        depth={4}
      />
      <path d="M -66 -70 Q -60 -68 -54 -70 M -64 64 Q -56 66 -48 64 M 64 -66 Q 66 -58 64 -50" fill="none" stroke={withAlpha(p.paperDark, 0.25)} strokeWidth={0.8} />
      {/* folds */}
      <Crease x1={-72} y1={-28} x2={71} y2={-28} color={p.paperBase} opacity={0.55} />
      <Crease x1={-72} y1={26} x2={71} y2={26} color={p.paperBase} opacity={0.5} />
      {/* heading + salutation */}
      <rect x={-62} y={-64} width={34} height={2} fill={ink} opacity={0.55} />
      <rect x={-62} y={-54} width={44} height={2.6} fill={ink} opacity={0.7} />
      {/* body cursive */}
      {[
        { y: -42, x: -62, w: 118, s: 0 },
        { y: -34, x: -62, w: 104, s: 1 },
        { y: -26, x: -62, w: 112, s: 2 },
        { y: -18, x: -62, w: 88, s: 3 },
        { y: -6, x: -58, w: 110, s: 4 },
        { y: 2, x: -58, w: 98, s: 5 },
        { y: 10, x: -58, w: 106, s: 6 },
        { y: 18, x: -58, w: 72, s: 7 },
        { y: 34, x: -62, w: 96, s: 8 },
        { y: 42, x: -62, w: 84, s: 9 },
      ].map((l, i) => (
        <Cursive key={i} x={l.x} y={l.y} w={l.w} color={ink} seed={l.s} opacity={0.55} size={2.2} />
      ))}
      {/* signature */}
      <Cursive x={-2} y={56} w={54} color={ink} seed={3} opacity={0.8} size={3.2} />
      <path d="M 2 62 Q 18 66 50 61" fill="none" stroke={ink} strokeWidth={1} opacity={0.6} />
      <Cursive x={-2} y={56} w={30} color={ink} seed={1} opacity={0.4} size={5} />
      {/* ink blot + splatter */}
      <g>
        <ellipse cx={52} cy={-56} rx={4.6} ry={3.4} fill={ink} opacity={0.75} />
        {[
          [60, -58],
          [58, -50],
          [46, -60],
          [63, -64],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={0.7 + i * 0.25} fill={ink} opacity={0.55} />
        ))}
      </g>
      {/* small wax seal */}
      <g>
        <circle cx={-52} cy={58} r={10} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.8} />
        <circle cx={-52} cy={58} r={6.6} fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={0.8} />
        <circle cx={-52} cy={58} r={2} fill={p.goldHighlight} opacity={0.85} />
      </g>
      <CornerFold x={73} y={74} size={16} paper={p.paperBase} />
      <Speckles x={-72} y={-74} w={142} h={144} color={p.paperDark} count={18} opacity={0.13} seed={33} />
      <line x1={-73} y1={-74} x2={-73} y2={64} stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={1.2} />
    </g>
  );
};

const EnvelopeArt: ObjectArt = ({ palette: p }) => {
  const paper = p.paperWarm;
  const stamp = p.accentSecondary;
  return (
    <g transform="rotate(3 0 0)">
      <Ground p={p} rx={84} ry={8} opacity={0.15} />
      <Piece d={rectPath(0, 14, 170, 112, 2)} fill={paper} depth={4} />
      {/* inner hairline */}
      <rect x={-79} y={-35} width={158} height={98} rx={1} fill="none" stroke={withAlpha(shade(paper, -0.45), 0.35)} strokeWidth={0.8} />
      {/* closed flap */}
      <path d="M -85 -42 L 0 10 L 85 -42 Z" fill={shade(paper, 0.08)} stroke={withAlpha(shade(paper, -0.5), 0.5)} strokeWidth={0.9} />
      <path d="M -85 -42 L 0 10 L 85 -42" fill="none" stroke={withAlpha(paper, 0.8)} strokeWidth={1.1} />
      <path d="M -78 -38 L 0 5 L 78 -38" fill="none" stroke={withAlpha(shade(paper, -0.4), 0.25)} strokeWidth={0.8} />
      {/* side + bottom folds */}
      <path d="M -85 70 L 0 14 L 85 70" fill="none" stroke={withAlpha(shade(paper, -0.42), 0.4)} strokeWidth={1.1} />
      <path d="M -85 70 L 0 14 M 85 70 L 0 14" fill="none" stroke={withAlpha(paper, 0.55)} strokeWidth={0.9} />
      <path d="M -85 -42 L 0 14 M 85 -42 L 0 14" fill="none" stroke={withAlpha(shade(paper, -0.35), 0.22)} strokeWidth={0.8} />
      {/* stamp + cancellation */}
      <Stamp p={p} x={62} y={-24} w={24} h={19} fill={stamp} />
      <g opacity={0.55}>
        <circle cx={38} cy={-26} r={11} fill="none" stroke={p.inkSecondary} strokeWidth={1.4} />
        <circle cx={38} cy={-26} r={8} fill="none" stroke={p.inkSecondary} strokeWidth={0.7} />
        <path d="M 22 -31 Q 28 -26 22 -21 M 16 -31 Q 22 -26 16 -21" fill="none" stroke={p.inkSecondary} strokeWidth={0.9} />
      </g>
      {/* return address */}
      <rect x={-68} y={-30} width={30} height={1.8} fill={p.inkSecondary} opacity={0.45} />
      <rect x={-68} y={-25} width={22} height={1.4} fill={p.inkSecondary} opacity={0.35} />
      <rect x={-68} y={-20} width={26} height={1.4} fill={p.inkSecondary} opacity={0.3} />
      {/* address block */}
      <InkLines x={6} y={22} w={76} count={4} gap={9} color={p.inkPrimary} thickness={2} opacity={0.5} center widths={[1, 0.86, 0.94, 0.58]} />
      {/* wax seal on flap point */}
      <WaxSeal p={p} x={0} y={9} r={11} ribbon={false} />
      {/* corner wear */}
      <CornerFold x={85} y={70} size={13} paper={paper} />
      <Speckles x={-80} y={-36} w={158} h={98} color={p.paperDark} count={12} opacity={0.12} seed={41} />
      <line x1={-83} y1={-40} x2={-83} y2={66} stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={1.1} />
    </g>
  );
};

const FoldedMap: ObjectArt = ({ palette: p }) => {
  const paper = p.paperBase;
  const ink = p.inkSecondary;
  const coast =
    'M -24 -56 C -16 -42 -36 -30 -28 -16 C -20 -2 -40 10 -34 26 C -28 42 -46 58 -40 76';
  const sea = `M -85 -56 L -24 -56 C -16 -42 -36 -30 -28 -16 C -20 -2 -40 10 -34 26 C -28 42 -46 58 -40 76 L -85 76 Z`;
  return (
    <g transform="rotate(-2 0 0)">
      <Ground p={p} rx={88} ry={8} opacity={0.15} />
      {/* folded-back panel behind the right edge */}
      <Piece d={polyPath([[79, -50], [92, -42], [92, 68], [79, 76]])} fill={shade(p.paperWarm, 0.08)} depth={3} />
      <Piece d={rectPath(-1, 10, 168, 132, 1.5)} fill={paper} depth={4} />
      {/* faint map grid */}
      <g stroke={withAlpha(ink, 0.16)} strokeWidth={0.6}>
        {[-68, -52, -36, -20, -4, 12, 28, 44, 60, 76].map((gx) => (
          <line key={`gx${gx}`} x1={gx} y1={-54} x2={gx} y2={74} />
        ))}
        {[-42, -26, -10, 6, 22, 38, 54, 70].map((gy) => (
          <line key={`gy${gy}`} x1={-83} y1={gy} x2={81} y2={gy} />
        ))}
      </g>
      {/* sea */}
      <path d={sea} fill={p.water} opacity={0.88} />
      <path d={coast} fill="none" stroke={shade(p.water, -0.35)} strokeWidth={1.4} />
      <path d={coast} fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={0.7} transform="translate(1.6 0)" />
      {/* sea hatch */}
      {[
        [-72, -34],
        [-66, -6],
        [-74, 22],
        [-58, 52],
        [-50, -46],
      ].map(([sx, sy], i) => (
        <path key={i} d={`M ${sx} ${sy} q 5 -3 10 0 q 5 3 10 0`} fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={0.8} />
      ))}
      {/* land shading + mountains */}
      <path d="M 34 -54 Q 58 -46 66 -26 Q 58 -10 64 8 Q 50 30 56 52 Q 40 68 30 74 L 80 74 L 80 -54 Z" fill={shade(p.foliage, 0.45)} opacity={0.28} />
      {[
        [-8, 8],
        [6, -2],
        [18, 14],
      ].map(([mx, my], i) => (
        <g key={i}>
          <path d={polyPath([[mx - 11, my + 8], [mx, my - 8], [mx + 11, my + 8]])} fill={shade(p.paperWarm, -0.05)} stroke={withAlpha(ink, 0.55)} strokeWidth={0.8} />
          <path d={polyPath([[mx - 3.4, my - 2.2], [mx, my - 8], [mx + 3.4, my - 2.2], [mx, my - 3.6]])} fill={paper} opacity={0.9} />
        </g>
      ))}
      {/* forest stipple */}
      {[
        [24, 30],
        [30, 36],
        [20, 38],
        [36, 32],
        [42, 42],
        [28, 46],
      ].map(([tx, ty], i) => (
        <g key={i}>
          <circle cx={tx} cy={ty} r={2.2} fill={p.foliage} opacity={0.8} />
          <line x1={tx} y1={ty + 2} x2={tx} y2={ty + 4.4} stroke={shade(p.foliage, -0.35)} strokeWidth={0.7} />
        </g>
      ))}
      {/* route */}
      <path
        d="M -62 50 C -44 40 -54 16 -34 8 C -14 0 -18 -22 2 -28 C 20 -33 30 -36 44 -40"
        fill="none"
        stroke={p.accentPrimary}
        strokeWidth={2}
        strokeDasharray="4 3.4"
        strokeLinecap="round"
      />
      <circle cx={-62} cy={50} r={4.4} fill={p.accentPrimary} stroke={paper} strokeWidth={1.4} />
      <circle cx={-34} cy={8} r={2.2} fill={paper} stroke={p.accentPrimary} strokeWidth={1.2} />
      <circle cx={2} cy={-28} r={2.2} fill={paper} stroke={p.accentPrimary} strokeWidth={1.2} />
      <g>
        <line x1={44} y1={-40} x2={44} y2={-55} stroke={p.inkPrimary} strokeWidth={1.6} />
        <path d={polyPath([[44, -55], [56, -51], [44, -47]])} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.7} />
      </g>
      {/* cartouche */}
      <g>
        <rect x={-72} y={-48} width={52} height={22} rx={1.5} fill={p.paperWarm} stroke={withAlpha(p.goldHighlight, 0.9)} strokeWidth={1.2} />
        <rect x={-69} y={-45} width={46} height={16} rx={1} fill="none" stroke={withAlpha(ink, 0.35)} strokeWidth={0.6} />
        <rect x={-65} y={-41} width={30} height={2.2} fill={ink} opacity={0.75} />
        <rect x={-65} y={-36} width={20} height={1.4} fill={ink} opacity={0.45} />
        <circle cx={-42} cy={-30} r={2.4} fill={p.goldHighlight} />
      </g>
      <CompassRose x={56} y={-22} r={15} ink={ink} gold={p.goldHighlight} paper={paper} />
      {/* scale bar */}
      <g>
        <rect x={-72} y={58} width={14} height={3.4} fill={ink} opacity={0.7} />
        <rect x={-58} y={58} width={14} height={3.4} fill={paper} stroke={ink} strokeWidth={0.6} />
        <rect x={-44} y={58} width={14} height={3.4} fill={ink} opacity={0.7} />
        <rect x={-72} y={61.4} width={42} height={0.8} fill={ink} opacity={0.5} />
      </g>
      {/* fold creases + panel shading */}
      {[-57, 0, 57].map((fx, i) => (
        <g key={i}>
          <Crease x1={fx} y1={-54} x2={fx} y2={74} color={paper} opacity={0.7} />
          <rect x={fx + 1} y={-54} width={7} height={128} fill={withAlpha(p.paperDark, 0.035)} />
        </g>
      ))}
      <CornerFold x={81} y={74} size={16} paper={paper} />
      <Speckles x={-82} y={-54} w={162} h={126} color={p.paperDark} count={18} opacity={0.12} seed={51} />
    </g>
  );
};

const Telegram: ObjectArt = ({ palette: p }) => {
  const paper = p.paperBase;
  const ink = p.inkPrimary;
  const header = p.accentSecondary;
  const strips = [
    { y: -12, rot: -0.7, w: 138, widths: [0.98, 0.9, 0.96, 0.62] },
    { y: 8, rot: 0.5, w: 132, widths: [0.92, 0.98, 0.78] },
    { y: 28, rot: -0.4, w: 118, widths: [0.96, 0.86, 0.52] },
  ];
  return (
    <g transform="rotate(-2.5 0 0)">
      <Ground p={p} rx={84} ry={8} opacity={0.15} />
      <Piece d={rectPath(0, 14, 168, 116, 1)} fill={paper} depth={3} />
      {/* header band */}
      <rect x={-84} y={-44} width={168} height={19} fill={header} />
      <rect x={-84} y={-25.5} width={168} height={1.2} fill={p.goldHighlight} opacity={0.8} />
      <rect x={-74} y={-39} width={34} height={2.6} fill={paper} opacity={0.9} />
      <rect x={-74} y={-33.5} width={24} height={1.8} fill={paper} opacity={0.6} />
      <circle cx={-78} cy={-34.5} r={3.2} fill="none" stroke={paper} strokeWidth={1.1} opacity={0.8} />
      <rect x={34} y={-39} width={26} height={1.6} fill={paper} opacity={0.55} />
      <rect x={34} y={-35} width={18} height={1.4} fill={paper} opacity={0.4} />
      {/* stamp + postmark */}
      <Stamp p={p} x={68} y={-34} w={22} h={17} fill={p.accentPrimary} />
      <g opacity={0.5}>
        <circle cx={52} cy={-34} r={9.5} fill="none" stroke={paper} strokeWidth={1.2} />
        <path d="M 42 -38 Q 47 -34 42 -30 M 37 -38 Q 42 -34 37 -30" fill="none" stroke={paper} strokeWidth={0.8} />
      </g>
      {/* torn left edge */}
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M -84 ${-20 + i * 13} l 5 3 l -5 3 Z`} fill={paper} stroke={withAlpha(shade(paper, -0.4), 0.4)} strokeWidth={0.5} />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={-79} cy={-8 + i * 16} r={2} fill={p.paperWarm} stroke={withAlpha(p.paperDark, 0.35)} strokeWidth={0.6} />
      ))}
      {/* pasted message strips */}
      {strips.map((s, si) => (
        <g key={si} transform={`rotate(${s.rot} 4 ${s.y})`}>
          <rect x={4 - s.w / 2 + 2} y={s.y + 2.4} width={s.w} height={16} fill={withAlpha(p.paperDark, 0.16)} rx={1} />
          <rect x={4 - s.w / 2} y={s.y} width={s.w} height={16} rx={1} fill={p.paperWarm} stroke={withAlpha(shade(p.paperWarm, -0.45), 0.45)} strokeWidth={0.7} />
          <InkLines
            x={4 - s.w / 2 + 7}
            y={s.y + 4.2}
            w={s.w - 16}
            count={s.widths.length}
            gap={3.6}
            color={ink}
            thickness={1.4}
            opacity={0.55}
            widths={s.widths}
          />
          <rect x={4 - s.w / 2 - 3} y={s.y + 4} width={6} height={8} fill={withAlpha(paper, 0.65)} transform={`rotate(-14 ${4 - s.w / 2} ${s.y + 8})`} />
          <rect x={4 + s.w / 2 - 3} y={s.y + 4} width={6} height={8} fill={withAlpha(paper, 0.65)} transform={`rotate(12 ${4 + s.w / 2} ${s.y + 8})`} />
        </g>
      ))}
      {/* closing lines + signature */}
      <InkLines x={-66} y={50} w={94} count={2} gap={6} color={ink} thickness={1.5} opacity={0.5} widths={[0.9, 0.55]} />
      <Cursive x={-66} y={63} w={46} color={ink} seed={2} opacity={0.7} size={2.6} />
      {/* priority tag */}
      <g transform="rotate(5 58 56)">
        <rect x={40} y={50} width={38} height={12} rx={1} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.7} />
        <rect x={44} y={53.4} width={22} height={1.6} fill={paper} opacity={0.9} />
        <rect x={44} y={57} width={14} height={1.2} fill={paper} opacity={0.6} />
      </g>
      <Speckles x={-78} y={-22} w={152} h={90} color={p.paperDark} count={14} opacity={0.12} seed={61} />
      <line x1={-83} y1={-42} x2={-83} y2={68} stroke={withAlpha(paper, 0.6)} strokeWidth={1} />
    </g>
  );
};

const Passport: ObjectArt = ({ palette: p }) => {
  const cover = p.accentSecondary;
  const gold = p.goldHighlight;
  const page = p.paperBase;
  return (
    <g transform="rotate(2 0 0)">
      <Ground p={p} rx={56} ry={8} opacity={0.18} />
      {/* page block */}
      <Piece d={rectPath(5, 8, 100, 142, 4)} fill={page} depth={4} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={54} y1={-54 + i * 14} x2={57} y2={-54 + i * 14} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.6} />
      ))}
      <rect x={-47} y={80} width={100} height={2.2} fill={shade(page, -0.14)} />
      {/* cover */}
      <Piece d={rectPath(0, 6, 104, 146, 5)} fill={cover} depth={4} />
      <rect x={-52} y={-61} width={10} height={134} fill={shade(cover, -0.2)} />
      <line x1={-42} y1={-61} x2={-42} y2={73} stroke={withAlpha(gold, 0.5)} strokeWidth={0.9} />
      {/* stitched + gilt borders */}
      <rect x={-44} y={-56} width={88} height={124} rx={3} fill="none" stroke={withAlpha(gold, 0.5)} strokeWidth={0.8} strokeDasharray="2 2.6" />
      <rect x={-41} y={-53} width={82} height={118} rx={2} fill="none" stroke={withAlpha(gold, 0.85)} strokeWidth={1.2} />
      <rect x={-38} y={-50} width={76} height={112} rx={2} fill="none" stroke={withAlpha(gold, 0.4)} strokeWidth={0.6} />
      {/* top titling bars */}
      <rect x={-21} y={-45} width={42} height={2.6} fill={gold} opacity={0.9} />
      <rect x={-15} y={-40} width={30} height={1.8} fill={gold} opacity={0.6} />
      {/* emblem: globe + star + laurels */}
      <g>
        <circle cx={0} cy={-17} r={19} fill="none" stroke={gold} strokeWidth={1.6} />
        <circle cx={0} cy={-17} r={16} fill="none" stroke={withAlpha(gold, 0.5)} strokeWidth={0.7} />
        <circle cx={0} cy={-17} r={13} fill={shade(cover, 0.16)} stroke={withAlpha(gold, 0.7)} strokeWidth={0.7} />
        {[-8, 0, 8].map((oy) => (
          <ellipse key={oy} cx={0} cy={-17 + oy} rx={13 * Math.cos((oy / 13) * 0.7)} ry={2.4} fill="none" stroke={withAlpha(gold, 0.55)} strokeWidth={0.6} />
        ))}
        <path d="M 0 -30 Q 6 -17 0 -4 Q -6 -17 0 -30" fill="none" stroke={withAlpha(gold, 0.55)} strokeWidth={0.6} />
        <path d="M -9 -26 Q -13 -17 -9 -8 M 9 -26 Q 13 -17 9 -8" fill="none" stroke={withAlpha(gold, 0.5)} strokeWidth={0.6} />
        <path d={polyPath([[0, -45], [1.8, -40.5], [6.6, -40.2], [2.8, -37], [4, -32.4], [0, -35], [-4, -32.4], [-2.8, -37], [-6.6, -40.2], [-1.8, -40.5]])} fill={gold} />
        {/* laurel sprigs */}
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M ${s * 24} 2 Q ${s * 32} -8 ${s * 28} -20`} fill="none" stroke={gold} strokeWidth={1} opacity={0.85} />
            {[0, 1, 2, 3].map((i) => (
              <ellipse
                key={i}
                cx={s * (26 + i * 0.9)}
                cy={-2 - i * 5.4}
                rx={3.2}
                ry={1.5}
                fill={gold}
                opacity={0.85}
                transform={`rotate(${s * (34 + i * 8)} ${s * (26 + i * 0.9)} ${-2 - i * 5.4})`}
              />
            ))}
          </g>
        ))}
      </g>
      {/* photo window */}
      <g>
        <rect x={-32} y={22} width={40} height={46} rx={1.5} fill={p.skyTop} stroke={gold} strokeWidth={1.4} />
        <rect x={-29} y={25} width={34} height={40} fill={mix(p.skyTop, page, 0.5)} />
        <circle cx={-12} cy={38} r={7.4} fill={p.inkSecondary} opacity={0.85} />
        <path d="M -25 65 Q -25 50 -12 50 Q 1 50 1 65 Z" fill={p.inkSecondary} opacity={0.85} />
        <rect x={-32} y={22} width={40} height={46} rx={1.5} fill="none" stroke={withAlpha(gold, 0.6)} strokeWidth={0.7} />
        {[
          [-35, 19],
          [11, 19],
          [-35, 71],
          [11, 71],
        ].map(([cx, cy], i) => (
          <rect key={i} x={cx} y={cy} width={5} height={5} rx={0.8} fill={gold} opacity={0.85} />
        ))}
      </g>
      {/* bottom bars */}
      <rect x={-19} y={55} width={38} height={2} fill={gold} opacity={0.8} />
      <rect x={-12} y={60} width={24} height={1.5} fill={gold} opacity={0.55} />
      {/* visa stamp */}
      <g transform="rotate(-12 30 38)" opacity={0.88}>
        <rect x={9} y={22} width={44} height={33} rx={2} fill={withAlpha(p.accentPrimary, 0.9)} stroke={withAlpha(page, 0.85)} strokeWidth={1.4} />
        <rect x={13} y={26} width={36} height={25} rx={1} fill="none" stroke={withAlpha(page, 0.7)} strokeWidth={0.8} strokeDasharray="2 2" />
        <path d={polyPath([[31, 30], [33.2, 35], [38.6, 35], [34.2, 38.4], [35.8, 43.6], [31, 40.6], [26.2, 43.6], [27.8, 38.4], [23.4, 35], [28.8, 35]])} fill={withAlpha(page, 0.85)} />
        <rect x={17} y={46} width={20} height={1.4} fill={withAlpha(page, 0.8)} />
      </g>
      {/* corner stitching */}
      {[
        [-41, -53, 1, 1],
        [41, -53, -1, 1],
        [-41, 65, 1, -1],
        [41, 65, -1, -1],
      ].map(([cx, cy, sx, sy], i) => (
        <path key={i} d={`M ${cx + sx * 8} ${cy} L ${cx} ${cy} L ${cx} ${cy + sy * 8}`} fill="none" stroke={withAlpha(gold, 0.8)} strokeWidth={1.1} strokeDasharray="1.8 1.8" />
      ))}
      <Speckles x={-40} y={-52} w={80} h={114} color={p.inkPrimary} count={10} opacity={0.1} seed={71} />
    </g>
  );
};

const Blueprint: ObjectArt = ({ palette: p }) => {
  const line = p.paperBase;
  return (
    <g transform="rotate(-2 0 0)">
      <Ground p={p} rx={88} ry={8} opacity={0.16} />
      <Piece d={rectPath(0, 8, 172, 138, 1.5)} fill={p.skyTop} depth={4} />
      {/* grid */}
      <g stroke={withAlpha(line, 0.1)} strokeWidth={0.6}>
        {[-80, -66, -52, -38, -24, -10, 4, 18, 32, 46, 60, 74].map((gx) => (
          <line key={`x${gx}`} x1={gx} y1={-55} x2={gx} y2={71} />
        ))}
        {[-52, -38, -24, -10, 4, 18, 32, 46, 60].map((gy) => (
          <line key={`y${gy}`} x1={-82} y1={gy} x2={82} y2={gy} />
        ))}
      </g>
      {/* sheet border */}
      <rect x={-80} y={-55} width={160} height={126} fill="none" stroke={withAlpha(line, 0.7)} strokeWidth={1.4} />
      <rect x={-77} y={-52} width={154} height={120} fill="none" stroke={withAlpha(line, 0.35)} strokeWidth={0.7} />
      {/* floor plan */}
      <g stroke={line} fill="none">
        <rect x={-58} y={-36} width={84} height={62} strokeWidth={2.2} />
        <rect x={-55} y={-33} width={78} height={56} strokeWidth={0.7} opacity={0.55} />
        <path d="M -32 -36 L -32 -18 M -32 -6 L -32 26" strokeWidth={1.8} />
        <path d="M -58 -10 L -44 -10 M -32 -10 L 12 -10" strokeWidth={1.8} />
        <path d="M 12 -36 L 12 -18 M 12 -6 L 12 26" strokeWidth={1.8} />
        <path d="M 26 -10 L 26 26" strokeWidth={1.2} opacity={0.8} />
        {/* door swings */}
        <path d="M -32 -18 A 12 12 0 0 1 -20 -6" strokeWidth={0.9} opacity={0.7} />
        <path d="M -44 -10 A 12 12 0 0 1 -32 2" strokeWidth={0.9} opacity={0.7} />
        <path d="M 12 -18 A 10 10 0 0 0 2 -8" strokeWidth={0.9} opacity={0.7} />
        {/* window ticks */}
        {[-46, -22, 0, 22].map((wx) => (
          <g key={wx}>
            <line x1={wx - 4} y1={-36} x2={wx - 4} y2={-41} strokeWidth={1} />
            <line x1={wx + 4} y1={-36} x2={wx + 4} y2={-41} strokeWidth={1} />
          </g>
        ))}
        {[-30, 18].map((wy) => (
          <g key={wy}>
            <line x1={-58} y1={wy - 4} x2={-63} y2={wy - 4} strokeWidth={1} />
            <line x1={-58} y1={wy + 4} x2={-63} y2={wy + 4} strokeWidth={1} />
          </g>
        ))}
        {/* stair hatching */}
        <rect x={2} y={-30} width={8} height={18} strokeWidth={0.9} opacity={0.8} />
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1={2} y1={-27 + i * 3.6} x2={10} y2={-27 + i * 3.6} strokeWidth={0.6} opacity={0.7} />
        ))}
      </g>
      {/* columns */}
      {[
        [44, -20],
        [44, 2],
        [66, -20],
      ].map(([cx, cy], i) => (
        <g key={i} stroke={line} fill="none">
          <circle cx={cx} cy={cy} r={6} strokeWidth={1.4} />
          <circle cx={cx} cy={cy} r={2.4} strokeWidth={0.8} />
          <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} strokeWidth={0.6} opacity={0.6} />
          <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 8} strokeWidth={0.6} opacity={0.6} />
        </g>
      ))}
      {/* room tags */}
      <rect x={-52} y={-24} width={14} height={1.6} fill={line} opacity={0.55} />
      <rect x={-52} y={-20} width={10} height={1.2} fill={line} opacity={0.35} />
      <rect x={-26} y={8} width={16} height={1.6} fill={line} opacity={0.5} />
      <rect x={18} y={8} width={12} height={1.4} fill={line} opacity={0.45} />
      {/* dimension lines */}
      <g stroke={withAlpha(line, 0.65)} strokeWidth={0.8}>
        <line x1={-58} y1={-48} x2={26} y2={-48} />
        <line x1={-58} y1={-52} x2={-58} y2={-44} />
        <line x1={26} y1={-52} x2={26} y2={-44} />
        <path d="M -58 -48 l 5 -2.4 v 4.8 Z M 26 -48 l -5 -2.4 v 4.8 Z" fill={line} stroke="none" />
        <line x1={-68} y1={-36} x2={-68} y2={26} />
        <line x1={-72} y1={-36} x2={-64} y2={-36} />
        <line x1={-72} y1={26} x2={-64} y2={26} />
      </g>
      <rect x={-38} y={-49} width={12} height={2} fill={line} opacity={0.5} />
      {/* compass arrow */}
      <g>
        <circle cx={64} cy={-42} r={9} fill="none" stroke={withAlpha(line, 0.7)} strokeWidth={1} />
        <path d={polyPath([[64, -49], [67, -41], [64, -43], [61, -41]])} fill={line} opacity={0.85} />
        <circle cx={64} cy={-42} r={1.4} fill={line} />
      </g>
      {/* title block */}
      <g>
        <rect x={38} y={40} width={42} height={26} fill={withAlpha(p.skyTop, 0.4)} stroke={line} strokeWidth={1.2} />
        <line x1={38} y1={48} x2={80} y2={48} stroke={line} strokeWidth={0.7} />
        <line x1={60} y1={48} x2={60} y2={66} stroke={line} strokeWidth={0.7} />
        <rect x={42} y={43} width={22} height={2.2} fill={line} opacity={0.8} />
        <rect x={42} y={52} width={14} height={1.4} fill={line} opacity={0.5} />
        <rect x={42} y={56} width={12} height={1.4} fill={line} opacity={0.5} />
        <rect x={42} y={60} width={10} height={1.4} fill={line} opacity={0.4} />
        <rect x={64} y={52} width={12} height={1.4} fill={line} opacity={0.5} />
        <rect x={64} y={56} width={9} height={1.4} fill={line} opacity={0.4} />
        <rect x={64} y={60} width={11} height={1.4} fill={line} opacity={0.4} />
      </g>
      {/* fold creases */}
      <line x1={-8} y1={-55} x2={-8} y2={71} stroke={withAlpha(line, 0.22)} strokeWidth={0.8} strokeDasharray="5 4" />
      <line x1={-80} y1={16} x2={80} y2={16} stroke={withAlpha(line, 0.22)} strokeWidth={0.8} strokeDasharray="5 4" />
      {/* curled corner */}
      <g>
        <path d={polyPath([[80, -55], [64, -55], [80, -39]])} fill={p.paperBase} opacity={0.95} />
        <path d="M 64 -55 L 80 -39" stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.8} />
        <path d={polyPath([[80, -55], [72, -55], [80, -47]])} fill={shade(p.paperBase, -0.2)} opacity={0.8} />
      </g>
      <Speckles x={-78} y={-53} w={156} h={122} color={line} count={14} opacity={0.14} seed={81} />
    </g>
  );
};

const CensusRoll: ObjectArt = ({ palette: p }) => {
  const paper = p.paperWarm;
  const ink = p.inkSecondary;
  const columns = [-44, -22, 0, 22, 44];
  const rows = Array.from({ length: 11 }, (_, i) => -42 + i * 9);
  return (
    <g transform="rotate(1 0 0)">
      <Ground p={p} rx={88} ry={9} opacity={0.17} />
      {/* rollers */}
      {[-82, 82].map((rx) => (
        <g key={rx}>
          <rect x={rx - 5} y={-80} width={10} height={160} rx={4} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.8} />
          <ellipse cx={rx} cy={-80} rx={5} ry={3.2} fill={shade(p.paperDark, 0.16)} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
          <ellipse cx={rx} cy={80} rx={5} ry={3.2} fill={shade(p.paperDark, -0.1)} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
          <circle cx={rx} cy={-86} r={3.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.7} />
          <circle cx={rx} cy={86} r={3.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.7} />
          <line x1={rx - 4.4} y1={-72} x2={rx - 4.4} y2={72} stroke={withAlpha(p.paperBase, 0.28)} strokeWidth={1.2} />
        </g>
      ))}
      {/* unrolled sheet */}
      <Piece d="M -74 -66 Q 0 -71 74 -66 L 74 66 Q 0 71 -74 66 Z" fill={paper} depth={4} />
      {/* curl shading at rollers */}
      <rect x={-74} y={-64} width={9} height={128} fill={withAlpha(p.paperDark, 0.16)} />
      <rect x={65} y={-64} width={9} height={128} fill={withAlpha(p.paperDark, 0.14)} />
      <line x1={-65} y1={-64} x2={-65} y2={64} stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={1} />
      {/* header */}
      <rect x={-68} y={-60} width={136} height={12} fill={p.accentPrimary} />
      <rect x={-68} y={-47.4} width={136} height={0.9} fill={withAlpha(p.paperBase, 0.55)} />
      {[-60, -38, -16, 6, 28, 50].map((hx, i) => (
        <rect key={i} x={hx} y={-55.6} width={i === 0 ? 10 : 9} height={2.2} fill={paper} opacity={0.85} />
      ))}
      {/* table rules */}
      <g stroke={withAlpha(ink, 0.4)} strokeWidth={0.7}>
        {columns.map((cx) => (
          <line key={cx} x1={cx} y1={-46} x2={cx} y2={62} />
        ))}
        {rows.map((ry) => (
          <line key={ry} x1={-68} y1={ry} x2={68} y2={ry} />
        ))}
        <line x1={-68} y1={62} x2={68} y2={62} strokeWidth={1.1} />
      </g>
      {/* entries */}
      {rows.slice(0, 10).map((ry, ri) => (
        <g key={ri}>
          {[-66, -42, -20, 2, 24].map((cx, ci) => {
            const lw = 10 + ((ri * 5 + ci * 7) % 9);
            return <rect key={ci} x={cx} y={ry + 3.4} width={lw} height={1.4} fill={ink} opacity={0.5} />;
          })}
          <Tally x={47} y={ry + 7} color={ink} count={ri % 4 === 0 ? 5 : 4} h={4.6} />
          {ri % 3 === 1 && <Tally x={55} y={ry + 7} color={ink} count={3} h={4.6} />}
        </g>
      ))}
      {/* totals row */}
      <rect x={-66} y={54} width={22} height={2.4} fill={ink} opacity={0.7} />
      <rect x={46} y={54} width={18} height={2.4} fill={ink} opacity={0.7} />
      <rect x={-20} y={54} width={30} height={1.6} fill={ink} opacity={0.4} />
      {/* stains */}
      <ellipse cx={-36} cy={22} rx={15} ry={8} fill={withAlpha(p.water, 0.08)} />
      <ellipse cx={30} cy={-12} rx={10} ry={6} fill={withAlpha(p.water, 0.07)} />
      {/* hanging tag */}
      <g transform="rotate(12 56 68)">
        <path d="M 52 62 Q 54 56 58 58" fill="none" stroke={p.inkSecondary} strokeWidth={0.9} />
        <circle cx={58} cy={57} r={3} fill="none" stroke={p.goldHighlight} strokeWidth={1.4} />
        <rect x={50} y={60} width={18} height={12} rx={1} fill={p.paperBase} stroke={withAlpha(ink, 0.45)} strokeWidth={0.7} />
        <rect x={53} y={63.4} width={11} height={1.3} fill={ink} opacity={0.55} />
        <rect x={53} y={66.4} width={7} height={1.1} fill={ink} opacity={0.4} />
      </g>
      <Speckles x={-66} y={-44} w={132} h={104} color={p.paperDark} count={22} opacity={0.13} seed={91} />
    </g>
  );
};

const Banknote: ObjectArt = ({ palette: p }) => {
  const paper = p.paperBase;
  const green = p.foliage;
  const ink = p.inkSecondary;
  const wave = (y0: number, amp: number) => {
    let d = `M -84 ${y0}`;
    for (let i = 1; i <= 48; i++) {
      const x = -84 + i * 3.5;
      d += ` L ${x.toFixed(1)} ${(y0 + Math.sin(i * 0.8) * amp).toFixed(1)}`;
    }
    return d;
  };
  return (
    <g transform="rotate(-3 0 0)">
      <Ground p={p} rx={86} ry={8} opacity={0.15} />
      <Piece d={rectPath(0, 16, 176, 108, 6)} fill={paper} depth={3} />
      {/* engraved borders */}
      <rect x={-83} y={-33} width={166} height={98} rx={5} fill="none" stroke={green} strokeWidth={1.8} />
      <rect x={-79} y={-29} width={158} height={90} rx={4} fill="none" stroke={withAlpha(green, 0.55)} strokeWidth={0.8} strokeDasharray="3 2" />
      <rect x={-76} y={-26} width={152} height={84} rx={3} fill="none" stroke={withAlpha(green, 0.35)} strokeWidth={0.6} />
      <path d={wave(-24, 1.8)} fill="none" stroke={withAlpha(green, 0.4)} strokeWidth={0.7} />
      <path d={wave(56, 1.8)} fill="none" stroke={withAlpha(green, 0.4)} strokeWidth={0.7} />
      {/* corner rosettes */}
      {[
        [-68, -16],
        [68, -16],
        [-68, 48],
        [68, 48],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={10.5} fill={shade(paper, -0.03)} stroke={green} strokeWidth={1} />
          <circle cx={cx} cy={cy} r={7.4} fill="none" stroke={withAlpha(green, 0.6)} strokeWidth={0.7} />
          {Array.from({ length: 16 }, (_, k) => {
            const a = (k / 16) * Math.PI * 2;
            return (
              <line
                key={k}
                x1={cx + Math.cos(a) * 3.2}
                y1={cy + Math.sin(a) * 3.2}
                x2={cx + Math.cos(a) * 6.6}
                y2={cy + Math.sin(a) * 6.6}
                stroke={withAlpha(green, 0.5)}
                strokeWidth={0.6}
              />
            );
          })}
          <circle cx={cx} cy={cy} r={2.2} fill={green} opacity={0.8} />
        </g>
      ))}
      {/* central portrait oval */}
      <g>
        <ellipse cx={-6} cy={16} rx={28} ry={33} fill={p.paperWarm} stroke={green} strokeWidth={1.6} />
        <ellipse cx={-6} cy={16} rx={23.5} ry={28.5} fill="none" stroke={withAlpha(green, 0.6)} strokeWidth={0.8} />
        <circle cx={-6} cy={7} r={9} fill={ink} opacity={0.82} />
        <path d="M -24 38 Q -24 20 -6 20 Q 12 20 12 38 Z" fill={ink} opacity={0.82} />
        <path d="M -12 30 Q -6 34 0 30" fill="none" stroke={withAlpha(paper, 0.6)} strokeWidth={0.9} />
        <path d="M -6 2 Q -2 -1 2 2" fill="none" stroke={withAlpha(paper, 0.4)} strokeWidth={0.8} />
        <path d="M -24 24 Q -6 30 12 24" fill="none" stroke={withAlpha(green, 0.5)} strokeWidth={0.7} />
      </g>
      {/* laurel side sprigs */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M ${s * 30} 36 Q ${s * 40} 16 ${s * 34} -2`} fill="none" stroke={green} strokeWidth={1.1} opacity={0.8} />
          {[0, 1, 2, 3].map((i) => (
            <ellipse
              key={i}
              cx={s * (34 + i * 0.6)}
              cy={28 - i * 8}
              rx={3.8}
              ry={1.7}
              fill={green}
              opacity={0.7}
              transform={`rotate(${s * (30 + i * 10)} ${s * (34 + i * 0.6)} ${28 - i * 8})`}
            />
          ))}
        </g>
      ))}
      {/* top cartouche */}
      <g>
        <rect x={-22} y={-31} width={44} height={13} rx={2} fill={p.paperWarm} stroke={withAlpha(p.goldHighlight, 0.9)} strokeWidth={1} />
        <rect x={-17} y={-27.4} width={24} height={2} fill={ink} opacity={0.65} />
        <rect x={-13} y={-23.6} width={16} height={1.4} fill={ink} opacity={0.45} />
      </g>
      {/* bottom gold seal */}
      <g>
        <circle cx={0} cy={54} r={9} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.9} />
        <circle cx={0} cy={54} r={6.4} fill="none" stroke={withAlpha(paper, 0.55)} strokeWidth={0.8} />
        <path d={polyPath([[0, 49], [1.3, 52.4], [5, 52.6], [2.2, 54.8], [3.1, 58], [0, 56], [-3.1, 58], [-2.2, 54.8], [-5, 52.6], [-1.3, 52.4]])} fill={shade(p.goldHighlight, -0.35)} />
      </g>
      {/* serial bars + corner panels */}
      <rect x={-79} y={-22} width={18} height={1.3} fill={ink} opacity={0.55} />
      <rect x={-79} y={-19} width={12} height={1.1} fill={ink} opacity={0.4} />
      <rect x={61} y={52} width={18} height={1.3} fill={ink} opacity={0.55} />
      <rect x={61} y={55} width={12} height={1.1} fill={ink} opacity={0.4} />
      <g opacity={0.7}>
        <rect x={-50} y={52} width={12} height={7} rx={1} fill="none" stroke={green} strokeWidth={0.8} />
        <rect x={-47.5} y={54} width={7} height={1.2} fill={green} />
        <rect x={-47.5} y={56.4} width={4.5} height={1} fill={green} />
      </g>
      <CornerFold x={-84} y={70} size={13} paper={paper} />
      <Speckles x={-80} y={-32} w={160} h={96} color={p.paperDark} count={14} opacity={0.1} seed={101} />
      <ellipse cx={30} cy={30} rx={26} ry={18} fill={withAlpha(p.goldHighlight, 0.07)} />
    </g>
  );
};

const Postcard: ObjectArt = ({ palette: p }) => {
  const paper = p.paperWarm;
  const ink = p.inkSecondary;
  return (
    <g transform="rotate(3 0 0)">
      <Ground p={p} rx={84} ry={8} opacity={0.15} />
      <Piece d={rectPath(0, 12, 168, 120, 2)} fill={paper} depth={3} />
      <rect x={-79} y={-43} width={158} height={110} rx={1} fill="none" stroke={withAlpha(shade(paper, -0.45), 0.35)} strokeWidth={0.8} />
      {/* picture panel */}
      <g>
        <rect x={-80} y={-40} width={80} height={86} fill={mix(p.skyTop, p.paperBase, 0.3)} />
        <circle cx={-54} cy={-22} r={11} fill={withAlpha(p.goldHighlight, 0.22)} />
        <circle cx={-54} cy={-22} r={7.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.6} />
        {/* distant hills */}
        <path d={polyPath([[-80, 20], [-66, 2], [-52, 14], [-34, -6], [-14, 18], [0, 8], [0, 46], [-80, 46]])} fill={shade(p.foliage, 0.35)} opacity={0.85} />
        <path d={polyPath([[-80, 30], [-62, 16], [-44, 28], [-24, 14], [-4, 26], [0, 22], [0, 46], [-80, 46]])} fill={shade(p.foliage, -0.05)} opacity={0.9} />
        {/* water */}
        <path d="M -80 34 Q -60 30 -40 34 Q -20 38 0 34 L 0 46 L -80 46 Z" fill={p.water} opacity={0.9} />
        <path d="M -72 38 q 6 -2 12 0 M -50 41 q 6 -2 12 0 M -28 38 q 6 -2 12 0" fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={0.8} />
        {/* sailboat */}
        <g>
          <path d="M -36 36 L -20 36 L -23 41 L -33 41 Z" fill={p.paperDark} />
          <line x1={-28} y1={36} x2={-28} y2={18} stroke={p.paperDark} strokeWidth={1.2} />
          <path d="M -27 19 L -27 34 L -16 34 Z" fill={p.paperBase} opacity={0.95} />
          <path d="M -29 22 L -29 34 L -38 34 Z" fill={shade(p.paperBase, -0.06)} opacity={0.9} />
        </g>
        {/* birds */}
        <path d="M -24 -28 q 4 -4 8 0 q 4 -4 8 0 M -46 -32 q 3 -3 6 0 q 3 -3 6 0" fill="none" stroke={withAlpha(ink, 0.55)} strokeWidth={0.9} />
        {/* frame + caption */}
        <rect x={-80} y={-40} width={80} height={86} fill="none" stroke={p.paperBase} strokeWidth={2.2} />
        <rect x={-80} y={-40} width={80} height={86} fill="none" stroke={withAlpha(shade(paper, -0.45), 0.4)} strokeWidth={0.7} />
        <rect x={-56} y={35} width={32} height={2.2} fill={p.paperBase} opacity={0.85} />
      </g>
      {/* divider */}
      <line x1={8} y1={-40} x2={8} y2={46} stroke={withAlpha(ink, 0.5)} strokeWidth={1} />
      {/* stamp + postmark */}
      <Stamp p={p} x={64} y={-27} w={26} h={21} fill={p.accentPrimary} />
      <g opacity={0.5}>
        <circle cx={40} cy={-25} r={11} fill="none" stroke={ink} strokeWidth={1.3} />
        <circle cx={40} cy={-25} r={7.8} fill="none" stroke={ink} strokeWidth={0.7} />
        <path d="M 22 -30 Q 29 -25 22 -20 M 15 -30 Q 22 -25 15 -20" fill="none" stroke={ink} strokeWidth={0.9} />
      </g>
      {/* address lines */}
      <InkLines x={18} y={4} w={58} count={3} gap={12} color={p.inkPrimary} thickness={2} opacity={0.5} widths={[1, 0.88, 0.96]} />
      <rect x={18} y={44} width={30} height={1.5} fill={ink} opacity={0.35} />
      {/* corner wear */}
      <path d="M -84 -48 L -74 -48 L -84 -38 Z" fill={shade(paper, -0.08)} opacity={0.7} />
      <path d="M 84 72 L 74 72 L 84 62 Z" fill={shade(paper, -0.08)} opacity={0.7} />
      <Speckles x={-78} y={-42} w={156} h={108} color={p.paperDark} count={16} opacity={0.12} seed={111} />
    </g>
  );
};

const Diary: ObjectArt = ({ palette: p }) => {
  const cover = p.accentPrimary;
  const gold = p.goldHighlight;
  return (
    <g transform="rotate(-4 0 0)">
      <Ground p={p} rx={58} ry={8} opacity={0.18} />
      {/* page block */}
      <Piece d={rectPath(4, 8, 96, 138, 3)} fill={p.paperBase} depth={4} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={50} y1={-56 + i * 14} x2={53} y2={-56 + i * 14} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.6} />
      ))}
      <rect x={-44} y={78} width={96} height={2.2} fill={shade(p.paperBase, -0.14)} />
      {/* cover */}
      <Piece d={rectPath(0, 6, 100, 142, 4)} fill={cover} depth={4} />
      <rect x={-50} y={-65} width={11} height={142} fill={shade(cover, -0.2)} />
      {[-44, -4, 36].map((y) => (
        <g key={y}>
          <rect x={-51} y={y - 2} width={13} height={4} rx={1} fill={shade(cover, -0.08)} stroke={withAlpha(gold, 0.6)} strokeWidth={0.5} />
          <line x1={-50} y1={y + 2} x2={-39} y2={y + 2} stroke={withAlpha(p.inkPrimary, 0.3)} strokeWidth={0.6} />
        </g>
      ))}
      <line x1={-38} y1={-65} x2={-38} y2={77} stroke={withAlpha(shade(cover, 0.3), 0.45)} strokeWidth={1} />
      {/* embossed frame */}
      <rect x={-31} y={-58} width={82} height={128} rx={2} fill="none" stroke={withAlpha(shade(cover, 0.35), 0.75)} strokeWidth={1.2} />
      <rect x={-27} y={-54} width={74} height={120} rx={1.5} fill="none" stroke={withAlpha(shade(cover, -0.25), 0.5)} strokeWidth={0.8} />
      {/* medallion */}
      <g>
        <circle cx={10} cy={-18} r={15} fill={shade(cover, 0.05)} stroke={withAlpha(gold, 0.9)} strokeWidth={1.3} />
        <circle cx={10} cy={-18} r={11} fill="none" stroke={withAlpha(gold, 0.55)} strokeWidth={0.7} />
        <path
          d={polyPath([
            [10, -27],
            [12.2, -21.6],
            [18, -21.4],
            [13.4, -17.8],
            [15, -12.4],
            [10, -15.4],
            [5, -12.4],
            [6.6, -17.8],
            [2, -21.4],
            [7.8, -21.6],
          ])}
          fill={withAlpha(gold, 0.9)}
        />
        <circle cx={10} cy={-18} r={2} fill={shade(cover, 0.25)} />
      </g>
      {/* embossed rules */}
      <rect x={-8} y={26} width={36} height={1.6} fill={withAlpha(gold, 0.55)} />
      <rect x={-2} y={31} width={24} height={1.2} fill={withAlpha(gold, 0.35)} />
      {/* elastic closure */}
      <g>
        <rect x={28} y={-66} width={10} height={145} rx={2} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.8} />
        <rect x={30} y={-66} width={3} height={145} fill={withAlpha(p.paperBase, 0.25)} />
        <circle cx={33} cy={66} r={5.4} fill={gold} stroke={shade(gold, -0.5)} strokeWidth={0.8} />
        <circle cx={33} cy={66} r={2} fill={shade(gold, -0.35)} />
      </g>
      {/* corner protectors */}
      {[
        [-49, -64, 1, 1],
        [49, -64, -1, 1],
        [-49, 76, 1, -1],
        [49, 76, -1, -1],
      ].map(([cx, cy, sx, sy], i) => (
        <g key={i}>
          <path d={polyPath([[cx, cy], [cx + sx * 13, cy], [cx, cy + sy * 13]])} fill={gold} stroke={shade(gold, -0.45)} strokeWidth={0.6} />
          <circle cx={cx + sx * 4.4} cy={cy + sy * 4.4} r={1.2} fill={shade(gold, -0.35)} />
        </g>
      ))}
      {/* ribbon marker */}
      <path d={polyPath([[-10, 76], [-2, 76], [-2, 92], [-6, 88], [-10, 93]])} fill={gold} stroke={shade(gold, -0.45)} strokeWidth={0.7} />
      <line x1={-6} y1={77} x2={-6} y2={89} stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={0.8} />
      <Speckles x={-30} y={-56} w={78} h={124} color={p.inkPrimary} count={12} opacity={0.1} seed={121} />
    </g>
  );
};

const ContractDeed: ObjectArt = ({ palette: p }) => {
  const paper = p.paperBase;
  const ink = p.inkPrimary;
  const teeth: Array<[number, number]> = [];
  for (let i = 0; i <= 12; i++) teeth.push([-78 + i * 13, i % 2 === 0 ? -87 : -95]);
  const sheet = polyPath([...teeth, [78, 76], [-78, 76]]);
  return (
    <g transform="rotate(2 0 0)">
      <Ground p={p} rx={68} ry={8} opacity={0.16} />
      <Piece d={sheet} fill={paper} depth={4} />
      {/* inner rules */}
      <rect x={-69} y={-80} width={138} height={148} fill="none" stroke={withAlpha(p.inkSecondary, 0.45)} strokeWidth={1} />
      <rect x={-66} y={-77} width={132} height={142} fill="none" stroke={withAlpha(p.inkSecondary, 0.25)} strokeWidth={0.6} />
      {/* heading */}
      <rect x={-38} y={-70} width={76} height={4} fill={ink} opacity={0.85} />
      <rect x={-26} y={-62} width={52} height={2.4} fill={ink} opacity={0.6} />
      <line x1={-30} y1={-56} x2={30} y2={-56} stroke={withAlpha(ink, 0.5)} strokeWidth={1} />
      {/* clauses */}
      <InkLines
        x={-58}
        y={-48}
        w={116}
        count={9}
        gap={7}
        color={ink}
        thickness={1.5}
        opacity={0.48}
        widths={[0.98, 0.9, 0.96, 0.86, 0.94, 0.9, 0.98, 0.82, 0.62]}
      />
      <InkLines x={-50} y={20} w={100} count={3} gap={7} color={ink} thickness={1.5} opacity={0.42} widths={[0.96, 0.88, 0.7]} />
      {/* signature lines */}
      <line x1={-58} y1={44} x2={-4} y2={44} stroke={withAlpha(ink, 0.65)} strokeWidth={1} />
      <Cursive x={-54} y={38} w={40} color={ink} seed={4} opacity={0.8} size={2.8} />
      <line x1={10} y1={44} x2={62} y2={44} stroke={withAlpha(ink, 0.5)} strokeWidth={0.9} />
      <Cursive x={14} y={39} w={30} color={ink} seed={1} opacity={0.55} size={2.2} />
      <rect x={-58} y={49} width={26} height={1.4} fill={ink} opacity={0.35} />
      <rect x={10} y={49} width={20} height={1.4} fill={ink} opacity={0.35} />
      {/* hanging seal */}
      <g>
        <path d="M 38 58 L 46 58 L 44 74 L 40 74 Z" fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.45)} strokeWidth={0.7} />
        <path d="M 39 62 L 45 62 M 39 67 L 44 67" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={0.7} />
        <WaxSeal p={p} x={42} y={78} r={13} ribbon={false} />
        <circle cx={42} cy={78} r={4} fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={0.8} />
        <path d={polyPath([[42, 74], [43.4, 77], [46.6, 77.2], [44.2, 79.2], [45, 82.4], [42, 80.6], [39, 82.4], [39.8, 79.2], [37.4, 77.2], [40.6, 77]])} fill={p.goldHighlight} opacity={0.85} />
      </g>
      {/* notary stamp */}
      <g transform="rotate(-14 -44 58)" opacity={0.72}>
        <circle cx={-44} cy={58} r={15} fill="none" stroke={p.accentSecondary} strokeWidth={1.5} />
        <circle cx={-44} cy={58} r={11.4} fill="none" stroke={p.accentSecondary} strokeWidth={0.8} />
        <circle cx={-44} cy={58} r={4} fill={p.accentSecondary} opacity={0.7} />
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={-44 + Math.cos(a) * 6.4}
              y1={58 + Math.sin(a) * 6.4}
              x2={-44 + Math.cos(a) * 9.6}
              y2={58 + Math.sin(a) * 9.6}
              stroke={p.accentSecondary}
              strokeWidth={0.7}
            />
          );
        })}
      </g>
      {/* folds + wear */}
      <Crease x1={-69} y1={-18} x2={69} y2={-18} color={paper} opacity={0.5} />
      <Crease x1={-69} y1={26} x2={69} y2={26} color={paper} opacity={0.45} />
      <CornerFold x={78} y={76} size={16} paper={paper} />
      <path d="M -78 -87 l 3 5 l -3 4" fill="none" stroke={withAlpha(p.paperDark, 0.3)} strokeWidth={0.8} />
      <Speckles x={-66} y={-78} w={132} h={148} color={p.paperDark} count={20} opacity={0.13} seed={131} />
    </g>
  );
};

const InvitationCard: ObjectArt = ({ palette: p }) => {
  const gold = p.goldHighlight;
  const paper = p.paperBase;
  const filigree = (cx: number, cy: number, sx: number, sy: number) => (
    <g key={`${cx}-${cy}`}>
      <path
        d={`M ${cx + sx * 15} ${cy} Q ${cx + sx * 6} ${cy} ${cx} ${cy + sy * 6} L ${cx} ${cy + sy * 15}`}
        fill="none"
        stroke={gold}
        strokeWidth={1}
        opacity={0.85}
      />
      <path
        d={`M ${cx + sx * 10} ${cy + sy * 3} Q ${cx + sx * 3} ${cy + sy * 3} ${cx + sx * 3} ${cy + sy * 10}`}
        fill="none"
        stroke={withAlpha(gold, 0.7)}
        strokeWidth={0.8}
      />
      <circle cx={cx + sx * 3} cy={cy + sy * 3} r={1.2} fill={gold} />
      <ellipse
        cx={cx + sx * 8}
        cy={cy + sy * 1.5}
        rx={2.8}
        ry={1.3}
        fill={gold}
        opacity={0.75}
        transform={`rotate(${sx * sy * 40} ${cx + sx * 8} ${cy + sy * 1.5})`}
      />
    </g>
  );
  return (
    <g transform="rotate(-3 0 0)">
      <Ground p={p} rx={80} ry={8} opacity={0.15} />
      {/* backing card */}
      <Piece d={rectPath(0, 14, 148, 116, 4)} fill={p.paperWarm} depth={3} />
      <Piece d={rectPath(0, 10, 136, 104, 3)} fill={paper} depth={2} />
      {/* gilt borders */}
      <rect x={-61} y={-37} width={122} height={94} rx={2} fill="none" stroke={gold} strokeWidth={1.5} />
      <rect x={-57} y={-33} width={114} height={86} rx={1.5} fill="none" stroke={withAlpha(gold, 0.55)} strokeWidth={0.7} />
      <rect x={-63} y={-39} width={126} height={98} rx={2.5} fill="none" stroke={withAlpha(gold, 0.3)} strokeWidth={0.6} />
      {/* corner filigree */}
      {filigree(-57, -33, 1, 1)}
      {filigree(57, -33, -1, 1)}
      {filigree(-57, 53, 1, -1)}
      {filigree(57, 53, -1, -1)}
      {/* top ribbon banner */}
      <Ribbon p={p} x={0} y={-29} w={78} h={13} fill={p.accentPrimary} />
      <rect x={-30} y={-32} width={24} height={1.6} fill={withAlpha(paper, 0.75)} />
      <rect x={-24} y={-27.4} width={16} height={1.3} fill={withAlpha(paper, 0.5)} />
      {/* laurel wreath */}
      <g>
        <circle cx={0} cy={2} r={17} fill={withAlpha(gold, 0.08)} stroke={withAlpha(gold, 0.5)} strokeWidth={0.8} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M ${s * 3} 18 Q ${s * 18} 16 ${s * 16} 2 Q ${s * 14} -10 ${s * 2} -14`} fill="none" stroke={gold} strokeWidth={1} opacity={0.8} />
            {[0, 1, 2, 3, 4].map((i) => {
              const a = 0.4 + i * 0.52;
              const lx = s * Math.sin(a) * 14;
              const ly = 14 - i * 6;
              return (
                <ellipse
                  key={i}
                  cx={lx + s * 3}
                  cy={ly}
                  rx={3.4}
                  ry={1.5}
                  fill={gold}
                  opacity={0.75}
                  transform={`rotate(${s * (40 + i * 12)} ${lx + s * 3} ${ly})`}
                />
              );
            })}
          </g>
        ))}
        <path
          d={polyPath([
            [0, -8],
            [2, -2.6],
            [7.8, -2.4],
            [3.2, 1.2],
            [4.8, 6.6],
            [0, 3.6],
            [-4.8, 6.6],
            [-3.2, 1.2],
            [-7.8, -2.4],
            [-2, -2.6],
          ])}
          fill={gold}
          stroke={shade(gold, -0.35)}
          strokeWidth={0.6}
        />
        {/* ribbon tails */}
        <path d={polyPath([[-4, 16], [-9, 18], [-14, 30], [-9, 32], [-6, 27], [-4, 31], [0, 19]])} fill={p.accentPrimary} opacity={0.92} />
        <path d={polyPath([[4, 16], [9, 18], [14, 30], [9, 32], [6, 27], [4, 31], [0, 19]])} fill={shade(p.accentPrimary, -0.1)} opacity={0.92} />
      </g>
      {/* wording bars */}
      <rect x={-27} y={23} width={54} height={2.6} fill={p.inkPrimary} opacity={0.8} />
      <rect x={-20} y={30} width={40} height={1.8} fill={p.inkSecondary} opacity={0.55} />
      <rect x={-15} y={36} width={30} height={1.4} fill={p.inkSecondary} opacity={0.42} />
      <path d={polyPath([[-3, 18], [0, 21], [3, 18], [0, 15]])} fill={gold} opacity={0.9} />
      <rect x={-11} y={46} width={22} height={1.4} fill={p.inkSecondary} opacity={0.4} />
      {/* embossed edge */}
      <rect x={-67} y={-43} width={134} height={108} rx={3} fill="none" stroke={withAlpha(paper, 0.7)} strokeWidth={1.4} />
      <Speckles x={-60} y={-36} w={120} h={92} color={p.paperDark} count={10} opacity={0.1} seed={141} />
    </g>
  );
};

const Atlas: ObjectArt = ({ palette: p }) => {
  const paper = p.paperBase;
  const ink = p.inkSecondary;
  return (
    <g transform="rotate(-1 0 0)">
      <Ground p={p} rx={88} ry={9} opacity={0.17} />
      {/* cover + page stack */}
      <Piece d={rectPath(0, 8, 184, 136, 4)} fill={p.paperDark} depth={4} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M -92 ${54 + i * 2} C -90 ${66 + i * 2} -58 ${76 + i * 2} 0 ${68 + i * 2} C 58 ${76 + i * 2} 90 ${66 + i * 2} 92 ${54 + i * 2}`}
          fill="none"
          stroke={shade(p.paperBase, -0.08 - i * 0.05)}
          strokeWidth={2}
        />
      ))}
      {/* left page */}
      <Piece d="M 0 -62 C -58 -70 -90 -58 -92 -46 L -92 52 C -90 64 -58 74 0 66 Z" fill={paper} depth={2} />
      {/* right page */}
      <Piece d="M 0 -62 C 58 -70 90 -58 92 -46 L 92 52 C 90 64 58 74 0 66 Z" fill={paper} depth={2} />
      {/* page grid (left) */}
      <g stroke={withAlpha(ink, 0.14)} strokeWidth={0.5}>
        {[-84, -68, -52, -36, -20].map((gx) => (
          <line key={`lx${gx}`} x1={gx} y1={-58} x2={gx} y2={66} />
        ))}
        {[-44, -26, -8, 10, 28, 46].map((gy) => (
          <line key={`ly${gy}`} x1={-88} y1={gy} x2={-4} y2={gy} />
        ))}
        {[16, 32, 48, 64, 80].map((gx) => (
          <line key={`rx${gx}`} x1={gx} y1={-58} x2={gx} y2={66} />
        ))}
      </g>
      {/* left map: sea + land */}
      <path d="M -92 6 Q -74 -2 -62 10 Q -48 24 -32 16 L -32 66 L -92 52 Z" fill={p.water} opacity={0.75} />
      <path
        d="M -92 -46 C -84 -58 -58 -66 -22 -60 L -6 -42 C -14 -22 -4 -4 -18 12 C -30 26 -48 18 -56 36 C -64 52 -78 44 -92 50 Z"
        fill={shade(p.paperWarm, 0.05)}
        stroke={withAlpha(ink, 0.5)}
        strokeWidth={0.8}
      />
      <path
        d="M -92 -46 C -84 -58 -58 -66 -22 -60 L -6 -42"
        fill="none"
        stroke={shade(p.water, -0.2)}
        strokeWidth={1.2}
        opacity={0.8}
      />
      {/* left mountains + route */}
      {[
        [-62, -26],
        [-46, -36],
        [-34, -18],
      ].map(([mx, my], i) => (
        <g key={i}>
          <path d={polyPath([[mx - 8, my + 7], [mx, my - 7], [mx + 8, my + 7]])} fill={shade(p.paperWarm, -0.06)} stroke={withAlpha(ink, 0.6)} strokeWidth={0.7} />
          <path d={polyPath([[mx - 2.6, my - 2], [mx, my - 7], [mx + 2.6, my - 2], [mx, my - 3.4]])} fill={paper} />
        </g>
      ))}
      <path d="M -78 34 C -62 22 -60 2 -44 -4 C -30 -9 -28 -24 -16 -34" fill="none" stroke={p.accentPrimary} strokeWidth={1.6} strokeDasharray="3 2.6" />
      <circle cx={-78} cy={34} r={3} fill={p.accentPrimary} stroke={paper} strokeWidth={1} />
      <CompassRose x={-72} y={-44} r={9} ink={ink} gold={p.goldHighlight} paper={paper} />
      {/* right map: sea + islands */}
      <rect x={6} y={-58} width={80} height={120} fill={withAlpha(p.water, 0.22)} />
      <path
        d="M 22 -46 C 36 -52 52 -44 54 -32 C 56 -20 44 -14 34 -18 C 24 -22 16 -36 22 -46 Z"
        fill={shade(p.foliage, 0.28)}
        stroke={withAlpha(ink, 0.5)}
        strokeWidth={0.7}
      />
      <path
        d="M 58 -8 C 72 -12 82 -2 78 10 C 74 22 58 24 50 14 C 44 6 48 -4 58 -8 Z"
        fill={shade(p.foliage, 0.42)}
        stroke={withAlpha(ink, 0.5)}
        strokeWidth={0.7}
      />
      <path
        d="M 20 26 C 34 20 46 28 44 40 C 42 52 24 54 16 44 C 10 36 12 30 20 26 Z"
        fill={shade(p.foliage, 0.16)}
        stroke={withAlpha(ink, 0.5)}
        strokeWidth={0.7}
      />
      <path d="M 32 -42 Q 40 -46 46 -40 M 66 2 Q 72 0 74 6 M 26 34 Q 32 32 34 38" fill="none" stroke={withAlpha(shade(p.foliage, -0.3), 0.6)} strokeWidth={0.7} />
      {/* route + ship */}
      <path d="M 14 52 C 30 46 22 28 38 22 C 54 16 48 -6 62 -12 C 70 -16 74 -26 80 -34" fill="none" stroke={p.accentPrimary} strokeWidth={1.6} strokeDasharray="3 2.6" />
      <circle cx={14} cy={52} r={2.6} fill={p.accentPrimary} />
      <g>
        <path d="M 34 14 L 48 14 L 45 19 L 37 19 Z" fill={p.paperDark} />
        <line x1={41} y1={14} x2={41} y2={2} stroke={p.paperDark} strokeWidth={0.9} />
        <path d="M 42 3 L 42 12 L 50 12 Z" fill={paper} stroke={withAlpha(ink, 0.5)} strokeWidth={0.5} />
      </g>
      {/* legend */}
      <g>
        <rect x={46} y={36} width={34} height={24} rx={1} fill={withAlpha(paper, 0.92)} stroke={withAlpha(ink, 0.5)} strokeWidth={0.7} />
        <rect x={49} y={40} width={4} height={4} fill={shade(p.foliage, 0.2)} />
        <rect x={55} y={41} width={18} height={1.4} fill={ink} opacity={0.55} />
        <rect x={49} y={47} width={4} height={4} fill={p.water} />
        <rect x={55} y={48} width={14} height={1.4} fill={ink} opacity={0.45} />
        <line x1={49} y1={54} x2={53} y2={54} stroke={p.accentPrimary} strokeWidth={1.4} strokeDasharray="2 1.4" />
        <rect x={55} y={53.4} width={16} height={1.2} fill={ink} opacity={0.4} />
      </g>
      <CompassRose x={74} y={-42} r={9} ink={ink} gold={p.goldHighlight} paper={paper} />
      {/* gutter */}
      <rect x={-7} y={-62} width={14} height={128} fill={withAlpha(p.paperDark, 0.1)} />
      <rect x={-3} y={-62} width={6} height={128} fill={withAlpha(p.paperDark, 0.12)} />
      <line x1={0} y1={-62} x2={0} y2={66} stroke={withAlpha(p.paperDark, 0.35)} strokeWidth={1} />
      <line x1={-1} y1={-60} x2={-1} y2={64} stroke={withAlpha(paper, 0.6)} strokeWidth={0.8} />
      {/* page curl */}
      <g>
        <path d={polyPath([[92, -46], [76, -50], [86, -30]])} fill={shade(paper, 0.08)} stroke={withAlpha(ink, 0.4)} strokeWidth={0.7} />
        <path d="M 76 -50 L 86 -30" stroke={withAlpha(paper, 0.8)} strokeWidth={1} />
      </g>
      {/* ribbon bookmark */}
      <path d={polyPath([[-5, 64], [5, 64], [5, 86], [1, 82], [-3, 88]])} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.7} />
      <line x1={0} y1={65} x2={0} y2={83} stroke={withAlpha(paper, 0.35)} strokeWidth={0.8} />
      {/* cover edges */}
      <line x1={-92} y1={-46} x2={-92} y2={52} stroke={withAlpha(p.goldHighlight, 0.55)} strokeWidth={1.2} />
      <line x1={92} y1={-46} x2={92} y2={52} stroke={withAlpha(p.goldHighlight, 0.55)} strokeWidth={1.2} />
      <Speckles x={-88} y={-58} w={176} h={120} color={p.paperDark} count={22} opacity={0.11} seed={151} />
    </g>
  );
};

export const DOCUMENTS_ART: Record<string, ObjectArt> = {
  newspaper: Newspaper,
  ledger: Ledger,
  'wax-seal': WaxSealArt,
  'handwritten-letter': HandwrittenLetter,
  envelope: EnvelopeArt,
  'folded-map': FoldedMap,
  telegram: Telegram,
  passport: Passport,
  blueprint: Blueprint,
  'census-roll': CensusRoll,
  banknote: Banknote,
  postcard: Postcard,
  diary: Diary,
  'contract-deed': ContractDeed,
  'invitation-card': InvitationCard,
  atlas: Atlas,
};
