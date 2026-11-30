import React from 'react';
import {
  Bolt,
  Boiler,
  ClockDial,
  Funnel,
  Gauge,
  Gear,
  Ground,
  Ladder,
  Piece,
  Pipe,
  PlankLines,
  SpokedWheel,
  archPath,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
} from './kit';
import type { ArtProps, ObjectArt } from './kit';

/* ------------------------------------------------------------------ */
/* Machines — 19 hand-composed paper-craft objects                     */
/* ------------------------------------------------------------------ */

type Pal = ArtProps['palette'];

/** Slotted screw / bolt head. */
const Screw: React.FC<{ x: number; y: number; r?: number; tone: string }> = ({ x, y, r = 2.1, tone }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={tone} stroke={shade(tone, -0.55)} strokeWidth={0.6} />
    <line x1={x - r * 0.62} y1={y - r * 0.34} x2={x + r * 0.62} y2={y + r * 0.34} stroke={shade(tone, -0.55)} strokeWidth={0.8} />
    <circle cx={x - r * 0.25} cy={y - r * 0.3} r={r * 0.22} fill={withAlpha(shade(tone, 0.45), 0.7)} />
  </g>
);

/** Row of rivet heads between two x positions. */
const Rivets: React.FC<{ x1: number; x2: number; y: number; count: number; tone: string; r?: number }> = ({
  x1,
  x2,
  y,
  count,
  tone,
  r = 1.3,
}) => (
  <g opacity={0.75}>
    {Array.from({ length: count }, (_, i) => (
      <circle
        key={i}
        cx={x1 + ((x2 - x1) * i) / Math.max(1, count - 1)}
        cy={y}
        r={r}
        fill={shade(tone, -0.35)}
        stroke={withAlpha(shade(tone, -0.6), 0.5)}
        strokeWidth={0.4}
      />
    ))}
  </g>
);

/** Loose wood grain over a rectangular face. */
const Grain: React.FC<{
  tone: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rows?: number;
  opacity?: number;
}> = ({ tone, x, y, w, h, rows = 3, opacity = 0.34 }) => (
  <g opacity={opacity}>
    {Array.from({ length: rows }, (_, i) => {
      const ly = y - h / 2 + (h * (i + 1)) / (rows + 1);
      return (
        <path
          key={i}
          d={`M ${x - w / 2 + 3} ${ly} q ${w * 0.2} ${i % 2 === 0 ? -1.7 : 1.7} ${w * 0.4} 0 q ${w * 0.2} ${i % 2 === 0 ? 1.7 : -1.7} ${w * 0.4} 0`}
          fill="none"
          stroke={shade(tone, -0.45)}
          strokeWidth={0.8}
        />
      );
    })}
  </g>
);

/** Wire-wound bobbin, used by relays and dynamos. */
const Coil: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  tone: string;
  bands?: number;
  capTone?: string;
}> = ({ x, y, w, h, tone, bands = 9, capTone }) => {
  const cap = capTone ?? shade(tone, 0.22);
  return (
    <g>
      <Piece d={rectPath(x, y, w, h, Math.min(5, w / 2.6))} fill={tone} depth={3} />
      {Array.from({ length: bands }, (_, i) => {
        const ly = y - h / 2 + (h * (i + 1)) / (bands + 1);
        return (
          <line key={i} x1={x - w / 2 + 1.4} y1={ly} x2={x + w / 2 - 1.4} y2={ly} stroke={withAlpha(shade(tone, -0.5), 0.55)} strokeWidth={1} />
        );
      })}
      <line x1={x - w * 0.26} y1={y - h / 2 + 2} x2={x - w * 0.26} y2={y + h / 2 - 2} stroke={withAlpha(shade(tone, 0.4), 0.55)} strokeWidth={1.4} />
      <ellipse cx={x} cy={y - h / 2} rx={w / 2} ry={w * 0.16} fill={cap} stroke={shade(tone, -0.5)} strokeWidth={0.7} />
      <ellipse cx={x} cy={y + h / 2} rx={w / 2} ry={w * 0.16} fill={shade(tone, -0.22)} stroke={shade(tone, -0.5)} strokeWidth={0.7} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Telegraph key                                                       */
/* ------------------------------------------------------------------ */

const TelegraphKey: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={88} rx={80} ry={8} opacity={0.18} />
      {/* base board */}
      <Piece d={rectPath(0, 72, 144, 24, 4)} fill={wood} depth={5} />
      <rect x={-66} y={61.5} width={132} height={5} rx={2} fill={shade(wood, 0.09)} />
      <rect x={-66} y={81} width={132} height={4} rx={1.5} fill={shade(wood, -0.2)} />
      <Grain tone={wood} x={0} y={73} w={130} h={16} rows={3} />
      {/* feet */}
      <rect x={-56} y={84} width={22} height={5} rx={2} fill={shade(wood, -0.28)} />
      <rect x={34} y={84} width={22} height={5} rx={2} fill={shade(wood, -0.28)} />
      <Screw x={-60} y={66} tone={brass} />
      <Screw x={60} y={66} tone={brass} />
      <Screw x={-60} y={80} tone={brass} />
      <Screw x={60} y={80} tone={brass} />
      {/* binding posts at the back corners */}
      <rect x={-58} y={51} width={7} height={18} rx={2} fill={shade(brass, -0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={-54.5} cy={48} r={5} fill={brass} stroke={shade(brass, -0.55)} strokeWidth={0.8} />
      <circle cx={-54.5} cy={48} r={2} fill={shade(brass, -0.3)} />
      <path d="M -54.5 55 Q -64 60 -72 54" fill="none" stroke={p.inkSecondary} strokeWidth={1.4} strokeLinecap="round" />
      <rect x={30} y={54} width={6} height={14} rx={2} fill={shade(brass, -0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      <circle cx={33} cy={52} r={4} fill={brass} stroke={shade(brass, -0.55)} strokeWidth={0.7} />
      {/* pivot standard */}
      <Piece d={polyPath([[-56, 60], [-48, 60], [-45, 30], [-51, 30]])} fill={shade(brass, -0.08)} depth={3} />
      <circle cx={-48} cy={34} r={5.4} fill={brass} stroke={shade(brass, -0.6)} strokeWidth={0.9} />
      <circle cx={-48} cy={34} r={1.8} fill={shade(brass, -0.4)} />
      <Bolt p={p} x={-48} y={34} r={0.9} fill={shade(brass, -0.5)} />
      {/* lever arm */}
      <Piece d={polyPath([[-51, 39], [-45, 30], [45, 17], [45, 24], [-45, 37]])} fill={brass} depth={3} />
      <path d="M -43 33.5 L 42 20.5" stroke={withAlpha(shade(brass, 0.5), 0.6)} strokeWidth={1.4} strokeLinecap="round" />
      <path d="M -43 36.5 L 42 23.5" stroke={withAlpha(shade(brass, -0.35), 0.45)} strokeWidth={0.8} />
      {/* front contact post */}
      <rect x={26} y={44} width={8} height={18} rx={2} fill={shade(brass, -0.02)} stroke={shade(brass, -0.55)} strokeWidth={0.8} />
      <ellipse cx={30} cy={42} rx={7} ry={3.2} fill={shade(brass, 0.08)} stroke={shade(brass, -0.55)} strokeWidth={0.7} />
      <ellipse cx={30} cy={41} rx={4} ry={1.6} fill={shade(brass, -0.28)} />
      <circle cx={30} cy={34} r={2.4} fill={shade(brass, -0.18)} stroke={shade(brass, -0.55)} strokeWidth={0.6} />
      {/* adjustable back stop screw */}
      <rect x={38} y={52} width={5} height={14} rx={1.5} fill={shade(brass, -0.12)} stroke={shade(brass, -0.55)} strokeWidth={0.6} />
      <circle cx={40.5} cy={49} r={3.6} fill={shade(brass, 0.05)} stroke={shade(brass, -0.55)} strokeWidth={0.7} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={38.4} y1={47 + i * 2} x2={42.6} y2={47 + i * 2} stroke={withAlpha(shade(brass, -0.5), 0.7)} strokeWidth={0.7} />
      ))}
      {/* return spring under the lever */}
      <ellipse cx={-14} cy={44} rx={5.4} ry={2.2} fill={shade(brass, -0.22)} stroke={shade(brass, -0.55)} strokeWidth={0.6} />
      <path d="M -14 42 L -17 37 L -11 35 L -17 31 L -11 29 L -14 25" fill="none" stroke={shade(brass, -0.4)} strokeWidth={1.6} strokeLinecap="round" />
      <ellipse cx={-14} cy={24} rx={4.2} ry={1.8} fill={shade(brass, -0.15)} />
      {/* ebonite knob */}
      <rect x={39} y={12} width={12} height={9} rx={2.5} fill={shade(brass, -0.18)} />
      <ellipse cx={45} cy={11} rx={10.5} ry={9} fill={p.inkPrimary} stroke={shade(p.inkPrimary, -0.35)} strokeWidth={1} />
      <ellipse cx={45} cy={8} rx={7.6} ry={5.4} fill={shade(p.inkPrimary, 0.22)} opacity={0.55} />
      <ellipse cx={42} cy={7} rx={3.4} ry={2.1} fill={withAlpha(p.paperBase, 0.22)} />
      <rect x={41} y={19} width={8} height={4} rx={1.5} fill={shade(brass, -0.25)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Typewriter                                                          */
/* ------------------------------------------------------------------ */

const Typewriter: ObjectArt = ({ palette: p }) => {
  const shell = mix(p.inkPrimary, p.paperDark, 0.45);
  const trim = p.goldHighlight;
  const keyTone = p.paperBase;
  const rows: Array<{ y: number; count: number; span: number; lift: number }> = [
    { y: 46, count: 10, span: 84, lift: 0 },
    { y: 37, count: 9, span: 78, lift: 2 },
    { y: 29, count: 8, span: 70, lift: 3 },
    { y: 22, count: 6, span: 58, lift: 4 },
  ];
  return (
    <g>
      <Ground p={p} x={0} y={89} rx={78} ry={8} opacity={0.18} />
      {/* feet */}
      <rect x={-56} y={78} width={20} height={8} rx={2.5} fill={shade(shell, -0.25)} />
      <rect x={36} y={78} width={20} height={8} rx={2.5} fill={shade(shell, -0.25)} />
      {/* base bed */}
      <Piece d={rectPath(0, 70, 138, 14, 4)} fill={shade(shell, 0.1)} depth={4} />
      <rect x={-64} y={64} width={128} height={4} rx={2} fill={withAlpha(shade(shell, 0.35), 0.6)} />
      {/* body */}
      <Piece
        d="M -66 64 L -66 10 Q -66 -2 -53 -2 L 43 -2 Q 58 -2 58 11 L 58 64 Z"
        fill={shell}
        depth={5}
      />
      <path d="M -60 60 L -60 12 Q -60 4 -51 4 L 41 4 Q 52 4 52 13 L 52 60" fill="none" stroke={withAlpha(trim, 0.55)} strokeWidth={1.5} />
      <path d="M -58 56 Q -58 20 -48 14" fill="none" stroke={withAlpha(p.paperBase, 0.18)} strokeWidth={3.4} strokeLinecap="round" />
      {/* raised rear deck under the typebars */}
      <Piece d={rectPath(0, -4, 104, 14, 5)} fill={shade(shell, 0.14)} depth={3} />
      <rect x={-48} y={-9} width={96} height={3} rx={1.5} fill={withAlpha(trim, 0.55)} />
      {/* keyboard recess */}
      <path d="M -47 54 L -51 23 Q -51 15 -43 15 L 41 15 Q 49 15 49 23 L 50 54 Z" fill={shade(shell, -0.24)} stroke={withAlpha(shade(shell, -0.6), 0.7)} strokeWidth={1.1} />
      {rows.map((row, ri) => (
        <g key={ri}>
          {Array.from({ length: row.count }, (_, i) => {
            const x = -row.span / 2 + (row.span / Math.max(1, row.count - 1)) * i;
            const y = row.y + (i % 2 === 0 ? -0.6 : 0.4);
            const isAccent = (i + ri) % 5 === 0;
            return (
              <g key={i}>
                <rect x={x - 1.1} y={y + 1.6} width={2.2} height={3.6} fill={shade(shell, -0.35)} />
                <ellipse cx={x} cy={y} rx={3.5} ry={2.8} fill={shade(shell, -0.4)} />
                <ellipse cx={x} cy={y - 0.7} rx={3.1} ry={2.4} fill={isAccent ? trim : keyTone} stroke={withAlpha(shade(keyTone, -0.5), 0.45)} strokeWidth={0.5} />
                <ellipse cx={x - 0.9} cy={y - 1.4} rx={1.2} ry={0.7} fill={withAlpha(p.paperBase, 0.8)} />
              </g>
            );
          })}
        </g>
      ))}
      {/* space bar */}
      <rect x={-34} y={54} width={68} height={6} rx={3} fill={shade(shell, -0.15)} stroke={withAlpha(shade(shell, -0.55), 0.6)} strokeWidth={0.7} />
      <rect x={-30} y={54.5} width={60} height={2} rx={1} fill={withAlpha(trim, 0.45)} />
      {/* typebar fan */}
      {Array.from({ length: 11 }, (_, i) => {
        const t = i / 10;
        return (
          <line
            key={i}
            x1={-18 + t * 34}
            y1={6}
            x2={-42 + t * 84}
            y2={-26}
            stroke={withAlpha(shade(p.inkSecondary, 0.15), 0.9)}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
        );
      })}
      <ellipse cx={0} cy={-25} rx={30} ry={4} fill={withAlpha(p.inkPrimary, 0.4)} />
      {/* platen */}
      <Piece d={rectPath(0, -32, 124, 20, 9)} fill={p.paperDark} depth={4} />
      <rect x={-58} y={-40} width={116} height={4} rx={2} fill={withAlpha(shade(p.paperDark, 0.28), 0.7)} />
      <rect x={-58} y={-24} width={116} height={3} rx={1.5} fill={withAlpha(shade(p.paperDark, -0.4), 0.6)} />
      {/* carriage ends and knobs */}
      {[-62, 62].map((x) => (
        <g key={x}>
          <rect x={x - 5} y={-44} width={10} height={28} rx={3} fill={shade(shell, 0.18)} stroke={shade(shell, -0.5)} strokeWidth={0.7} />
          <circle cx={x + (x < 0 ? -8 : 8)} cy={-32} r={10} fill={shade(shell, 0.06)} stroke={shade(shell, -0.55)} strokeWidth={0.9} />
          {[0, 45, 90, 135].map((deg) => (
            <line key={deg} x1={x + (x < 0 ? -8 : 8) - 8} y1={-32} x2={x + (x < 0 ? -8 : 8) + 8} y2={-32} stroke={withAlpha(shade(shell, 0.25), 0.8)} strokeWidth={1.4} transform={`rotate(${deg} ${x + (x < 0 ? -8 : 8)} -32)`} />
          ))}
          <circle cx={x + (x < 0 ? -8 : 8)} cy={-32} r={3} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.6} />
        </g>
      ))}
      {/* paper sheet */}
      <Piece d="M -37 -40 L -40 -82 Q 0 -92 39 -82 L 36 -40 Z" fill={p.paperBase} depth={2} />
      {[-52, -61, -70, -78].map((y) => (
        <line key={y} x1={-32} y1={y} x2={31} y2={y - 2} stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={0.8} />
      ))}
      <path d="M -38 -81 Q 0 -91 38 -81" fill="none" stroke={withAlpha(shade(p.paperBase, -0.4), 0.5)} strokeWidth={1} />
      <path d="M 36 -42 Q 44 -48 42 -56" fill="none" stroke={withAlpha(shade(p.paperBase, -0.35), 0.55)} strokeWidth={1.2} />
      {/* carriage return lever */}
      <path d="M -68 -38 L -84 -50" stroke={shade(shell, 0.25)} strokeWidth={3.6} strokeLinecap="round" />
      <circle cx={-85} cy={-51} r={4} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.7} />
      {/* side plate + screws */}
      <rect x={49} y={26} width={8} height={22} rx={2} fill={shade(shell, 0.1)} stroke={withAlpha(shade(shell, 0.4), 0.4)} strokeWidth={0.7} />
      <Screw x={53} y={31} r={1.8} tone={trim} />
      <Screw x={53} y={43} r={1.8} tone={trim} />
      <Screw x={-58} y={58} r={1.8} tone={trim} />
      <rect x={-24} y={61} width={48} height={4} rx={1.5} fill={withAlpha(trim, 0.35)} />
      <circle cx={0} cy={63} r={2.2} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.5} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Printing press                                                      */
/* ------------------------------------------------------------------ */

const PrintingPress: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const iron = p.inkPrimary;
  const brass = p.goldHighlight;
  const steel = mix(p.skyTop, p.paperBase, 0.4);
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={86} ry={9} opacity={0.18} />
      {/* base */}
      <Piece d={rectPath(0, 76, 158, 18, 3)} fill={shade(wood, 0.06)} depth={5} />
      <Grain tone={wood} x={0} y={77} w={148} h={12} rows={3} />
      <rect x={-74} y={85} width={30} height={6} rx={2} fill={shade(wood, -0.3)} />
      <rect x={44} y={85} width={30} height={6} rx={2} fill={shade(wood, -0.3)} />
      {/* uprights */}
      {[-54, 54].map((x) => (
        <g key={x}>
          <Piece d={rectPath(x, 16, 20, 110, 4)} fill={wood} depth={5} />
          <Grain tone={wood} x={x} y={18} w={14} h={98} rows={6} opacity={0.4} />
          <rect x={x - 12} y={-38} width={24} height={6} rx={2} fill={shade(wood, 0.14)} />
          <rect x={x - 12} y={62} width={24} height={6} rx={2} fill={shade(wood, 0.1)} />
          {[-26, 6, 40].map((y) => (
            <Screw key={y} x={x} y={y} r={2.2} tone={brass} />
          ))}
        </g>
      ))}
      {/* crossbeam */}
      <Piece d={rectPath(0, -56, 140, 20, 4)} fill={shade(wood, 0.1)} depth={5} />
      <rect x={-66} y={-64} width={132} height={4} rx={2} fill={withAlpha(shade(wood, 0.3), 0.55)} />
      <Grain tone={wood} x={0} y={-56} w={126} h={10} rows={2} />
      {/* top cap and screw wheel */}
      <rect x={-36} y={-72} width={72} height={8} rx={3} fill={shade(wood, -0.06)} stroke={shade(wood, -0.4)} strokeWidth={0.8} />
      <SpokedWheel p={p} x={0} y={-84} r={16} spokes={6} rim={brass} tire={shade(brass, -0.2)} />
      <circle cx={0} cy={-84} r={4.4} fill={shade(brass, -0.1)} stroke={shade(brass, -0.55)} strokeWidth={0.7} />
      <rect x={-18} y={-89} width={36} height={3} rx={1.5} fill={shade(brass, 0.15)} opacity={0.8} />
      {/* press screw */}
      <rect x={-7} y={-76} width={14} height={34} fill={shade(brass, -0.08)} stroke={shade(brass, -0.55)} strokeWidth={0.7} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M -7 ${-72 + i * 5} L 7 ${-76 + i * 5}`} stroke={withAlpha(shade(brass, -0.5), 0.75)} strokeWidth={1.1} />
      ))}
      {/* nut block */}
      <Piece d={rectPath(0, -52, 36, 15, 2)} fill={p.accentSecondary} depth={3} />
      <Rivets x1={-14} x2={14} y={-52} count={4} tone={p.accentSecondary} />
      {/* screw continuation and heavy follower */}
      <rect x={-6} y={-38} width={12} height={30} fill={shade(brass, -0.12)} stroke={shade(brass, -0.55)} strokeWidth={0.6} />
      <Piece d={polyPath([[-26, -8], [26, -8], [20, 6], [-20, 6]])} fill={iron} depth={3} />
      <rect x={-20} y={-12} width={40} height={4} rx={1.5} fill={withAlpha(steel, 0.45)} />
      {/* platen and bed */}
      <Piece d={rectPath(0, 16, 78, 14, 4)} fill={shade(wood, 0.18)} depth={3} />
      <rect x={-36} y={10} width={72} height={3} rx={1.5} fill={withAlpha(shade(wood, 0.42), 0.6)} />
      <Piece d={rectPath(0, 32, 104, 10, 2)} fill={shade(wood, -0.06)} depth={3} />
      <rect x={-52} y={36} width={104} height={4} rx={1.5} fill={shade(iron, 0.12)} />
      {/* sheet on the bed */}
      <Piece d="M -34 26 L -38 48 L 36 48 L 33 26 Z" fill={p.paperBase} depth={2} />
      {[32, 38, 44].map((y) => (
        <line key={y} x1={-28} y1={y} x2={27} y2={y} stroke={withAlpha(p.inkSecondary, 0.28)} strokeWidth={0.8} />
      ))}
      <path d="M -34 26 L 33 26" stroke={withAlpha(shade(p.paperBase, -0.4), 0.5)} strokeWidth={1} />
      {/* tympan frame leaning at the right */}
      <g transform="rotate(14 56 20)">
        <rect x={46} y={-6} width={22} height={44} rx={2} fill="none" stroke={shade(wood, 0.14)} strokeWidth={3.4} />
        <rect x={50} y={-2} width={14} height={36} fill={p.paperBase} opacity={0.9} />
        {[4, 12, 20, 28].map((y) => (
          <line key={y} x1={50} y1={y} x2={64} y2={y} stroke={withAlpha(p.inkSecondary, 0.25)} strokeWidth={0.7} />
        ))}
      </g>
      {/* ink plate and ball */}
      <ellipse cx={-74} cy={52} rx={14} ry={5} fill={shade(iron, 0.16)} stroke={shade(iron, -0.4)} strokeWidth={0.8} />
      <ellipse cx={-74} cy={51} rx={10} ry={3.2} fill={p.inkSecondary} opacity={0.8} />
      <circle cx={-74} cy={42} r={8} fill={p.inkPrimary} stroke={shade(p.inkPrimary, -0.4)} strokeWidth={0.8} />
      <path d="M -68 36 Q -58 28 -52 32" fill="none" stroke={shade(wood, 0.2)} strokeWidth={2.4} strokeLinecap="round" />
      {/* brace diagonals */}
      <path d="M -54 62 L -20 76 M 54 62 L 20 76" stroke={withAlpha(shade(wood, -0.35), 0.6)} strokeWidth={4} strokeLinecap="round" />
      <path d="M -54 62 L -20 76 M 54 62 L 20 76" stroke={withAlpha(shade(wood, 0.35), 0.35)} strokeWidth={1} />
      <Screw x={0} y={77} r={2.4} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Steam engine                                                        */
/* ------------------------------------------------------------------ */

const SteamEngine: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  const iron = p.paperDark;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={92} ry={9} opacity={0.18} />
      {/* skid */}
      <Piece d={rectPath(0, 78, 176, 12, 3)} fill={iron} depth={5} />
      <Grain tone={iron} x={0} y={78} w={164} h={8} rows={2} />
      <rect x={-84} y={83} width={26} height={6} rx={2} fill={shade(iron, -0.3)} />
      <rect x={58} y={83} width={26} height={6} rx={2} fill={shade(iron, -0.3)} />
      {/* cylinder */}
      <Boiler p={p} x={-52} y={30} w={58} h={38} fill={steel} />
      <rect x={-83} y={30} width={7} height={44} rx={2} fill={shade(steel, -0.12)} stroke={shade(steel, -0.5)} strokeWidth={0.8} />
      <rect x={-24} y={30} width={7} height={44} rx={2} fill={shade(steel, -0.08)} stroke={shade(steel, -0.5)} strokeWidth={0.8} />
      <Rivets x1={-79} x2={-78} y={22} count={1} tone={steel} />
      {[-74, -64, -54, -44, -34].map((x) => (
        <circle key={x} cx={x} cy={50} r={1.3} fill={withAlpha(shade(steel, -0.5), 0.6)} />
      ))}
      <Gauge p={p} x={-56} y={30} r={8} value={0.58} />
      {/* valve chest */}
      <rect x={-56} y={-2} width={28} height={22} rx={3} fill={shade(iron, 0.1)} stroke={shade(iron, -0.45)} strokeWidth={0.9} />
      <rect x={-60} y={-12} width={36} height={7} rx={2} fill={shade(iron, 0.2)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      <Rivets x1={-52} x2={-32} y={4} count={3} tone={iron} />
      <rect x={-50} y={-24} width={7} height={14} rx={2} fill={shade(brass, -0.08)} />
      {/* steam pipe */}
      <Pipe p={p} points={[[-78, 12], [-92, 12], [-92, 54]]} width={5.4} fill={shade(steel, 0.05)} />
      {/* governor */}
      <rect x={-46} y={-22} width={3} height={-14} fill={shade(brass, -0.2)} />
      <line x1={-44.5} y1={-22} x2={-44.5} y2={-50} stroke={shade(brass, -0.15)} strokeWidth={3} strokeLinecap="round" />
      <path d="M -44.5 -46 L -58 -56 M -44.5 -46 L -31 -56" stroke={shade(brass, -0.1)} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={-59} cy={-57} r={5.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={-30} cy={-57} r={5.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={-44.5} cy={-50} r={2.2} fill={shade(brass, -0.25)} />
      {/* piston rod + guides */}
      <rect x={-22} y={30} width={40} height={4} rx={2} fill={shade(p.paperBase, -0.15)} stroke={shade(p.paperBase, -0.5)} strokeWidth={0.6} />
      <rect x={-18} y={22} width={40} height={2.6} fill={withAlpha(shade(brass, 0.2), 0.55)} />
      <rect x={-18} y={38} width={40} height={2.6} fill={withAlpha(shade(brass, 0.2), 0.55)} />
      <rect x={10} y={24} width={12} height={14} rx={2} fill={shade(iron, 0.12)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      {/* connecting rod */}
      <line x1={18} y1={30} x2={48} y2={14} stroke={shade(p.paperBase, -0.1)} strokeWidth={5} strokeLinecap="round" />
      <line x1={18} y1={30} x2={48} y2={14} stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.4} strokeLinecap="round" />
      <circle cx={18} cy={30} r={4.2} fill={shade(brass, -0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={48} cy={14} r={4.2} fill={shade(brass, -0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      {/* flywheel */}
      <SpokedWheel p={p} x={54} y={26} r={41} spokes={10} rim={iron} tire={shade(iron, -0.2)} />
      <circle cx={54} cy={26} r={8} fill={shade(iron, 0.18)} stroke={shade(iron, -0.5)} strokeWidth={0.8} />
      <rect x={48} y={12} width={12} height={5} rx={2} fill={brass} transform="rotate(-28 54 20)" />
      {/* bearing pedestal */}
      <Piece d={polyPath([[38, 66], [70, 66], [64, 58], [44, 58]])} fill={shade(iron, 0.1)} depth={3} />
      <rect x={40} y={56} width={28} height={8} rx={2} fill={shade(iron, 0.18)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      <circle cx={54} cy={60} r={3.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      {/* cylinder saddle */}
      <Piece d={polyPath([[-80, 54], [-24, 54], [-30, 66], [-74, 66]])} fill={shade(iron, 0.06)} depth={3} />
      <Rivets x1={-72} x2={-32} y={60} count={5} tone={iron} />
      <Screw x={-70} y={76} r={2.2} tone={brass} />
      <Screw x={68} y={76} r={2.2} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Gear train                                                          */
/* ------------------------------------------------------------------ */

const GearTrain: ObjectArt = ({ palette: p }) => {
  const plate = shade(p.paperWarm, -0.14);
  const iron = p.paperDark;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={88} rx={88} ry={9} opacity={0.17} />
      {/* cast mounting plate */}
      <Piece d={rectPath(0, 28, 156, 100, 12)} fill={plate} depth={4} />
      <rect x={-68} y={-14} width={136} height={4} rx={2} fill={withAlpha(shade(plate, 0.4), 0.55)} />
      <rect x={-68} y={64} width={136} height={5} rx={2} fill={withAlpha(shade(plate, -0.35), 0.5)} />
      {[-64, 64].map((x) => (
        <g key={x}>
          <Screw x={x} y={-14} r={2.6} tone={brass} />
          <Screw x={x} y={66} r={2.6} tone={brass} />
        </g>
      ))}
      <Screw x={0} y={-14} r={2.2} tone={brass} />
      {/* cross ribs */}
      <path d="M -60 60 L 60 -8" stroke={withAlpha(shade(plate, -0.28), 0.35)} strokeWidth={7} strokeLinecap="round" />
      <path d="M -60 60 L 60 -8" stroke={withAlpha(shade(plate, 0.25), 0.25)} strokeWidth={1.4} />
      {/* shaft rods between the gears */}
      <line x1={-30} y1={26} x2={20} y2={2} stroke={shade(iron, 0.08)} strokeWidth={9} strokeLinecap="round" />
      <line x1={20} y1={2} x2={42} y2={30} stroke={shade(iron, 0.16)} strokeWidth={7} strokeLinecap="round" />
      {/* large 20-tooth gear */}
      <Gear p={p} x={-30} y={26} r={38} teeth={20} fill={brass} spokes={0} />
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        return (
          <circle
            key={i}
            cx={-30 + Math.cos(a) * 20}
            cy={26 + Math.sin(a) * 20}
            r={4.4}
            fill={shade(brass, -0.3)}
            stroke={withAlpha(shade(brass, -0.55), 0.5)}
            strokeWidth={0.7}
          />
        );
      })}
      <circle cx={-30} cy={26} r={7} fill={shade(brass, 0.1)} stroke={shade(brass, -0.55)} strokeWidth={0.9} />
      <circle cx={-30} cy={26} r={2.4} fill={shade(brass, -0.35)} />
      <rect x={-36} y={24} width={5} height={4} rx={1} fill={shade(brass, -0.3)} />
      {/* medium 12-tooth gear */}
      <Gear p={p} x={20} y={2} r={24} teeth={12} fill={p.accentSecondary} spokes={4} hub />
      <circle cx={20} cy={2} r={6} fill={shade(p.accentSecondary, 0.18)} stroke={shade(p.accentSecondary, -0.5)} strokeWidth={0.8} />
      <circle cx={20} cy={2} r={2} fill={shade(p.accentSecondary, -0.4)} />
      <rect x={15} y={0} width={4} height={3.4} rx={0.8} fill={shade(p.accentSecondary, -0.3)} />
      {/* small 8-tooth gear */}
      <Gear p={p} x={42} y={30} r={16} teeth={8} fill={shade(p.accentPrimary, -0.08)} spokes={0} hub />
      <circle cx={42} cy={30} r={5} fill={shade(p.accentPrimary, 0.14)} stroke={shade(p.accentPrimary, -0.5)} strokeWidth={0.8} />
      <circle cx={42} cy={30} r={1.8} fill={shade(p.accentPrimary, -0.4)} />
      {/* bearing bosses + oil cups */}
      {[[-30, 26], [20, 2], [42, 30]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={9.5} fill={withAlpha(shade(plate, 0.18), 0.85)} stroke={withAlpha(shade(plate, -0.4), 0.6)} strokeWidth={0.8} />
          {[0, 90, 180, 270].map((deg) => (
            <circle key={deg} cx={x + Math.cos((deg * Math.PI) / 180) * 6.6} cy={y + Math.sin((deg * Math.PI) / 180) * 6.6} r={0.9} fill={shade(plate, -0.35)} />
          ))}
          <circle cx={x} cy={y} r={3} fill={shade(plate, -0.2)} />
          <path d={`M ${x + 8} ${y - 8} q 4 -5 7 -1`} fill="none" stroke={shade(brass, -0.1)} strokeWidth={2} strokeLinecap="round" />
          <circle cx={x + 15} cy={y - 9} r={2.2} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
        </g>
      ))}
      {/* motion arrow */}
      <path d="M -54 -4 Q -30 -14 -12 -4" fill="none" stroke={withAlpha(p.accentPrimary, 0.75)} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M -12 -4 L -18 -1 L -16 -8 Z" fill={p.accentPrimary} opacity={0.8} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Pendulum clock                                                      */
/* ------------------------------------------------------------------ */

const PendulumClock: ObjectArt = ({ palette: p }) => {
  const wood = shade(p.paperDark, -0.1);
  const trim = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={88} rx={52} ry={8} opacity={0.18} />
      {/* bracket feet */}
      <path d="M -34 84 L -34 72 L -22 72 L -18 84 Z" fill={shade(wood, -0.2)} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
      <path d="M 34 84 L 34 72 L 22 72 L 18 84 Z" fill={shade(wood, -0.2)} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
      {/* plinth */}
      <Piece d={rectPath(0, 70, 78, 14, 2)} fill={shade(wood, 0.12)} depth={4} />
      <rect x={-36} y={64} width={72} height={5} rx={1.5} fill={shade(wood, -0.18)} />
      {/* waist */}
      <Piece d={rectPath(0, 30, 56, 74, 2)} fill={wood} depth={5} />
      <rect x={-27} y={-2} width={5} height={60} fill={withAlpha(shade(wood, 0.28), 0.5)} />
      <rect x={22} y={-2} width={5} height={60} fill={withAlpha(shade(wood, -0.4), 0.45)} />
      <g opacity={0.5}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M -24 ${6 + i * 14} q 9 -2 18 0`} fill="none" stroke={shade(wood, 0.18)} strokeWidth={0.8} />
        ))}
      </g>
      {/* arched pendulum door */}
      <path d={archPath(-18, 56, 36, 62)} fill={p.skyTop} opacity={0.34} stroke={shade(wood, -0.45)} strokeWidth={1.1} />
      <path d={archPath(-18, 56, 36, 62)} fill="none" stroke={trim} strokeWidth={2.2} opacity={0.9} />
      <path d={archPath(-14, 54, 28, 56)} fill="none" stroke={withAlpha(trim, 0.5)} strokeWidth={0.9} />
      <circle cx={0} cy={44} r={2} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.5} />
      {/* pendulum */}
      <line x1={0} y1={-4} x2={0} y2={34} stroke={shade(trim, -0.12)} strokeWidth={2} />
      <circle cx={0} cy={36} r={10.5} fill={trim} stroke={shade(trim, -0.55)} strokeWidth={1} />
      <circle cx={0} cy={36} r={6.4} fill={shade(trim, 0.1)} stroke={withAlpha(shade(trim, -0.4), 0.5)} strokeWidth={0.7} />
      <circle cx={-3} cy={33} r={2.2} fill={withAlpha(p.paperBase, 0.55)} />
      {/* weights on chains */}
      {[-11, 11].map((x, i) => (
        <g key={x}>
          {[0, 1, 2, 3].map((k) => (
            <ellipse key={k} cx={x} cy={-2 + k * 5} rx={1.1} ry={2} fill="none" stroke={withAlpha(trim, 0.6)} strokeWidth={0.6} />
          ))}
          <rect x={x - 5} y={14 + i * 6} width={10} height={20} rx={2.5} fill={i === 0 ? trim : shade(trim, -0.15)} stroke={shade(trim, -0.55)} strokeWidth={0.7} />
          <line x1={x - 3} y1={20 + i * 6} x2={x + 3} y2={20 + i * 6} stroke={withAlpha(shade(trim, 0.4), 0.6)} strokeWidth={1} />
        </g>
      ))}
      {/* hood base */}
      <rect x={-39} y={-12} width={78} height={9} rx={2} fill={shade(wood, 0.16)} stroke={shade(wood, -0.45)} strokeWidth={0.8} />
      <rect x={-36} y={-16} width={72} height={4} rx={1.5} fill={shade(wood, -0.15)} />
      {/* hood with arched top */}
      <Piece d="M -33 -12 L -33 -54 Q -33 -72 0 -72 Q 33 -72 33 -54 L 33 -12 Z" fill={shade(wood, 0.07)} depth={5} />
      <path d="M -28 -14 L -28 -54 Q -28 -66 0 -66 Q 28 -66 28 -54 L 28 -14" fill="none" stroke={withAlpha(shade(wood, 0.34), 0.5)} strokeWidth={1.2} />
      {/* turned side columns */}
      {[-28, 28].map((x) => (
        <g key={x}>
          <rect x={x - 3.4} y={-56} width={6.8} height={42} fill={shade(wood, 0.18)} stroke={shade(wood, -0.45)} strokeWidth={0.6} />
          <rect x={x - 5.4} y={-59} width={10.8} height={5} rx={1.5} fill={trim} opacity={0.9} />
          <rect x={x - 5.4} y={-18} width={10.8} height={5} rx={1.5} fill={trim} opacity={0.9} />
          <rect x={x - 4.6} y={-36} width={9.2} height={4} rx={1.5} fill={trim} opacity={0.6} />
        </g>
      ))}
      {/* dial */}
      <ClockDial p={p} x={0} y={-40} r={20} hands={[10, 2]} ring={trim} face={p.paperBase} />
      <circle cx={-10} cy={-30} r={1.8} fill={shade(trim, -0.3)} />
      <circle cx={10} cy={-30} r={1.8} fill={shade(trim, -0.3)} />
      {/* crest */}
      <path d="M -13 -70 Q 0 -82 13 -70 Z" fill={shade(wood, 0.14)} stroke={shade(wood, -0.45)} strokeWidth={0.8} />
      <circle cx={0} cy={-70} r={3.6} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.6} />
      <line x1={0} y1={-74} x2={0} y2={-84} stroke={trim} strokeWidth={2} />
      <circle cx={0} cy={-86} r={3} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.6} />
      {/* base molding */}
      <rect x={-40} y={68} width={80} height={4} rx={1.5} fill={withAlpha(shade(wood, 0.25), 0.55)} />
      <Screw x={-30} y={70} r={2} tone={trim} />
      <Screw x={30} y={70} r={2} tone={trim} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Loom                                                                */
/* ------------------------------------------------------------------ */

const Loom: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const cloth = p.paperWarm;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={82} ry={8} opacity={0.16} />
      {/* back posts */}
      {[-44, 44].map((x) => (
        <rect key={x} x={x - 4} y={-62} width={8} height={136} fill={withAlpha(shade(wood, 0.18), 0.75)} />
      ))}
      {/* frame */}
      <Piece d={rectPath(0, -70, 144, 12, 3)} fill={shade(wood, 0.08)} depth={4} />
      <Piece d={rectPath(0, 78, 144, 10, 3)} fill={shade(wood, 0.04)} depth={4} />
      {[-64, 64].map((x) => (
        <g key={x}>
          <Piece d={rectPath(x, 4, 10, 156, 3)} fill={shade(wood, 0.06)} depth={4} />
          <rect x={x - 6} y={-66} width={12} height={6} rx={2} fill={shade(wood, 0.18)} />
          <rect x={x - 6} y={72} width={12} height={6} rx={2} fill={shade(wood, 0.14)} />
          <Screw x={x} y={-44} r={2} tone={p.goldHighlight} />
          <Screw x={x} y={20} r={2} tone={p.goldHighlight} />
        </g>
      ))}
      {/* warp beam and threads */}
      <rect x={-60} y={-64} width={120} height={12} rx={5} fill={shade(wood, 0.12)} stroke={shade(wood, -0.45)} strokeWidth={0.8} />
      <ellipse cx={-64} cy={-57} rx={4} ry={7} fill={shade(wood, -0.18)} />
      <ellipse cx={64} cy={-57} rx={4} ry={7} fill={shade(wood, -0.18)} />
      {Array.from({ length: 19 }, (_, i) => {
        const x = -52 + i * (104 / 18);
        return <line key={i} x1={x} y1={-52} x2={x} y2={48} stroke={i % 7 === 3 ? p.accentPrimary : p.paperBase} strokeWidth={1.1} opacity={0.85} />;
      })}
      {/* heddle bars */}
      {[-26, -12].map((y) => (
        <rect key={y} x={-60} y={y} width={120} height={6} rx={2.5} fill={shade(wood, 0.16)} stroke={shade(wood, -0.45)} strokeWidth={0.7} />
      ))}
      {Array.from({ length: 13 }, (_, i) => {
        const x = -51 + i * (102 / 12);
        return (
          <g key={i}>
            <line x1={x} y1={-26} x2={x} y2={-12} stroke={shade(wood, -0.2)} strokeWidth={1.2} />
            <circle cx={x} cy={-19} r={1.1} fill="none" stroke={withAlpha(p.goldHighlight, 0.8)} strokeWidth={0.6} />
          </g>
        );
      })}
      {/* beater / reed */}
      <rect x={-66} y={-8} width={132} height={7} rx={2.5} fill={shade(wood, 0.2)} stroke={shade(wood, -0.45)} strokeWidth={0.7} />
      <rect x={-62} y={8} width={124} height={5} rx={2} fill={shade(wood, 0.14)} stroke={shade(wood, -0.45)} strokeWidth={0.7} />
      {Array.from({ length: 31 }, (_, i) => (
        <line key={i} x1={-59 + i * 3.94} y1={-1} x2={-59 + i * 3.94} y2={8} stroke={withAlpha(shade(wood, 0.12), 0.85)} strokeWidth={0.9} />
      ))}
      {[-48, 48].map((x) => (
        <g key={x}>
          <line x1={x} y1={-64} x2={x} y2={-8} stroke={p.inkSecondary} strokeWidth={1.4} />
          <circle cx={x} cy={-10} r={2.4} fill="none" stroke={shade(wood, 0.2)} strokeWidth={1.2} />
        </g>
      ))}
      {/* woven cloth */}
      <Piece d="M -58 22 L 58 22 L 58 60 Q 0 66 -58 60 Z" fill={cloth} depth={3} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M -57 ${27 + i * 7.6} Q 0 ${31 + i * 7.6} 57 ${27 + i * 7.6}`} fill="none" stroke={i % 2 === 0 ? withAlpha(p.accentPrimary, 0.7) : withAlpha(p.accentSecondary, 0.45)} strokeWidth={3.4} />
      ))}
      <path d="M -58 22 Q 0 28 58 22" fill="none" stroke={withAlpha(shade(cloth, -0.4), 0.5)} strokeWidth={1.2} />
      <path d="M -56 24 L -56 58 M 56 24 L 56 58" stroke={withAlpha(shade(cloth, -0.35), 0.4)} strokeWidth={1.1} />
      {/* cloth beam */}
      <rect x={-64} y={60} width={128} height={12} rx={5} fill={shade(wood, 0.16)} stroke={shade(wood, -0.45)} strokeWidth={0.8} />
      {[-66, 66].map((x) => (
        <g key={x}>
          <circle cx={x} cy={66} r={8} fill={shade(wood, 0.05)} stroke={shade(wood, -0.5)} strokeWidth={0.8} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <line key={i} x1={x + Math.cos(a) * 8} y1={66 + Math.sin(a) * 8} x2={x + Math.cos(a) * 10.4} y2={66 + Math.sin(a) * 10.4} stroke={shade(wood, -0.1)} strokeWidth={1.4} />;
          })}
          <circle cx={x} cy={66} r={2.4} fill={p.goldHighlight} />
        </g>
      ))}
      {/* shuttle on the race */}
      <Piece d={polyPath([[-30, 2], [-8, -5], [26, 2], [-8, 9]])} fill={p.paperDark} depth={2} />
      <path d="M -22 2 L 18 2" stroke={withAlpha(p.goldHighlight, 0.8)} strokeWidth={1.2} />
      <circle cx={-8} cy={2} r={2.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.5} />
      <path d="M -30 2 Q -40 -4 -46 0" fill="none" stroke={p.paperBase} strokeWidth={1} />
      {/* treadles */}
      <path d="M -48 88 L 4 70" stroke={shade(wood, 0.06)} strokeWidth={5} strokeLinecap="round" />
      <path d="M 48 88 L -4 70" stroke={shade(wood, 0.14)} strokeWidth={5} strokeLinecap="round" />
      <rect x={-4} y={66} width={8} height={8} rx={2} fill={shade(wood, -0.1)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Water pump                                                          */
/* ------------------------------------------------------------------ */

const WaterPump: ObjectArt = ({ palette: p }) => {
  const iron = p.accentSecondary;
  const stone = p.paperWarm;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={72} ry={8} opacity={0.17} />
      {/* stone trough */}
      <Piece d={rectPath(0, 74, 116, 26, 4)} fill={stone} depth={4} />
      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1={-56} y1={62 + 24 * t} x2={56} y2={62 + 24 * t} stroke={withAlpha(shade(stone, -0.45), 0.4)} strokeWidth={0.8} />
      ))}
      {[-36, -12, 12, 36].map((x, i) => (
        <line key={x} x1={x} y1={62 + (i % 2) * 8} x2={x} y2={62 + (i % 2) * 8 + 8} stroke={withAlpha(shade(stone, -0.45), 0.35)} strokeWidth={0.8} />
      ))}
      <rect x={-52} y={64} width={104} height={9} rx={3} fill={shade(stone, -0.18)} stroke={shade(stone, -0.45)} strokeWidth={0.8} />
      <rect x={-47} y={65} width={94} height={6} rx={2.5} fill={p.water} opacity={0.8} />
      <path d="M -34 68 q 8 -3 16 0 q 8 3 16 0" fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={1.1} />
      <path d="M 6 68 q 8 -3 16 0" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1} />
      {/* pump base flange */}
      <rect x={-20} y={57} width={34} height={7} rx={2} fill={shade(iron, 0.12)} stroke={shade(iron, -0.45)} strokeWidth={0.8} />
      <Rivets x1={-16} x2={9} y={60.5} count={4} tone={iron} />
      {/* pump column */}
      <Piece d={rectPath(-4, 24, 19, 66, 3)} fill={iron} depth={4} />
      <rect x={-13} y={20} width={37} height={9} rx={2.5} fill={shade(iron, 0.14)} stroke={shade(iron, -0.45)} strokeWidth={0.8} />
      <rect x={-12} y={34} width={35} height={4} rx={1.5} fill={shade(iron, 0.08)} />
      {[-4, 10].map((x) => (
        <line key={x} x1={x} y1={-8} x2={x} y2={50} stroke={withAlpha(shade(iron, x < 0 ? 0.35 : -0.3), 0.5)} strokeWidth={x < 0 ? 2.2 : 1.4} />
      ))}
      {/* pump head housing */}
      <Piece d={rectPath(-4, -18, 34, 30, 6)} fill={shade(iron, 0.1)} depth={4} />
      <circle cx={-4} cy={-20} r={13} fill={shade(iron, 0.16)} stroke={shade(iron, -0.5)} strokeWidth={1} />
      <circle cx={-4} cy={-20} r={6.4} fill={shade(iron, -0.18)} stroke={shade(iron, -0.5)} strokeWidth={0.7} />
      <circle cx={-4} cy={-20} r={2.2} fill={brass} />
      <circle cx={-4} cy={-31} r={2.6} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      {/* spout */}
      <path d="M 12 -20 Q 32 -20 32 2 L 32 10" fill="none" stroke={shade(iron, -0.3)} strokeWidth={12} strokeLinecap="round" />
      <path d="M 12 -20 Q 32 -20 32 2 L 32 10" fill="none" stroke={iron} strokeWidth={8} strokeLinecap="round" />
      <path d="M 13 -23 Q 28 -23 28 1" fill="none" stroke={withAlpha(shade(iron, 0.4), 0.6)} strokeWidth={2} strokeLinecap="round" />
      <rect x={24} y={10} width={16} height={5} rx={2} fill={shade(iron, 0.08)} stroke={shade(iron, -0.45)} strokeWidth={0.6} />
      {/* water stream into trough */}
      <path d="M 31 14 Q 28 34 27 56 Q 24 62 22 64 L 38 64 Q 35 54 35 34 Q 34 24 32 14 Z" fill={p.water} opacity={0.75} />
      <path d="M 29 20 Q 27 40 27 56" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={1.4} />
      <ellipse cx={30} cy={64} rx={16} ry={3} fill={withAlpha(p.paperBase, 0.35)} />
      {/* lever pivot bracket */}
      <path d="M -18 -26 L -18 -8 L -4 -8" fill="none" stroke={shade(iron, -0.1)} strokeWidth={5} strokeLinecap="round" />
      <circle cx={-18} cy={-28} r={5.4} fill={shade(iron, 0.18)} stroke={shade(iron, -0.5)} strokeWidth={0.8} />
      <circle cx={-18} cy={-28} r={1.8} fill={brass} />
      {/* long lever */}
      <line x1={-18} y1={-30} x2={-78} y2={-56} stroke={shade(iron, 0.06)} strokeWidth={7} strokeLinecap="round" />
      <line x1={-18} y1={-33} x2={-78} y2={-59} stroke={withAlpha(shade(iron, 0.4), 0.55)} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={-78} cy={-57} r={5} fill={shade(iron, 0.2)} stroke={shade(iron, -0.5)} strokeWidth={0.7} />
      <rect x={-88} y={-66} width={12} height={18} rx={5} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.7} transform="rotate(24 -82 -57)" />
      {/* connecting link */}
      <line x1={-42} y1={-44} x2={-8} y2={-30} stroke={shade(iron, 0.24)} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={-42} cy={-44} r={3} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      <circle cx={-8} cy={-30} r={3} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      {/* bolts */}
      {[[-12, 6], [12, 6], [-12, 40], [12, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.4} fill={withAlpha(shade(iron, -0.5), 0.65)} />
      ))}
      <Screw x={-4} y={52} r={2.2} tone={brass} />
      {/* trough feet */}
      <rect x={-48} y={86} width={22} height={4} rx={1.5} fill={shade(stone, -0.3)} />
      <rect x={26} y={86} width={22} height={4} rx={1.5} fill={shade(stone, -0.3)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Windpump                                                            */
/* ------------------------------------------------------------------ */

const Windpump: ObjectArt = ({ palette: p }) => {
  const steel = p.paperDark;
  const sail = p.paperBase;
  const cx = 0;
  const cy = -54;
  const hwAt = (y: number) => 15 + (48 - 15) * ((y + 28) / 106);
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={66} ry={8} opacity={0.16} />
      {/* concrete pad */}
      <rect x={-58} y={80} width={116} height={8} rx={2} fill={shade(p.paperWarm, -0.12)} stroke={shade(p.paperWarm, -0.45)} strokeWidth={0.8} />
      {/* tail vane behind rotor */}
      <line x1={0} y1={-54} x2={54} y2={-54} stroke={steel} strokeWidth={5} strokeLinecap="round" />
      <Piece d={polyPath([[54, -70], [88, -62], [88, -36], [54, -42]])} fill={p.accentPrimary} depth={3} />
      <path d="M 58 -66 L 84 -60 M 58 -38 L 84 -42" stroke={withAlpha(shade(p.accentPrimary, 0.4), 0.5)} strokeWidth={1.2} />
      <path d="M 60 -66 L 60 -38 M 74 -62 L 74 -40" stroke={withAlpha(shade(p.accentPrimary, -0.35), 0.45)} strokeWidth={1} />
      {/* back legs */}
      {[-1, 1].map((s) => (
        <line key={s} x1={s * 10} y1={-24} x2={s * 32} y2={78} stroke={withAlpha(shade(steel, 0.28), 0.65)} strokeWidth={4} strokeLinecap="round" />
      ))}
      {/* lattice tower */}
      {[-1, 1].map((s) => (
        <line key={s} x1={s * 15} y1={-28} x2={s * 48} y2={78} stroke={steel} strokeWidth={6} strokeLinecap="round" />
      ))}
      {[-1, 1].map((s) => (
        <line key={s} x1={s * 18} y1={-26} x2={s * 44} y2={76} stroke={withAlpha(shade(steel, 0.35), 0.45)} strokeWidth={1.4} strokeLinecap="round" />
      ))}
      {[-28, -2, 24, 50, 76].map((y, i) => {
        const hw = hwAt(y);
        const nextY = i < 4 ? [-2, 24, 50, 76][i] : 78;
        const hw2 = hwAt(nextY);
        return (
          <g key={y}>
            <line x1={-hw} y1={y} x2={hw} y2={y} stroke={withAlpha(steel, 0.85)} strokeWidth={1.5} />
            {i < 4 && (
              <>
                <line x1={-hw} y1={y} x2={hw2} y2={nextY} stroke={withAlpha(steel, 0.55)} strokeWidth={1.1} />
                <line x1={hw} y1={y} x2={-hw2} y2={nextY} stroke={withAlpha(steel, 0.55)} strokeWidth={1.1} />
              </>
            )}
            <circle cx={-hw} cy={y} r={1.8} fill={p.goldHighlight} opacity={0.85} />
            <circle cx={hw} cy={y} r={1.8} fill={p.goldHighlight} opacity={0.85} />
          </g>
        );
      })}
      {/* pump rod */}
      <rect x={-2.4} y={-34} width={4.8} height={104} fill={shade(steel, 0.12)} stroke={withAlpha(shade(steel, -0.5), 0.5)} strokeWidth={0.5} />
      {[-16, 8, 32, 56].map((y) => (
        <rect key={y} x={-5} y={y} width={10} height={4} rx={1.5} fill={p.goldHighlight} opacity={0.85} />
      ))}
      {/* platform + gearbox */}
      <rect x={-28} y={-36} width={56} height={7} rx={2} fill={shade(steel, 0.1)} stroke={shade(steel, -0.45)} strokeWidth={0.7} />
      <rect x={-14} y={-46} width={28} height={13} rx={4} fill={shade(steel, 0.18)} stroke={shade(steel, -0.45)} strokeWidth={0.8} />
      <circle cx={0} cy={-54} r={9} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.8} />
      {/* rotor blades */}
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r0 = 15;
        const r1 = 38;
        const pts: Array<[number, number]> = [
          [cx + Math.cos(a - 0.1) * r0, cy + Math.sin(a - 0.1) * r0],
          [cx + Math.cos(a + 0.1) * r0, cy + Math.sin(a + 0.1) * r0],
          [cx + Math.cos(a + 0.17) * r1, cy + Math.sin(a + 0.17) * r1],
          [cx + Math.cos(a - 0.15) * r1, cy + Math.sin(a - 0.15) * r1],
        ];
        return (
          <Piece
            key={i}
            d={polyPath(pts)}
            fill={i % 2 === 0 ? sail : shade(sail, -0.08)}
            depth={2}
            edge={withAlpha(shade(sail, -0.5), 0.45)}
            rim={false}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={38} fill="none" stroke={withAlpha(p.paperDark, 0.65)} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={15} fill="none" stroke={withAlpha(p.paperDark, 0.7)} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={10} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.8} />
      <circle cx={cx - 3} cy={cy - 3} r={3.4} fill={withAlpha(p.paperBase, 0.35)} />
      <circle cx={cx} cy={cy} r={3} fill={p.goldHighlight} />
      {/* ladder rungs on the left leg */}
      {[-8, 12, 32, 52].map((y, i) => (
        <line key={y} x1={-hwAt(y) - 3} y1={y} x2={-hwAt(y) + 7 - i} y2={y} stroke={p.goldHighlight} strokeWidth={1.8} opacity={0.8} />
      ))}
      {/* pump head at base */}
      <rect x={-10} y={64} width={20} height={16} rx={4} fill={shade(steel, 0.14)} stroke={shade(steel, -0.45)} strokeWidth={0.8} />
      <rect x={-13} y={76} width={26} height={5} rx={2} fill={shade(steel, -0.1)} />
      <Screw x={0} y={58} r={2} tone={p.goldHighlight} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Sewing machine                                                      */
/* ------------------------------------------------------------------ */

const SewingMachine: ObjectArt = ({ palette: p }) => {
  const shell = mix(p.inkPrimary, p.paperDark, 0.42);
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={80} ry={8} opacity={0.18} />
      {/* feet */}
      <rect x={-58} y={80} width={22} height={7} rx={2.5} fill={shade(shell, -0.2)} />
      <rect x={38} y={80} width={22} height={7} rx={2.5} fill={shade(shell, -0.2)} />
      {/* base plate */}
      <Piece d={rectPath(0, 74, 148, 10, 3)} fill={shade(shell, 0.1)} depth={3} />
      {/* bed */}
      <Piece d={rectPath(0, 62, 138, 18, 4)} fill={shell} depth={5} />
      <rect x={-66} y={53} width={132} height={5} rx={2} fill={shade(shell, 0.16)} />
      <path d="M -60 56 L 60 56" stroke={withAlpha(brass, 0.65)} strokeWidth={1.3} />
      <path d="M -58 66 L 58 66" stroke={withAlpha(brass, 0.35)} strokeWidth={1} />
      {/* slide plate + bobbin cover */}
      <rect x={-4} y={58} width={40} height={11} rx={2} fill={shade(shell, 0.22)} stroke={withAlpha(brass, 0.6)} strokeWidth={0.8} />
      <circle cx={16} cy={63.5} r={1.4} fill={brass} />
      {/* column */}
      <Piece d="M 34 56 L 34 2 Q 34 -18 48 -18 L 58 -18 L 58 56 Z" fill={shell} depth={5} />
      <path d="M 38 52 L 38 2 Q 38 -13 49 -13" fill="none" stroke={withAlpha(brass, 0.7)} strokeWidth={1.2} />
      {/* curved arm */}
      <Piece d="M 57 -10 Q 54 -34 26 -36 L -20 -36 Q -41 -36 -43 -20 L -43 -2 L -30 -2 L -30 -21 Q -28 -25 -18 -25 L 25 -25 Q 40 -25 42 -8 L 42 -4 L 57 -4 Z" fill={shell} depth={5} />
      <path d="M 52 -12 Q 49 -29 25 -30 L -18 -30 Q -35 -30 -37 -18" fill="none" stroke={withAlpha(p.paperBase, 0.2)} strokeWidth={2.4} strokeLinecap="round" />
      {/* gold scroll decals on arm and column */}
      <path d="M 8 -17 Q 16 -24 24 -17 Q 30 -12 22 -9" fill="none" stroke={withAlpha(brass, 0.85)} strokeWidth={1.6} strokeLinecap="round" />
      <path d="M -8 -17 Q -16 -24 -24 -17 Q -30 -12 -22 -9" fill="none" stroke={withAlpha(brass, 0.7)} strokeWidth={1.4} strokeLinecap="round" />
      <path d="M 46 6 Q 52 0 48 8 Q 45 14 52 12" fill="none" stroke={withAlpha(brass, 0.55)} strokeWidth={1.2} />
      <circle cx={0} cy={-18} r={2} fill={brass} opacity={0.8} />
      {/* head / faceplate */}
      <Piece d={rectPath(-35, -6, 24, 44, 7)} fill={shade(shell, 0.04)} depth={4} />
      <rect x={-42} y={-12} width={7} height={28} rx={2.5} fill={shade(brass, -0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={-38.5} cy={-1} r={2} fill={shade(brass, -0.25)} />
      <circle cx={-38.5} cy={9} r={2} fill={shade(brass, -0.25)} />
      {/* needle bar + presser foot */}
      <rect x={-33} y={14} width={3.2} height={28} fill={shade(p.paperBase, -0.18)} stroke={shade(p.paperBase, -0.5)} strokeWidth={0.4} />
      <path d="M -31.4 42 L -31.4 48 L -35 49" fill="none" stroke={p.inkSecondary} strokeWidth={1.3} strokeLinecap="round" />
      <path d="M -40 42 L -31 42 L -31 45 L -38 45 Z" fill={shade(brass, -0.08)} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      <rect x={-42} y={16} width={4} height={16} rx={1.5} fill={shade(shell, 0.3)} />
      {/* fabric under the needle */}
      <Piece d="M -56 50 L -44 44 L -12 44 L 4 50 L -10 57 L -44 57 Z" fill={p.paperBase} depth={2} />
      <path d="M -44 47 L 0 47" stroke={withAlpha(p.accentPrimary, 0.8)} strokeWidth={1.4} strokeDasharray="3 2" />
      <path d="M -40 52 Q -20 54 0 51" fill="none" stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={0.8} />
      {/* handwheel */}
      <circle cx={66} cy={22} r={17} fill={shade(shell, 0.18)} stroke={shade(shell, -0.5)} strokeWidth={1.2} />
      <circle cx={66} cy={22} r={12} fill={shade(shell, 0.04)} stroke={withAlpha(brass, 0.5)} strokeWidth={1} />
      {[0, 72, 144, 216, 288].map((deg) => (
        <line key={deg} x1={66} y1={22} x2={66 + Math.cos((deg * Math.PI) / 180) * 12} y2={22 + Math.sin((deg * Math.PI) / 180) * 12} stroke={withAlpha(brass, 0.75)} strokeWidth={2.2} transform={`rotate(${deg} 66 22)`} />
      ))}
      <circle cx={66} cy={22} r={4.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={66} cy={22} r={1.4} fill={shade(shell, -0.2)} />
      {/* thread spool */}
      <rect x={4} y={-56} width={10} height={6} rx={1.5} fill={shade(brass, -0.12)} />
      <rect x={5} y={-52} width={8} height={14} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.45)} strokeWidth={0.6} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={5} y1={-49 + i * 4} x2={13} y2={-49 + i * 4} stroke={withAlpha(shade(p.accentPrimary, -0.4), 0.6)} strokeWidth={0.8} />
      ))}
      <rect x={7} y={-60} width={4} height={5} rx={1} fill={shade(shell, 0.2)} />
      {/* thread path to the tensioner */}
      <path d="M 9 -52 Q 14 -38 2 -34 Q -14 -30 -26 -24" fill="none" stroke={p.accentPrimary} strokeWidth={1.1} />
      <circle cx={-28} cy={-22} r={3.6} fill={shade(brass, 0.08)} stroke={shade(brass, -0.55)} strokeWidth={0.7} />
      <circle cx={-28} cy={-22} r={1.4} fill={shade(shell, -0.2)} />
      {/* stitch length lever */}
      <rect x={47} y={-6} width={3} height={20} fill={shade(brass, -0.12)} rx={1} />
      <circle cx={48.5} cy={-8} r={3.2} fill={shade(p.paperBase, -0.05)} stroke={shade(p.paperBase, -0.45)} strokeWidth={0.6} />
      <Screw x={52} y={46} r={2} tone={brass} />
      <Screw x={-58} y={64} r={2} tone={brass} />
      <circle cx={-50} cy={74} r={2.6} fill={shade(shell, -0.25)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Hand crank grinder                                                  */
/* ------------------------------------------------------------------ */

const HandCrankGrinder: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  const iron = mix(p.paperDark, p.inkPrimary, 0.35);
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={88} rx={58} ry={8} opacity={0.18} />
      {/* hopper */}
      <Piece d={polyPath([[-36, -52], [36, -52], [23, -16], [-23, -16]])} fill={wood} depth={4} />
      <Grain tone={wood} x={0} y={-34} w={56} h={32} rows={4} />
      {[-24, -12, 0, 12, 24].map((x) => (
        <line key={x} x1={x} y1={-49} x2={x * 0.66} y2={-19} stroke={withAlpha(shade(wood, -0.4), 0.4)} strokeWidth={0.9} />
      ))}
      <ellipse cx={0} cy={-52} rx={36} ry={7} fill={shade(wood, 0.1)} stroke={shade(wood, -0.45)} strokeWidth={0.9} />
      <ellipse cx={0} cy={-52} rx={28} ry={4.6} fill={shade(wood, -0.45)} />
      <rect x={-33} y={-54} width={66} height={3} rx={1.5} fill={shade(iron, 0.12)} />
      <rect x={-24} y={-18} width={48} height={4} rx={1.5} fill={shade(iron, 0.1)} />
      {/* throat */}
      <Piece d={polyPath([[-18, -16], [18, -16], [13, -5], [-13, -5]])} fill={shade(iron, 0.02)} depth={2} />
      {/* cast body */}
      <Piece d={rectPath(0, 12, 54, 34, 7)} fill={iron} depth={4} />
      <rect x={-23} y={-1} width={46} height={3} rx={1.5} fill={withAlpha(shade(iron, 0.35), 0.5)} />
      <circle cx={-12} cy={12} r={7} fill={shade(iron, 0.14)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      <circle cx={-12} cy={12} r={2.4} fill={brass} />
      <Screw x={12} y={6} r={2.1} tone={brass} />
      <Screw x={-12} y={23} r={2.1} tone={brass} />
      {/* exposed burr gear */}
      <Gear p={p} x={-25} y={-2} r={10} teeth={10} fill={shade(brass, -0.05)} hub={false} />
      <circle cx={-25} cy={-2} r={2.2} fill={shade(iron, -0.1)} />
      {/* drawer */}
      <Piece d={rectPath(0, 36, 42, 18, 3)} fill={shade(wood, 0.04)} depth={3} />
      <rect x={-17} y={29} width={34} height={12} rx={2} fill={wood} stroke={shade(wood, -0.45)} strokeWidth={0.7} />
      <line x1={-15} y1={35} x2={15} y2={35} stroke={withAlpha(shade(wood, -0.35), 0.5)} strokeWidth={0.8} />
      <circle cx={0} cy={35} r={2.6} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      {/* base plate */}
      <rect x={-30} y={47} width={60} height={8} rx={2.5} fill={shade(iron, 0.16)} stroke={shade(iron, -0.45)} strokeWidth={0.8} />
      <rect x={-26} y={53} width={52} height={4} rx={1.5} fill={shade(iron, -0.18)} />
      {/* mounting clamp at the left */}
      <path d="M -30 44 L -44 44 L -44 34 L -37 34 L -37 40 L -30 40 Z" fill={shade(iron, -0.05)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      <rect x={-48} y={42} width={5} height={14} rx={2} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      {/* crank axle + disc */}
      <rect x={26} y={8} width={15} height={5} rx={2} fill={shade(iron, 0.22)} stroke={shade(iron, -0.45)} strokeWidth={0.6} />
      <circle cx={43} cy={10} r={10} fill={shade(iron, 0.18)} stroke={shade(iron, -0.5)} strokeWidth={0.9} />
      <circle cx={43} cy={10} r={4} fill={shade(brass, -0.1)} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      <circle cx={43} cy={10} r={1.4} fill={shade(iron, -0.25)} />
      {/* crank arm + wooden grip */}
      <path d="M 43 10 L 56 -12" stroke={shade(iron, 0.06)} strokeWidth={5.4} strokeLinecap="round" />
      <path d="M 43 10 L 56 -12" stroke={withAlpha(shade(iron, 0.4), 0.5)} strokeWidth={1.2} strokeLinecap="round" />
      <rect x={50} y={-24} width={11} height={22} rx={5} fill={p.paperDark} stroke={shade(p.paperDark, -0.45)} strokeWidth={0.7} transform="rotate(26 55 -13)" />
      <circle cx={58} cy={-13} r={2.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      <Screw x={-24} y={44} r={2} tone={brass} />
      <Screw x={24} y={44} r={2} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Pulley block                                                        */
/* ------------------------------------------------------------------ */

const PulleyBlock: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const iron = p.inkSecondary;
  const rope = p.paperWarm;
  return (
    <g>
      <Ground p={p} x={0} y={92} rx={44} ry={7} opacity={0.15} />
      {/* overhead beam */}
      <Piece d={rectPath(0, -80, 116, 12, 3)} fill={shade(wood, 0.05)} depth={4} />
      <Grain tone={wood} x={0} y={-80} w={104} h={8} rows={2} />
      <Screw x={-46} y={-80} r={2.2} tone={p.goldHighlight} />
      <Screw x={46} y={-80} r={2.2} tone={p.goldHighlight} />
      {/* top ring */}
      <circle cx={0} cy={-92} r={6} fill="none" stroke={shade(iron, 0.15)} strokeWidth={3.2} />
      <rect x={-3} y={-86} width={6} height={9} rx={2} fill={shade(iron, 0.1)} />
      {/* block cheeks */}
      <Piece d={rectPath(0, -22, 58, 86, 11)} fill={wood} depth={5} />
      <rect x={-24} y={-58} width={48} height={4} rx={2} fill={withAlpha(shade(wood, 0.32), 0.5)} />
      <rect x={-24} y={16} width={48} height={4} rx={2} fill={withAlpha(shade(wood, -0.3), 0.4)} />
      <Grain tone={wood} x={0} y={-22} w={44} h={70} rows={4} opacity={0.3} />
      {/* iron straps */}
      {[-56, -8, 12].map((y) => (
        <g key={y}>
          <rect x={-30} y={y} width={60} height={5} rx={2} fill={shade(iron, 0.12)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
          <circle cx={-25} cy={y + 2.5} r={1.4} fill={shade(iron, 0.4)} />
          <circle cx={25} cy={y + 2.5} r={1.4} fill={shade(iron, 0.4)} />
        </g>
      ))}
      {/* sheaves */}
      {[-40, -4].map((y, i) => (
        <g key={y}>
          <circle cx={0} cy={y} r={21} fill={shade(iron, 0.18)} stroke={shade(iron, -0.5)} strokeWidth={1} />
          <circle cx={0} cy={y} r={17} fill={shade(iron, 0.02)} stroke={withAlpha(shade(iron, 0.3), 0.6)} strokeWidth={1.6} />
          <circle cx={0} cy={y} r={13.5} fill="none" stroke={withAlpha(shade(iron, -0.4), 0.55)} strokeWidth={1} />
          <circle cx={0} cy={y} r={5} fill={shade(iron, 0.22)} stroke={shade(iron, -0.5)} strokeWidth={0.7} />
          <circle cx={0} cy={y} r={1.8} fill={shade(p.goldHighlight, -0.05)} />
          <circle cx={0} cy={y} r={8} fill="none" stroke={withAlpha(p.goldHighlight, 0.35)} strokeWidth={0.8} strokeDasharray={i === 0 ? '3 3' : '2 4'} />
        </g>
      ))}
      {/* rope falls behind the block */}
      {[-15, 15].map((x) => (
        <g key={x}>
          <line x1={x} y1={-74} x2={x} y2={42} stroke={shade(rope, -0.3)} strokeWidth={5.4} strokeLinecap="round" />
          <line x1={x} y1={-74} x2={x} y2={42} stroke={rope} strokeWidth={3.6} strokeLinecap="round" />
          {Array.from({ length: 13 }, (_, i) => (
            <line key={i} x1={x - 2.2} y1={-68 + i * 8.6} x2={x + 2.2} y2={-64 + i * 8.6} stroke={withAlpha(shade(rope, -0.4), 0.6)} strokeWidth={0.8} />
          ))}
        </g>
      ))}
      {/* rope wrapped over the sheaves */}
      {[-40, -4].map((y) => (
        <g key={y}>
          <path d={`M -15 ${y - 4} A 21 20 0 0 0 15 ${y - 4}`} fill="none" stroke={rope} strokeWidth={4} />
          <path d={`M -15 ${y - 4} A 21 20 0 0 0 15 ${y - 4}`} fill="none" stroke={withAlpha(shade(rope, -0.4), 0.55)} strokeWidth={1} strokeDasharray="2 3" />
        </g>
      ))}
      {/* lower hook assembly */}
      <rect x={-8} y={40} width={16} height={9} rx={3} fill={shade(iron, 0.16)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      <circle cx={0} cy={54} r={6.4} fill="none" stroke={shade(iron, 0.18)} strokeWidth={3.4} />
      <path d="M 0 60 Q 0 74 10 74 Q 18 74 18 66 Q 18 60 12 58" fill="none" stroke={shade(iron, 0.15)} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M 0 60 Q 0 74 10 74 Q 18 74 18 66 Q 18 60 12 58" fill="none" stroke={withAlpha(shade(iron, 0.45), 0.5)} strokeWidth={1.2} strokeLinecap="round" />
      <circle cx={0} cy={54} r={2} fill={shade(iron, 0.4)} />
      {/* label plate */}
      <rect x={-13} y={-24} width={26} height={10} rx={2} fill={shade(p.goldHighlight, -0.05)} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      <rect x={-8} y={-21} width={16} height={2} fill={withAlpha(p.paperBase, 0.5)} />
      <rect x={-5} y={-17} width={10} height={1.6} fill={withAlpha(p.paperBase, 0.35)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Wheel and axle                                                      */
/* ------------------------------------------------------------------ */

const WheelAndAxle: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  const iron = p.paperDark;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={92} ry={9} opacity={0.17} />
      {/* base */}
      <Piece d={rectPath(0, 80, 180, 12, 3)} fill={shade(iron, 0.04)} depth={4} />
      <Grain tone={iron} x={0} y={80} w={166} h={8} rows={2} />
      {/* uprights */}
      {[-78, 62].map((x) => (
        <g key={x}>
          <Piece d={polyPath([[x - 8, 76], [x - 5, 0], [x + 5, 0], [x + 8, 76]])} fill={shade(wood, -0.02)} depth={3} />
          <Grain tone={wood} x={x} y={38} w={12} h={70} rows={4} opacity={0.3} />
          <rect x={x - 10} y={-6} width={20} height={14} rx={3} fill={shade(iron, 0.18)} stroke={shade(iron, -0.45)} strokeWidth={0.8} />
          <Screw x={x} y={-1} r={2} tone={p.goldHighlight} />
          <Screw x={x} y={62} r={2.2} tone={p.goldHighlight} />
        </g>
      ))}
      {/* axle */}
      <rect x={-78} y={1} width={146} height={7} rx={2} fill={shade(iron, 0.22)} stroke={shade(iron, -0.5)} strokeWidth={0.7} />
      {/* large wheel */}
      <SpokedWheel p={p} x={-26} y={4} r={46} spokes={10} rim={wood} tire={shade(wood, -0.34)} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <rect
            key={i}
            x={-26 + Math.cos(a) * 43 - 4.2}
            y={4 + Math.sin(a) * 43 - 3}
            width={8.4}
            height={6}
            rx={1.4}
            fill={i % 2 === 0 ? shade(wood, 0.1) : shade(wood, -0.06)}
            stroke={withAlpha(shade(wood, -0.5), 0.5)}
            strokeWidth={0.6}
            transform={`rotate(${(a * 180) / Math.PI} ${-26 + Math.cos(a) * 43} ${4 + Math.sin(a) * 43})`}
          />
        );
      })}
      <circle cx={-26} cy={4} r={9} fill={shade(iron, 0.2)} stroke={shade(iron, -0.5)} strokeWidth={0.8} />
      <circle cx={-26} cy={4} r={3.4} fill={p.goldHighlight} />
      {/* drum on the axle */}
      <g>
        <rect x={24} y={-10} width={30} height={28} rx={4} fill={shade(wood, 0.06)} stroke={shade(wood, -0.5)} strokeWidth={0.9} />
        <ellipse cx={24} cy={4} rx={6} ry={14} fill={shade(wood, 0.16)} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
        <ellipse cx={54} cy={4} rx={6} ry={14} fill={shade(wood, -0.1)} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={39} cy={-3 + i * 6} rx={14} ry={2.4} fill="none" stroke={shade(p.accentSecondary, -0.15)} strokeWidth={2.4} opacity={0.8} />
        ))}
        <rect x={47} y={-12} width={3} height={10} rx={1} fill={p.goldHighlight} />
        <path d="M 54 8 Q 58 12 56 22" fill="none" stroke={p.accentSecondary} strokeWidth={2.2} />
        <path d="M 56 22 L 56 46" stroke={p.accentSecondary} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 56 22 L 56 46" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={0.7} />
        {/* hanging weight */}
        <path d="M 56 46 L 50 50 L 52 74 L 66 74 L 68 50 Z" fill={shade(wood, -0.16)} stroke={shade(wood, -0.5)} strokeWidth={0.9} />
        <path d="M 52 58 L 67 58 M 51 68 L 68 68" stroke={withAlpha(shade(wood, -0.5), 0.5)} strokeWidth={1} />
        <path d="M 54 48 Q 58 42 62 48" fill="none" stroke={p.accentSecondary} strokeWidth={2} />
        <rect x={53} y={52} width={14} height={3} rx={1.5} fill={shade(wood, 0.12)} />
      </g>
      {/* crank */}
      <rect x={54} y={1.5} width={16} height={4} rx={1.5} fill={shade(iron, 0.25)} />
      <path d="M 68 4 L 68 22" stroke={shade(iron, 0.04)} strokeWidth={4.6} strokeLinecap="round" />
      <rect x={62} y={20} width={12} height={18} rx={5} fill={shade(wood, -0.08)} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
      <circle cx={68} cy={4} r={3} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.5} />
      <Screw x={-26} y={-1} r={2.4} tone={p.goldHighlight} />
      <Screw x={39} y={76} r={2.2} tone={p.goldHighlight} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Dynamo                                                              */
/* ------------------------------------------------------------------ */

const Dynamo: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  const iron = p.paperDark;
  const copper = p.accentPrimary;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={72} ry={8} opacity={0.18} />
      {/* base */}
      <Piece d={rectPath(0, 74, 132, 13, 3)} fill={iron} depth={4} />
      <Grain tone={iron} x={0} y={74} w={120} h={8} rows={2} />
      <Screw x={-56} y={74} r={2.2} tone={brass} />
      <Screw x={56} y={74} r={2.2} tone={brass} />
      {/* magnet pedestals */}
      {[-36, 36].map((x) => (
        <g key={x}>
          <rect x={x - 9} y={48} width={18} height={22} rx={2} fill={shade(steel, 0.05)} stroke={shade(steel, -0.5)} strokeWidth={0.8} />
          <Rivets x1={x - 5} x2={x + 5} y={52} count={2} tone={steel} />
        </g>
      ))}
      {/* horseshoe magnet */}
      <Piece
        d="M -46 50 L -46 -26 Q -46 -52 0 -52 Q 46 -52 46 -26 L 46 50 L 26 50 L 26 -24 Q 26 -34 0 -34 Q -26 -34 -26 -24 L -26 50 Z"
        fill={steel}
        depth={5}
      />
      <path d="M -40 42 L -40 -28 Q -40 -44 0 -44 Q 40 -44 40 -28 L 40 42" fill="none" stroke={withAlpha(shade(steel, 0.4), 0.55)} strokeWidth={1.6} />
      <path d="M -34 42 L -34 -30 Q -34 -38 0 -38 Q 34 -38 34 -30 L 34 42" fill="none" stroke={withAlpha(shade(steel, -0.4), 0.45)} strokeWidth={1.2} />
      <path d="M 0 -50 L 0 -38" stroke={withAlpha(shade(steel, -0.45), 0.5)} strokeWidth={1.2} />
      <circle cx={0} cy={-45} r={2} fill={brass} />
      {/* field coils */}
      <Coil x={-36} y={14} w={21} h={54} tone={copper} bands={12} capTone={shade(brass, -0.1)} />
      <Coil x={36} y={14} w={21} h={54} tone={copper} bands={12} capTone={shade(brass, -0.1)} />
      {[-36, 36].map((x) => (
        <g key={x}>
          <rect x={x - 7} y={-16} width={14} height={5} rx={2} fill={shade(brass, 0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
          <rect x={x - 7} y={40} width={14} height={5} rx={2} fill={shade(brass, -0.15)} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
        </g>
      ))}
      {/* pole shoes */}
      <rect x={-31} y={42} width={12} height={10} rx={2} fill={shade(steel, -0.16)} stroke={shade(steel, -0.55)} strokeWidth={0.7} />
      <rect x={19} y={42} width={12} height={10} rx={2} fill={shade(steel, -0.16)} stroke={shade(steel, -0.55)} strokeWidth={0.7} />
      {/* armature */}
      <circle cx={0} cy={51} r={19} fill={shade(iron, 0.14)} stroke={shade(iron, -0.5)} strokeWidth={1} />
      <circle cx={0} cy={51} r={16} fill={shade(brass, -0.12)} stroke={shade(brass, -0.5)} strokeWidth={0.8} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 6}
            y1={51 + Math.sin(a) * 6}
            x2={Math.cos(a) * 14.4}
            y2={51 + Math.sin(a) * 14.4}
            stroke={i % 2 === 0 ? copper : shade(brass, 0.18)}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={0} cy={51} r={6} fill={shade(iron, 0.22)} stroke={shade(iron, -0.5)} strokeWidth={0.8} />
      <circle cx={0} cy={51} r={2.2} fill={brass} />
      {/* brushes and commutator */}
      <rect x={14} y={42} width={9} height={7} rx={2} fill={shade(iron, 0.24)} stroke={shade(iron, -0.45)} strokeWidth={0.6} />
      <rect x={23} y={43} width={4} height={5} fill={brass} />
      <path d="M 27 45 Q 40 42 46 56" fill="none" stroke={copper} strokeWidth={2.2} strokeLinecap="round" />
      <rect x={-23} y={42} width={9} height={7} rx={2} fill={shade(iron, 0.18)} stroke={shade(iron, -0.45)} strokeWidth={0.6} />
      {/* terminals */}
      {[46, 56].map((x) => (
        <g key={x}>
          <rect x={x - 2} y={62} width={4} height={12} rx={1.5} fill={shade(brass, -0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
          <circle cx={x} cy={60} r={3.2} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
          <circle cx={x} cy={60} r={1.2} fill={shade(brass, -0.35)} />
        </g>
      ))}
      <path d="M 27 56 Q 36 62 46 62" fill="none" stroke={copper} strokeWidth={1.8} />
      <path d="M -23 50 Q -24 58 -2 64" fill="none" stroke={copper} strokeWidth={1.6} opacity={0.8} />
      {/* plate */}
      <rect x={-14} y={-3} width={28} height={9} rx={2} fill={shade(brass, 0.02)} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      <circle cx={0} cy={1.5} r={2.2} fill={shade(brass, -0.28)} />
      <path d="M -8 1.5 L -4 1.5 M 4 1.5 L 8 1.5" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={0.8} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Telegraph relay                                                     */
/* ------------------------------------------------------------------ */

const TelegraphRelay: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  const iron = p.paperDark;
  const brass = p.goldHighlight;
  const copper = p.accentPrimary;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={74} ry={8} opacity={0.17} />
      {/* base */}
      <Piece d={rectPath(0, 68, 142, 20, 4)} fill={wood} depth={4} />
      <Grain tone={wood} x={0} y={68} w={130} h={12} rows={3} />
      <rect x={-68} y={58} width={136} height={4} rx={1.5} fill={shade(wood, 0.1)} />
      <Screw x={-58} y={64} r={2.2} tone={brass} />
      <Screw x={-58} y={75} r={2.2} tone={brass} />
      <Screw x={58} y={64} r={2.2} tone={brass} />
      <Screw x={58} y={75} r={2.2} tone={brass} />
      {/* coil bobbins */}
      <Coil x={-28} y={18} w={24} h={50} tone={copper} bands={11} capTone={shade(brass, -0.08)} />
      <Coil x={6} y={18} w={24} h={50} tone={copper} bands={11} capTone={shade(brass, -0.08)} />
      {/* cores */}
      <circle cx={-28} cy={-8} r={5} fill={shade(brass, 0.04)} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={6} cy={-8} r={5} fill={shade(brass, 0.04)} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      {/* yoke */}
      <Piece d={rectPath(-11, -5, 64, 7, 2)} fill={shade(iron, 0.15)} depth={3} />
      <Rivets x1={-36} x2={14} y={-5} count={4} tone={iron} />
      {/* pivot standard */}
      <rect x={17} y={-22} width={7} height={28} rx={2} fill={shade(iron, 0.1)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      <circle cx={20} cy={-24} r={5.2} fill={shade(brass, -0.05)} stroke={shade(brass, -0.55)} strokeWidth={0.8} />
      <circle cx={20} cy={-24} r={1.8} fill={shade(brass, -0.4)} />
      {/* armature lever */}
      <Piece d={polyPath([[-58, -26], [-58, -19], [12, -22], [12, -29]])} fill={shade(brass, -0.03)} depth={3} />
      <path d="M -54 -24.5 L 8 -26.5" stroke={withAlpha(shade(brass, 0.5), 0.6)} strokeWidth={1.2} />
      <rect x={-58} y={-28} width={9} height={11} rx={2} fill={shade(iron, 0.16)} />
      {/* spring post and spring */}
      <rect x={-38} y={2} width={5} height={26} rx={1.5} fill={shade(brass, -0.1)} />
      <path d="M -35 0 L -40 6 L -30 10 L -40 14 L -30 18 L -40 22 L -35 26" fill="none" stroke={shade(brass, -0.28)} strokeWidth={1.4} strokeLinecap="round" />
      {/* contact posts */}
      {[-22, -4].map((x) => (
        <g key={x}>
          <rect x={x - 3} y={-12} width={6} height={22} rx={1.5} fill={shade(brass, 0.02)} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
          <ellipse cx={x} cy={-13} rx={4.6} ry={2.4} fill={shade(brass, 0.1)} stroke={shade(brass, -0.55)} strokeWidth={0.5} />
          <circle cx={x} cy={-14} r={1.2} fill={shade(brass, -0.35)} />
        </g>
      ))}
      {/* adjusting screw */}
      <rect x={-56} y={-44} width={4} height={17} rx={1} fill={shade(brass, 0.02)} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      <circle cx={-54} cy={-46} r={4.4} fill={shade(brass, 0.06)} stroke={shade(brass, -0.55)} strokeWidth={0.7} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={-57.4} y1={-48 + i * 1.6} x2={-50.6} y2={-48 + i * 1.6} stroke={withAlpha(shade(brass, -0.5), 0.7)} strokeWidth={0.6} />
      ))}
      <circle cx={-54} cy={-46} r={1.4} fill={shade(iron, -0.1)} />
      {/* binding posts and wiring */}
      {[-54, -38, 30, 46].map((x, i) => (
        <g key={x}>
          <rect x={x - 2.4} y={50} width={4.8} height={13} rx={2} fill={shade(brass, -0.02)} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
          <circle cx={x} cy={48} r={4} fill={shade(brass, 0.05)} stroke={shade(brass, -0.55)} strokeWidth={0.6} />
          <circle cx={x} cy={48} r={1.5} fill={shade(brass, -0.4)} />
          <path d={i < 2 ? `M ${x} 52 Q ${x + 10} 46 ${i === 0 ? -30 : 2} 44` : `M ${x} 52 Q ${x - 12} 44 ${i === 2 ? -12 : 14} 26`} fill="none" stroke={withAlpha(copper, 0.8)} strokeWidth={1.4} />
        </g>
      ))}
      {/* maker plate */}
      <rect x={22} y={59} width={28} height={8} rx={2} fill={shade(brass, 0.02)} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      <path d="M 28 63 L 44 63" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={0.9} />
      <Screw x={-12} y={75} r={2} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Adding machine                                                      */
/* ------------------------------------------------------------------ */

const AddingMachine: ObjectArt = ({ palette: p }) => {
  const shell = mix(p.inkSecondary, p.inkPrimary, 0.4);
  const keyTone = p.paperBase;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={82} ry={8} opacity={0.18} />
      {/* feet + base */}
      <rect x={-50} y={80} width={20} height={7} rx={2.5} fill={shade(shell, -0.2)} />
      <rect x={30} y={80} width={20} height={7} rx={2.5} fill={shade(shell, -0.2)} />
      <Piece d={rectPath(0, 74, 144, 10, 3)} fill={shade(shell, 0.1)} depth={3} />
      {/* body */}
      <Piece d="M -68 70 L -68 18 Q -68 4 -53 4 L 45 4 Q 60 4 60 19 L 60 70 Z" fill={shell} depth={5} />
      <path d="M -62 66 L -62 19 Q -62 10 -51 10 L 43 10 Q 54 10 54 20 L 54 66" fill="none" stroke={withAlpha(brass, 0.5)} strokeWidth={1.2} />
      {/* key panel */}
      <path d="M -53 64 L -57 24 Q -57 18 -50 18 L 44 18 Q 51 18 51 24 L 55 64 Z" fill={shade(shell, -0.26)} stroke={withAlpha(shade(shell, -0.6), 0.7)} strokeWidth={1} />
      {Array.from({ length: 6 }, (_, c) => (
        <line key={c} x1={-46 + c * 15} y1={21} x2={-44 + c * 15} y2={62} stroke={withAlpha(brass, 0.16)} strokeWidth={0.8} />
      ))}
      {Array.from({ length: 6 }, (_, r) => (
        <g key={r}>
          {Array.from({ length: 7 }, (_, c) => {
            const x = -44 + c * 14.6;
            const y = 56 - r * 5.8;
            const accent = (r + c) % 6 === 0;
            return (
              <g key={c}>
                <rect x={x - 1} y={y + 1.8} width={2} height={3.2} fill={shade(shell, -0.4)} />
                <ellipse cx={x} cy={y} rx={2.9} ry={2.4} fill={shade(shell, -0.5)} />
                <ellipse cx={x} cy={y - 0.6} rx={2.5} ry={1.9} fill={accent ? brass : keyTone} stroke={withAlpha(shade(keyTone, -0.5), 0.5)} strokeWidth={0.4} />
                <ellipse cx={x - 0.8} cy={y - 1.2} rx={0.9} ry={0.5} fill={withAlpha(p.paperBase, 0.8)} />
              </g>
            );
          })}
        </g>
      ))}
      {/* result window strip */}
      <rect x={0} y={63} width={74} height={8} rx={2} fill={shade(shell, -0.34)} stroke={withAlpha(brass, 0.4)} strokeWidth={0.7} />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <rect x={-32 + i * 12} y={60.6} width={8.4} height={5} rx={1} fill={p.paperBase} opacity={0.92} />
          <line x1={-31 + i * 12} y1={62.4} x2={-24.6 + i * 12} y2={62.4} stroke={withAlpha(p.inkSecondary, 0.55)} strokeWidth={0.7} />
        </g>
      ))}
      {/* paper roll */}
      <rect x={-37} y={-26} width={74} height={22} rx={7} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.5)} strokeWidth={0.9} />
      <ellipse cx={-37} cy={-15} rx={5} ry={11} fill={shade(p.paperWarm, 0.12)} stroke={shade(p.paperWarm, -0.5)} strokeWidth={0.7} />
      <ellipse cx={37} cy={-15} rx={5} ry={11} fill={shade(p.paperWarm, -0.12)} stroke={shade(p.paperWarm, -0.5)} strokeWidth={0.7} />
      <rect x={-36} y={-24} width={70} height={3} rx={1.5} fill={withAlpha(shade(p.paperWarm, 0.4), 0.6)} />
      {/* paper tape */}
      <Piece d="M -20 -24 L -22 -58 Q 0 -64 22 -58 L 20 -24 Z" fill={p.paperBase} depth={2} />
      {[-33, -42, -51].map((y) => (
        <line key={y} x1={-16} y1={y} x2={15} y2={y - 1} stroke={withAlpha(p.inkSecondary, 0.28)} strokeWidth={0.8} />
      ))}
      <path d="M -21 -57 Q 0 -63 21 -57" fill="none" stroke={withAlpha(shade(p.paperBase, -0.4), 0.5)} strokeWidth={1} />
      <circle cx={22} cy={-58} r={2.6} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      {/* roller shafts */}
      {[-37, 37].map((x) => (
        <g key={x}>
          <rect x={x - 2} y={-18} width={4} height={30} rx={1.5} fill={shade(shell, 0.2)} />
          <circle cx={x} cy={12} r={2.2} fill={brass} />
        </g>
      ))}
      {/* crank */}
      <rect x={60} y={32} width={9} height={5} rx={2} fill={shade(shell, 0.24)} stroke={shade(shell, -0.45)} strokeWidth={0.6} />
      <circle cx={72} cy={35} r={10} fill={shade(shell, 0.16)} stroke={shade(shell, -0.5)} strokeWidth={0.9} />
      <circle cx={72} cy={35} r={4} fill={brass} />
      <path d="M 72 35 L 72 14" stroke={shade(shell, 0.28)} strokeWidth={4.6} strokeLinecap="round" />
      <rect x={66} y={4} width={12} height={18} rx={5} fill={p.paperDark} stroke={shade(p.paperDark, -0.45)} strokeWidth={0.7} />
      <circle cx={72} cy={35} r={1.4} fill={shade(shell, -0.3)} />
      {/* top trim + badge */}
      <rect x={-20} y={7} width={40} height={3} rx={1.5} fill={withAlpha(brass, 0.45)} />
      <path d="M 0 3.4 L 4 6 L 0 8.6 L -4 6 Z" fill={brass} opacity={0.85} />
      <Screw x={-60} y={68} r={2} tone={brass} />
      <Screw x={52} y={68} r={2} tone={brass} />
      <Screw x={-60} y={14} r={1.8} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Steam turbine                                                       */
/* ------------------------------------------------------------------ */

const SteamTurbine: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  const iron = p.paperDark;
  const brass = p.goldHighlight;
  const cx = -16;
  const cy = 10;
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={92} ry={9} opacity={0.17} />
      {/* base */}
      <Piece d={rectPath(0, 74, 178, 14, 3)} fill={iron} depth={4} />
      <Grain tone={iron} x={0} y={74} w={164} h={9} rows={2} />
      <rect x={-66} y={82} width={30} height={5} rx={2} fill={shade(iron, -0.3)} />
      <rect x={52} y={82} width={30} height={5} rx={2} fill={shade(iron, -0.3)} />
      {/* shaft and bearings */}
      <rect x={cx} y={6.5} width={112} height={7} rx={2} fill={shade(iron, 0.24)} stroke={shade(iron, -0.5)} strokeWidth={0.7} />
      {[44, 74].map((x) => (
        <g key={x}>
          <Piece d={polyPath([[x - 9, 68], [x - 5, 14], [x + 5, 14], [x + 9, 68]])} fill={shade(iron, 0.1)} depth={3} />
          <rect x={x - 11} y={8} width={22} height={9} rx={3} fill={shade(iron, 0.2)} stroke={shade(iron, -0.5)} strokeWidth={0.8} />
          <Screw x={x - 8} y={11} r={1.8} tone={brass} />
          <Screw x={x + 8} y={11} r={1.8} tone={brass} />
        </g>
      ))}
      {/* coupling */}
      <rect x={84} y={3} width={7} height={14} rx={2} fill={shade(steel, -0.1)} stroke={shade(steel, -0.5)} strokeWidth={0.7} />
      <rect x={92} y={4} width={5} height={12} rx={2} fill={shade(steel, 0.06)} stroke={shade(steel, -0.5)} strokeWidth={0.6} />
      <circle cx={87.5} cy={10} r={2} fill={brass} />
      {/* casing outer shell */}
      <circle cx={cx} cy={cy} r={48} fill={shade(steel, 0.04)} stroke={shade(steel, -0.5)} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={43} fill={shade(iron, 0.04)} stroke={withAlpha(shade(steel, 0.35), 0.5)} strokeWidth={1} />
      {/* rotor disc + blades */}
      <circle cx={cx} cy={cy} r={33} fill={shade(brass, -0.25)} stroke={shade(brass, -0.5)} strokeWidth={0.9} />
      {Array.from({ length: 20 }, (_, i) => {
        const a = (i / 20) * Math.PI * 2;
        const pts: Array<[number, number]> = [
          [cx + Math.cos(a) * 12, cy + Math.sin(a) * 12],
          [cx + Math.cos(a + 0.04) * 30, cy + Math.sin(a + 0.04) * 30],
          [cx + Math.cos(a + 0.19) * 32, cy + Math.sin(a + 0.19) * 32],
          [cx + Math.cos(a + 0.2) * 13, cy + Math.sin(a + 0.2) * 13],
        ];
        return (
          <Piece
            key={i}
            d={polyPath(pts)}
            fill={i % 2 === 0 ? shade(brass, 0.12) : p.accentPrimary}
            depth={1.5}
            edge={withAlpha(shade(brass, -0.5), 0.5)}
            rim={false}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={11} fill={shade(iron, 0.18)} stroke={shade(iron, -0.5)} strokeWidth={0.8} />
      <circle cx={cx} cy={cy} r={4.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      {/* casing rim */}
      <circle cx={cx} cy={cy} r={45} fill="none" stroke={shade(steel, -0.08)} strokeWidth={7} />
      <circle cx={cx} cy={cy} r={48} fill="none" stroke={withAlpha(shade(steel, 0.4), 0.55)} strokeWidth={1.2} />
      <circle cx={cx} cy={cy} r={42} fill="none" stroke={withAlpha(shade(steel, -0.5), 0.45)} strokeWidth={1} />
      {/* rim bolts */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        return (
          <circle key={i} cx={cx + Math.cos(a) * 45} cy={cy + Math.sin(a) * 45} r={2.2} fill={shade(steel, -0.34)} stroke={withAlpha(shade(steel, 0.25), 0.55)} strokeWidth={0.5} />
        );
      })}
      {/* split flange */}
      <path d={`M ${cx - 49} ${cy} L ${cx + 49} ${cy}`} stroke={withAlpha(shade(steel, 0.35), 0.65)} strokeWidth={2.4} />
      <rect x={cx - 53} y={cy - 7} width={9} height={14} rx={2} fill={shade(steel, 0.06)} stroke={shade(steel, -0.5)} strokeWidth={0.7} />
      <rect x={cx + 44} y={cy - 6} width={8} height={12} rx={2} fill={shade(steel, -0.04)} stroke={shade(steel, -0.5)} strokeWidth={0.7} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={cx - 48.5} cy={cy - 4 + i * 4} r={1.2} fill={brass} />
      ))}
      {/* inlet pipe + valve */}
      <Pipe p={p} points={[[cx, cy - 46], [cx, -54], [-50, -54]]} width={8} fill={shade(steel, 0.06)} />
      <SpokedWheel p={p} x={-54} y={-54} r={9} spokes={4} rim={brass} tire={shade(brass, -0.15)} />
      <rect x={-62} y={-57} width={8} height={6} rx={2} fill={shade(steel, -0.1)} />
      {/* exhaust */}
      <Pipe p={p} points={[[cx + 34, cy + 36], [cx + 44, cy + 36], [cx + 44, 66]]} width={6} fill={shade(steel, -0.05)} />
      {/* gauge */}
      <Gauge p={p} x={cx - 25} y={cy + 26} r={7} value={0.7} />
      {/* maker plate */}
      <rect x={cx - 16} y={cy - 9} width={32} height={7} rx={2} fill={shade(brass, -0.05)} stroke={shade(brass, -0.5)} strokeWidth={0.5} opacity={0.95} />
      <circle cx={cx} cy={cy - 5.5} r={1.6} fill={shade(brass, -0.3)} />
      <Screw x={-58} y={74} r={2.2} tone={brass} />
      <Screw x={58} y={74} r={2.2} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Crushing mill                                                       */
/* ------------------------------------------------------------------ */

const CrushingMill: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const iron = p.inkPrimary;
  const steel = p.accentSecondary;
  const brass = p.goldHighlight;
  const roller = (x: number, y: number, teeth: number, shadeDir: number) => (
    <g>
      {Array.from({ length: teeth }, (_, i) => {
        const a = (i / teeth) * Math.PI * 2;
        const pts: Array<[number, number]> = [
          [x + Math.cos(a - 0.07) * 19, y + Math.sin(a - 0.07) * 19],
          [x + Math.cos(a - 0.04) * 23, y + Math.sin(a - 0.04) * 23],
          [x + Math.cos(a + 0.04) * 23, y + Math.sin(a + 0.04) * 23],
          [x + Math.cos(a + 0.07) * 19, y + Math.sin(a + 0.07) * 19],
        ];
        return <path key={i} d={polyPath(pts)} fill={shade(steel, 0.02)} stroke={shade(steel, -0.5)} strokeWidth={0.6} />;
      })}
      <circle cx={x} cy={y} r={19} fill={shade(steel, -0.06)} stroke={shade(steel, -0.5)} strokeWidth={1} />
      <circle cx={x} cy={y} r={14} fill={shade(steel, shadeDir)} stroke={withAlpha(shade(steel, -0.4), 0.5)} strokeWidth={0.8} />
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        return <line key={i} x1={x + Math.cos(a) * 5} y1={y + Math.sin(a) * 5} x2={x + Math.cos(a) * 12} y2={y + Math.sin(a) * 12} stroke={withAlpha(shade(steel, -0.4), 0.6)} strokeWidth={2} />;
      })}
      <circle cx={x} cy={y} r={5} fill={shade(iron, 0.2)} stroke={shade(iron, -0.5)} strokeWidth={0.7} />
      <circle cx={x} cy={y} r={1.8} fill={brass} />
    </g>
  );
  return (
    <g>
      <Ground p={p} x={0} y={90} rx={88} ry={9} opacity={0.17} />
      {/* base */}
      <Piece d={rectPath(0, 80, 166, 13, 3)} fill={shade(iron, 0.08)} depth={4} />
      <Grain tone={iron} x={0} y={80} w={152} h={8} rows={2} />
      {/* frame uprights */}
      {[-60, 60].map((x) => (
        <g key={x}>
          <Piece d={polyPath([[x - 8, 76], [x - 6, -8], [x + 6, -8], [x + 8, 76]])} fill={shade(wood, 0.02)} depth={4} />
          <Grain tone={wood} x={x} y={34} w={11} h={80} rows={5} opacity={0.32} />
          <rect x={x - 10} y={-10} width={20} height={7} rx={2} fill={shade(wood, 0.16)} />
          {[-2, 30, 58].map((y) => (
            <Screw key={y} x={x} y={y} r={2.2} tone={brass} />
          ))}
          <path d={`M ${x} 58 L ${x * 0.42} 76`} stroke={withAlpha(shade(wood, 0.22), 0.55)} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      {/* crossbeam behind rollers */}
      <Piece d={rectPath(0, -4, 126, 11, 2)} fill={shade(wood, 0.1)} depth={3} />
      {/* hopper */}
      <Piece d={polyPath([[-48, -58], [48, -58], [25, -16], [-25, -16]])} fill={p.paperWarm} depth={4} />
      <Grain tone={p.paperWarm} x={0} y={-38} w={68} h={34} rows={4} />
      {[-30, -15, 0, 15, 30].map((x) => (
        <line key={x} x1={x} y1={-55} x2={x * 0.54} y2={-18} stroke={withAlpha(shade(p.paperWarm, -0.42), 0.45)} strokeWidth={0.9} />
      ))}
      <ellipse cx={0} cy={-58} rx={48} ry={8} fill={shade(p.paperWarm, 0.1)} stroke={shade(p.paperWarm, -0.5)} strokeWidth={1} />
      <ellipse cx={0} cy={-58} rx={39} ry={5.6} fill={shade(p.paperWarm, -0.42)} />
      <rect x={-50} y={-61} width={100} height={4} rx={2} fill={shade(iron, 0.18)} />
      <rect x={-26} y={-17} width={52} height={4} rx={1.5} fill={shade(iron, 0.15)} />
      {/* ore chunks in hopper */}
      {[[-20, -57, 9], [-4, -59, 7], [14, -56, 8], [26, -58, 5]].map(([x, y, r], i) => (
        <path key={i} d={polyPath([[x - r, y + 2], [x - r * 0.4, y - r * 0.6], [x + r * 0.5, y - r * 0.3], [x + r, y + 2]])} fill={shade(p.paperWarm, -0.22)} stroke={shade(p.paperWarm, -0.5)} strokeWidth={0.6} />
      ))}
      {/* twin rollers */}
      {roller(-19, 12, 18, 0.12)}
      {roller(19, 12, 18, 0.02)}
      <rect x={-3} y={-9} width={6} height={10} rx={1.5} fill={shade(iron, 0.2)} />
      {/* drive gear + flywheel */}
      <Gear p={p} x={45} y={12} r={11} teeth={9} fill={shade(brass, -0.05)} hub />
      <circle cx={45} cy={12} r={3} fill={shade(iron, 0.2)} />
      <SpokedWheel p={p} x={77} y={16} r={20} spokes={8} rim={iron} tire={shade(iron, -0.2)} />
      <circle cx={77} cy={16} r={5} fill={shade(iron, 0.2)} />
      <path d="M 77 16 L 88 7" stroke={shade(iron, 0.12)} strokeWidth={4.4} strokeLinecap="round" />
      <rect x={82} y={-3} width={10} height={15} rx={4.5} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.5)} strokeWidth={0.7} transform="rotate(35 87 5)" />
      {/* discharge chute */}
      <Piece d={polyPath([[-24, 34], [30, 34], [16, 56], [-10, 56]])} fill={shade(iron, 0.12)} depth={3} />
      <path d="M -20 36 L 25 36" stroke={withAlpha(shade(iron, 0.4), 0.5)} strokeWidth={1.4} />
      <path d="M -8 54 L 14 54" stroke={withAlpha(shade(iron, -0.3), 0.5)} strokeWidth={1.2} />
      {/* crushed ore pile */}
      {[[-2, 64, 8], [10, 66, 6], [-12, 66, 6], [4, 70, 7], [18, 70, 5]].map(([x, y, r], i) => (
        <path key={i} d={polyPath([[x - r, y + 4], [x - r * 0.5, y - r * 0.5], [x + r * 0.6, y - r * 0.4], [x + r, y + 4]])} fill={i % 2 === 0 ? shade(p.paperWarm, -0.12) : shade(p.paperWarm, -0.3)} stroke={shade(p.paperWarm, -0.5)} strokeWidth={0.6} />
      ))}
      <Screw x={-52} y={78} r={2.2} tone={brass} />
      <Screw x={52} y={78} r={2.2} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Capstan winch                                                       */
/* ------------------------------------------------------------------ */

const CapstanWinch: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  const iron = p.paperDark;
  const steel = p.paperDark;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} x={0} y={92} rx={76} ry={8} opacity={0.17} />
      {/* deck platform */}
      <Piece d={rectPath(0, 76, 132, 15, 3)} fill={shade(wood, -0.1)} depth={4} />
      <PlankLines p={p} x={0} y={76} w={124} h={13} step={5} fill={wood} />
      <ellipse cx={0} cy={70} rx={62} ry={9} fill={shade(wood, 0.04)} stroke={shade(wood, -0.45)} strokeWidth={0.9} />
      {/* ratchet ring */}
      <circle cx={0} cy={62} r={36} fill={shade(steel, 0.14)} stroke={shade(steel, -0.5)} strokeWidth={1} />
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return (
          <path
            key={i}
            d={polyPath([
              [Math.cos(a) * 36, 62 + Math.sin(a) * 36],
              [Math.cos(a + 0.07) * 40, 62 + Math.sin(a + 0.07) * 40],
              [Math.cos(a + 0.14) * 36, 62 + Math.sin(a + 0.14) * 36],
            ])}
            fill={shade(steel, -0.1)}
            stroke={shade(steel, -0.5)}
            strokeWidth={0.5}
          />
        );
      })}
      <circle cx={0} cy={62} r={31} fill="none" stroke={withAlpha(shade(steel, 0.4), 0.55)} strokeWidth={1.2} />
      {/* drum */}
      <Piece d="M -27 58 L -27 10 Q -27 -2 0 -2 Q 27 -2 27 10 L 27 58 Z" fill={wood} depth={5} />
      {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
        <path key={k} d={`M ${k * 26} 58 Q ${k * 29} 28 ${k * 27} 2`} fill="none" stroke={withAlpha(shade(wood, k === 0 ? -0.35 : k < 0 ? 0.3 : -0.3), 0.5)} strokeWidth={k === 0 ? 1.4 : 1} />
      ))}
      <ellipse cx={0} cy={58} rx={27} ry={7} fill={shade(wood, -0.12)} stroke={shade(wood, -0.5)} strokeWidth={0.9} />
      <ellipse cx={0} cy={-2} rx={27} ry={8} fill={shade(wood, 0.16)} stroke={shade(wood, -0.5)} strokeWidth={0.9} />
      <ellipse cx={0} cy={-2} rx={18} ry={5} fill={shade(steel, 0.1)} stroke={shade(steel, -0.5)} strokeWidth={0.7} />
      {/* iron bands */}
      {[8, 28, 48].map((y) => (
        <g key={y}>
          <path d={`M -27 ${y} Q 0 ${y + 8} 27 ${y}`} fill="none" stroke={shade(steel, 0.16)} strokeWidth={4.4} />
          <path d={`M -27 ${y} Q 0 ${y + 8} 27 ${y}`} fill="none" stroke={withAlpha(shade(steel, 0.4), 0.5)} strokeWidth={1} />
          {[-18, 0, 18].map((x) => (
            <circle key={x} cx={x} cy={y + 4 - (x / 18) ** 2 * 3} r={1.4} fill={shade(steel, -0.35)} />
          ))}
        </g>
      ))}
      {/* rope wound on the drum */}
      {[16, 23, 30, 37].map((y, i) => (
        <path key={y} d={`M ${-25 + i * 0.4} ${y} Q 0 ${y + 9} ${25 - i * 0.4} ${y}`} fill="none" stroke={p.accentSecondary} strokeWidth={4.2} strokeLinecap="round" />
      ))}
      {[16, 23, 30, 37].map((y) => (
        <path key={`h${y}`} d={`M -23 ${y - 1.4} Q 0 ${y + 7} 23 ${y - 1.4}`} fill="none" stroke={withAlpha(p.paperBase, 0.25)} strokeWidth={0.9} />
      ))}
      {/* rope leaving the drum */}
      <path d="M 25 40 Q 46 44 52 58 Q 56 68 64 70" fill="none" stroke={shade(p.accentSecondary, -0.15)} strokeWidth={4.6} strokeLinecap="round" />
      <path d="M 25 40 Q 46 44 52 58 Q 56 68 64 70" fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.2} strokeLinecap="round" />
      <path d="M 64 70 Q 70 72 69 78 Q 68 82 63 80" fill="none" stroke={shade(steel, 0.2)} strokeWidth={3.6} strokeLinecap="round" />
      {/* capstan bars */}
      {[196, 244, 292, 340, 28, 76, 124].map((deg, i) => (
        <g key={deg} transform={`rotate(${deg} 0 0)`}>
          <rect x={9} y={-3.4} width={48} height={6.8} rx={2} fill={i % 2 === 0 ? shade(wood, 0.1) : shade(wood, -0.08)} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
          <rect x={52} y={-5} width={9} height={10} rx={3} fill={shade(wood, -0.18)} stroke={shade(wood, -0.5)} strokeWidth={0.6} />
          <line x1={12} y1={-1.6} x2={48} y2={-1.6} stroke={withAlpha(shade(wood, 0.35), 0.45)} strokeWidth={0.9} />
        </g>
      ))}
      {/* centre spindle */}
      <circle cx={0} cy={-2} r={7} fill={shade(steel, 0.18)} stroke={shade(steel, -0.5)} strokeWidth={0.8} />
      <rect x={-3} y={-10} width={6} height={9} rx={1.5} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      <circle cx={0} cy={-12} r={3.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      {/* pawl */}
      <path d="M 34 60 L 48 48" stroke={shade(steel, 0.2)} strokeWidth={5} strokeLinecap="round" />
      <circle cx={35} cy={60} r={4.4} fill={shade(steel, 0.16)} stroke={shade(steel, -0.5)} strokeWidth={0.7} />
      <circle cx={48} cy={48} r={3} fill={brass} />
      <path d="M 48 48 L 42 42 L 48 39 Z" fill={shade(steel, -0.08)} stroke={shade(steel, -0.5)} strokeWidth={0.6} />
      {/* deck cleat + bolts */}
      <rect x={-54} y={64} width={14} height={5} rx={2} fill={shade(steel, 0.16)} />
      <Screw x={-58} y={78} r={2} tone={brass} />
      <Screw x={58} y={78} r={2} tone={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */


export const MACHINES_ART: Record<string, ObjectArt> = {
  'telegraph-key': TelegraphKey,
  typewriter: Typewriter,
  'printing-press': PrintingPress,
  'steam-engine': SteamEngine,
  'gear-train': GearTrain,
  'pendulum-clock': PendulumClock,
  loom: Loom,
  'water-pump': WaterPump,
  windpump: Windpump,
  'sewing-machine': SewingMachine,
  'hand-crank-grinder': HandCrankGrinder,
  'pulley-block': PulleyBlock,
  'wheel-and-axle': WheelAndAxle,
  dynamo: Dynamo,
  'telegraph-relay': TelegraphRelay,
  'adding-machine': AddingMachine,
  'steam-turbine': SteamTurbine,
  'crushing-mill': CrushingMill,
  // The catalog currently registers this object under the historical id.
  'capstan-win': CapstanWinch,
};
