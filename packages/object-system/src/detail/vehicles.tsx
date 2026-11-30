import React from 'react';
import type { ColorPalette } from '@papercraft/project-schema';
import {
  Barrel,
  Boiler,
  Crate,
  Funnel,
  Gear,
  Ground,
  Lantern,
  Piece,
  PlankLines,
  Rope,
  Smoke,
  SpokedWheel,
  Wave,
  Window,
  Door,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
  type ArtProps,
  type ObjectArt,
} from './kit';

/* ------------------------------------------------------------------ */
/* Vehicles — 18 hand-composed paper-craft machines                    */
/* ------------------------------------------------------------------ */

/** Row of rivets along a horizontal seam. */
const Rivets: React.FC<{ x: number; y: number; w: number; n: number; color: string; r?: number }> = ({
  x,
  y,
  w,
  n,
  color,
  r = 1.1,
}) => (
  <g opacity={0.55}>
    {Array.from({ length: n }, (_, i) => (
      <circle key={i} cx={x + (w * i) / Math.max(1, n - 1)} cy={y} r={r} fill={color} />
    ))}
  </g>
);

/**
 * Horse in side profile, facing left, hooves at local y = +34.
 * Drawn around its barrel so callers position the belly line.
 */
const Horse: React.FC<{
  p: ColorPalette;
  x: number;
  y: number;
  s?: number;
  tone?: string;
  gallop?: boolean;
  opacity?: number;
  harness?: string;
}> = ({ p, x, y, s = 1, tone, gallop = false, opacity = 1, harness }) => {
  const coat = tone ?? p.paperDark;
  const mane = shade(coat, -0.3);
  const strap = harness ?? p.accentPrimary;
  const hoof = p.inkPrimary;
  const farFront = gallop ? 'M -12 6 L -24 15 L -31 24' : 'M -12 6 L -18 20 L -22 33';
  const farRear = gallop ? 'M 12 6 L 25 15 L 32 22' : 'M 12 6 L 19 20 L 23 33';
  const nearFront = gallop ? 'M -10 7 L -2 20 L 7 30' : 'M -10 7 L -6 21 L -3 34';
  const nearRear = gallop ? 'M 14 7 L 20 18 L 27 28' : 'M 14 7 L 10 22 L 13 34';
  const legs: Array<[string, number]> = [
    [farFront, 4.2],
    [farRear, 4.2],
    [nearFront, 5.4],
    [nearRear, 5.4],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      {/* tail */}
      <path d="M 19 -7 Q 31 -4 34 9 Q 27 1 21 3 Z" fill={mane} />
      {/* far legs */}
      {legs.slice(0, 2).map(([d], i) => (
        <g key={`f${i}`}>
          <path d={d} fill="none" stroke={shade(coat, -0.16)} strokeWidth={legs[i][1]} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={(i === 0 ? -33 : 29)} y={(gallop ? (i === 0 ? 21 : 19) : 31)} width={6} height={4} rx={1.4} fill={hoof} />
        </g>
      ))}
      {/* barrel */}
      <ellipse cx={0} cy={0} rx={21} ry={12.5} fill={coat} stroke={withAlpha(shade(coat, -0.5), 0.45)} strokeWidth={0.8} />
      <ellipse cx={-6} cy={-4} rx={13} ry={6} fill={shade(coat, 0.12)} opacity={0.55} />
      <circle cx={-14} cy={1} r={9.6} fill={shade(coat, 0.04)} />
      <circle cx={14} cy={-1} r={10.4} fill={coat} />
      {/* neck and head */}
      <path d="M -11 -6 L -22 -23 L -31 -18 L -19 4 Z" fill={coat} stroke={withAlpha(shade(coat, -0.5), 0.4)} strokeWidth={0.7} />
      <ellipse cx={-30} cy={-24} rx={10} ry={5.6} fill={coat} transform="rotate(-22 -30 -24)" />
      <circle cx={-38} cy={-28} r={4.1} fill={shade(coat, -0.05)} />
      <polygon points="-27,-30 -25,-37 -22,-30" fill={coat} stroke={withAlpha(shade(coat, -0.5), 0.4)} strokeWidth={0.6} />
      <polygon points="-33,-30 -31,-36 -28,-29" fill={shade(coat, -0.06)} stroke={withAlpha(shade(coat, -0.5), 0.4)} strokeWidth={0.6} />
      <circle cx={-33} cy={-25} r={1.2} fill={p.inkPrimary} />
      <path d="M -15 -9 Q -21 -20 -28 -26" fill="none" stroke={mane} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M -16 -12 L -20 -18 M -19 -15 L -23 -21 M -22 -18 L -26 -23" stroke={shade(mane, 0.1)} strokeWidth={1.4} strokeLinecap="round" />
      {/* harness */}
      <path d="M -9 -2 L -20 -16" stroke={strap} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M -2 -11 L -1 10" stroke={strap} strokeWidth={2.6} />
      <path d="M -2 -10 L 16 -8" stroke={strap} strokeWidth={2.4} />
      {/* near legs */}
      {legs.slice(2).map(([d], i) => (
        <g key={`n${i}`}>
          <path d={d} fill="none" stroke={coat} strokeWidth={legs[i + 2][1]} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke={withAlpha(shade(coat, 0.2), 0.5)} strokeWidth={1.3} strokeLinecap="round" />
          <rect x={(i === 0 ? -7 : 9)} y={(gallop ? (i === 0 ? 27 : 25) : 32)} width={6.4} height={4} rx={1.4} fill={hoof} />
        </g>
      ))}
    </g>
  );
};

/** Heavy ox in side profile, facing left, hooves at local y = +34. */
const Ox: React.FC<{ p: ColorPalette; x: number; y: number; s?: number; tone?: string }> = ({
  p,
  x,
  y,
  s = 1,
  tone,
}) => {
  const coat = tone ?? p.paperWarm;
  const dark = shade(coat, -0.32);
  const horn = p.paperBase;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 22 -8 Q 30 -2 28 8 Q 24 2 20 2 Z" fill={dark} />
      <path d="M -12 8 L -16 21 L -19 33" fill="none" stroke={shade(coat, -0.12)} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 12 8 L 17 21 L 20 33" fill="none" stroke={shade(coat, -0.12)} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={25} ry={16} fill={coat} stroke={withAlpha(dark, 0.5)} strokeWidth={0.9} />
      <circle cx={8} cy={-11} r={10} fill={shade(coat, 0.05)} />
      <ellipse cx={-4} cy={-6} rx={15} ry={7} fill={shade(coat, 0.1)} opacity={0.6} />
      {/* head lowered */}
      <path d="M -18 -6 L -27 -2 L -26 8 L -14 6 Z" fill={coat} />
      <ellipse cx={-32} cy={2} rx={8} ry={6.6} fill={shade(coat, -0.06)} stroke={withAlpha(dark, 0.4)} strokeWidth={0.7} />
      <ellipse cx={-37} cy={4} rx={4.2} ry={3.4} fill={shade(coat, -0.18)} />
      <circle cx={-28} cy={0} r={1.2} fill={p.inkPrimary} />
      <path d="M -30 -4 Q -36 -14 -42 -10" fill="none" stroke={horn} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M -24 -6 Q -26 -16 -20 -18" fill="none" stroke={horn} strokeWidth={2.4} strokeLinecap="round" />
      <polygon points="-27,-7 -33,-12 -23,-10" fill={dark} />
      {/* legs */}
      <path d="M -11 9 L -8 22 L -6 34" fill="none" stroke={coat} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 13 9 L 11 23 L 13 34" fill="none" stroke={coat} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={-10} y={32} width={8} height={4} rx={1.5} fill={p.inkPrimary} />
      <rect x={9} y={32} width={8} height={4} rx={1.5} fill={p.inkPrimary} />
      {/* yoke */}
      <rect x={-34} y={-10} width={30} height={4.4} rx={1.6} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.7} />
      <path d="M -34 -10 L -38 -2" stroke={p.paperDark} strokeWidth={2.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const SteamLocomotive: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  const cab = p.accentPrimary;
  const dark = p.paperDark;
  return (
    <g>
      <Ground p={p} y={93} rx={88} ry={6} opacity={0.17} />
      {/* track */}
      <rect x={-96} y={86} width={192} height={3.2} rx={1.2} fill={p.inkSecondary} />
      <rect x={-96} y={85.6} width={192} height={1.2} fill={p.goldHighlight} opacity={0.55} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={-92 + i * 19} y={89} width={13} height={3} rx={1} fill={shade(dark, -0.25)} opacity={0.85} />
      ))}
      {/* pilot wheels */}
      <SpokedWheel p={p} x={48} y={75} r={9} spokes={6} tire={p.inkPrimary} rim={shade(dark, -0.1)} />
      <SpokedWheel p={p} x={64} y={75} r={9} spokes={6} tire={p.inkPrimary} rim={shade(dark, -0.1)} />
      {/* driving wheels */}
      <SpokedWheel p={p} x={-40} y={65} r={19} spokes={8} tire={p.inkPrimary} rim={dark} />
      <SpokedWheel p={p} x={0} y={65} r={19} spokes={8} tire={p.inkPrimary} rim={dark} />
      {/* running board */}
      <rect x={-48} y={16} width={112} height={5.4} rx={1.4} fill={shade(cab, -0.35)} stroke={shade(cab, -0.6)} strokeWidth={0.7} />
      <rect x={-48} y={16} width={112} height={1.6} fill={shade(cab, 0.2)} opacity={0.6} />
      {/* boiler */}
      <Boiler p={p} x={18} y={-2} w={78} h={34} fill={steel} rivets />
      <rect x={-21} y={-19} width={78} height={3} fill={withAlpha(p.paperBase, 0.4)} opacity={0.55} />
      {[-6, 12, 30].map((bx) => (
        <rect key={bx} x={bx} y={-18} width={3.4} height={32} rx={1} fill={shade(steel, -0.25)} opacity={0.8} />
      ))}
      <Rivets x={-17} y={-16} w={70} n={11} color={shade(steel, -0.5)} />
      <Rivets x={-17} y={13} w={70} n={11} color={shade(steel, -0.5)} />
      {/* smokebox door */}
      <circle cx={57} cy={-2} r={17} fill={shade(steel, -0.12)} stroke={shade(steel, -0.55)} strokeWidth={1.2} />
      <circle cx={57} cy={-2} r={12.5} fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1} />
      <circle cx={57} cy={-2} r={2.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      <path d="M 57 -14 L 57 -8" stroke={p.inkPrimary} strokeWidth={2} />
      {/* headlamp */}
      <rect x={48} y={-33} width={13} height={11} rx={2} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.7} />
      <circle cx={60} cy={-27.5} r={3.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.7} />
      <path d="M 63 -30 L 72 -34 L 72 -22 L 63 -26 Z" fill={p.goldHighlight} opacity={0.2} />
      {/* funnel */}
      <Funnel p={p} x={40} y={-38} w={20} h={36} fill={p.inkSecondary} bands={3} />
      <ellipse cx={40} cy={-55} rx={6.6} ry={2.4} fill={p.inkPrimary} opacity={0.7} />
      {/* steam dome */}
      <Piece d={rectPath(10, -28, 21, 20, 6)} fill={p.goldHighlight} depth={3} />
      <rect x={6} y={-32} width={29} height={5} rx={2} fill={shade(p.goldHighlight, -0.18)} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      <rect x={13} y={-24} width={15} height={1.6} fill={withAlpha(p.paperBase, 0.6)} />
      {/* sand dome */}
      <Piece d={rectPath(30, -25, 12, 12, 4)} fill={shade(steel, -0.1)} depth={2} />
      {/* cylinder */}
      <rect x={45} y={24} width={24} height={12} rx={3} fill={shade(steel, -0.18)} stroke={shade(steel, -0.55)} strokeWidth={0.8} />
      <rect x={45} y={24} width={24} height={2.4} fill={withAlpha(p.paperBase, 0.35)} />
      {/* connecting rods */}
      <line x1={0} y1={65} x2={0} y2={70} stroke={p.goldHighlight} strokeWidth={3} />
      <line x1={-40} y1={65} x2={0} y2={65} stroke={p.goldHighlight} strokeWidth={2.4} opacity={0.9} />
      <line x1={-4} y1={69} x2={56} y2={29} stroke={p.paperBase} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={-4} y1={64} x2={50} y2={24} stroke={p.inkSecondary} strokeWidth={2} strokeLinecap="round" />
      <circle cx={-4} cy={69} r={2.4} fill={p.inkSecondary} />
      {/* cab */}
      <Piece d={rectPath(-54, -9, 60, 50, 3)} fill={cab} depth={5} />
      <PlankLines p={p} x={-54} y={-9} w={60} h={50} step={12} fill={cab} />
      <rect x={-58} y={-37} width={68} height={6.4} rx={2} fill={shade(p.paperDark, -0.05)} stroke={shade(p.paperDark, -0.5)} strokeWidth={0.7} />
      <rect x={-58} y={-31.4} width={68} height={1.6} fill={withAlpha(p.paperBase, 0.35)} />
      <Window p={p} x={-54} y={-16} w={22} h={18} glow frame={p.paperBase} mullions={2} />
      <rect x={-78} y={-20} width={12} height={14} rx={1.5} fill={p.goldHighlight} opacity={0.85} stroke={p.paperDark} strokeWidth={1.2} />
      <rect x={-80} y={-6} width={14} height={2.4} fill={shade(cab, -0.4)} />
      <path d="M -78 -36 L -78 -8 M -30 -34 L -30 12" stroke={withAlpha(shade(cab, -0.45), 0.5)} strokeWidth={1} />
      <Rivets x={-76} y={-33} w={42} n={7} color={shade(cab, -0.5)} r={1} />
      {/* cab steps */}
      <rect x={-62} y={16} width={14} height={3} rx={1} fill={dark} />
      <rect x={-60} y={22} width={12} height={3} rx={1} fill={dark} opacity={0.85} />
      {/* cowcatcher */}
      <path d={polyPath([[62, 18], [86, 30], [62, 30]])} fill={p.paperDark} stroke={shade(p.paperDark, -0.5)} strokeWidth={0.9} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={63} y1={20 + i * 2.6} x2={84 - i * 1.6} y2={30} stroke={p.paperWarm} strokeWidth={1} opacity={0.6} />
      ))}
      <rect x={60} y={14} width={7} height={6} rx={1.5} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      {/* smoke */}
      <Smoke p={p} x={34} y={-66} scale={1.05} opacity={0.45} />
      <Smoke p={p} x={18} y={-82} scale={0.75} opacity={0.3} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const balloonHalf = (t: number) => {
  if (t < 0.38) return 47 * Math.pow(Math.sin((t / 0.38) * (Math.PI / 2)), 0.9);
  if (t < 0.9) return 47 - 35 * Math.pow((t - 0.38) / 0.52, 1.5);
  return 12 - 2 * ((t - 0.9) / 0.1);
};
const balloonY = (t: number) => -86 + t * 104;
const gorePath = (f0: number, f1: number) => {
  const n = 14;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push(`${(balloonHalf(t) * f0).toFixed(2)} ${balloonY(t).toFixed(2)}`);
  }
  for (let i = n; i >= 0; i--) {
    const t = i / n;
    pts.push(`${(balloonHalf(t) * f1).toFixed(2)} ${balloonY(t).toFixed(2)}`);
  }
  return `M ${pts.join(' L ')} Z`;
};

const HotAirBalloon: ObjectArt = ({ palette: p }) => {
  const edge = shade(p.accentPrimary, -0.45);
  const fractions = [-1, -0.72, -0.44, -0.16, 0.16, 0.44, 0.72, 1];
  const goreTones = [
    p.accentPrimary,
    shade(p.accentPrimary, 0.12),
    p.goldHighlight,
    p.paperBase,
    p.goldHighlight,
    shade(p.accentPrimary, 0.1),
    p.accentPrimary,
  ];
  return (
    <g>
      <Ground p={p} y={93} rx={34} ry={6} opacity={0.14} />
      {/* envelope body with cut depth */}
      <Piece d={gorePath(-1, 1)} fill={p.accentPrimary} depth={5} rim={false} />
      {goreTones.map((tone, i) => (
        <path
          key={i}
          d={gorePath(fractions[i], fractions[i + 1])}
          fill={tone}
          stroke={withAlpha(edge, 0.35)}
          strokeWidth={0.7}
        />
      ))}
      {/* horizontal load tapes */}
      {[0.52, 0.7, 0.86].map((t) => {
        const hw = balloonHalf(t);
        return (
          <path
            key={t}
            d={`M ${-hw} ${balloonY(t)} Q 0 ${balloonY(t) + 3.4} ${hw} ${balloonY(t)}`}
            fill="none"
            stroke={withAlpha(p.paperBase, 0.55)}
            strokeWidth={1.5}
          />
        );
      })}
      <path d={`M 0 -86 L 0 18`} stroke={withAlpha(edge, 0.4)} strokeWidth={0.8} />
      {/* crown */}
      <circle cx={0} cy={-87} r={5.4} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.45)} strokeWidth={1} />
      <circle cx={0} cy={-87} r={2} fill={p.paperDark} />
      {/* neck */}
      <rect x={-11} y={16} width={22} height={8} rx={3} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.9} />
      <rect x={-8} y={17} width={16} height={2} fill={withAlpha(p.paperBase, 0.6)} />
      {/* burner frame + flame */}
      <path d="M -9 26 L 9 26 L 6 34 L -6 34 Z" fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.7} />
      <path d="M 0 20 Q 6 26 0 33 Q -6 26 0 20 Z" fill={p.goldHighlight} />
      <path d="M 0 24 Q 3 27 0 31 Q -3 27 0 24 Z" fill={p.accentPrimary} opacity={0.9} />
      {/* basket ropes */}
      <Rope p={p} x1={-10} y1={24} x2={-17} y2={47} sag={2} width={1.8} fill={p.paperDark} />
      <Rope p={p} x1={10} y1={24} x2={17} y2={47} sag={2} width={1.8} fill={p.paperDark} />
      <Rope p={p} x1={-7} y1={24} x2={-11} y2={48} sag={2} width={1.5} fill={shade(p.paperDark, 0.1)} />
      <Rope p={p} x1={7} y1={24} x2={11} y2={48} sag={2} width={1.5} fill={shade(p.paperDark, 0.1)} />
      {/* basket */}
      <Piece d={polyPath([[-19, 48], [19, 48], [16, 72], [-16, 72]])} fill={p.paperWarm} depth={4} />
      {Array.from({ length: 5 }, (_, i) => (
        <line key={`w${i}`} x1={-18 + i * 2.4} y1={49} x2={-15 + i * 2} y2={71} stroke={withAlpha(shade(p.paperWarm, -0.4), 0.5)} strokeWidth={0.8} />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <line key={`h${i}`} x1={-19 + i * 0.6} y1={52 + i * 5} x2={19 - i * 0.6} y2={52 + i * 5} stroke={withAlpha(shade(p.paperWarm, -0.35), 0.45)} strokeWidth={0.8} />
      ))}
      <rect x={-20} y={45} width={40} height={4.4} rx={2} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.7} />
      <rect x={-17} y={71} width={34} height={3.4} rx={1.6} fill={shade(p.paperDark, -0.1)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const HorseCarriage: ObjectArt = ({ palette: p }) => {
  const body = p.paperWarm;
  const trim = p.paperDark;
  return (
    <g>
      <Ground p={p} y={93} rx={82} ry={7} opacity={0.16} />
      <Horse p={p} x={-54} y={48} s={0.94} tone={p.paperDark} harness={p.accentPrimary} />
      {/* shafts */}
      <line x1={-24} y1={40} x2={16} y2={44} stroke={trim} strokeWidth={2.6} />
      <line x1={-24} y1={34} x2={16} y2={40} stroke={shade(trim, -0.2)} strokeWidth={2} />
      <line x1={-66} y1={34} x2={-30} y2={38} stroke={p.accentPrimary} strokeWidth={1.6} />
      {/* far wheel */}
      <g opacity={0.6}>
        <SpokedWheel p={p} x={40} y={60} r={22} spokes={8} tire={p.inkPrimary} rim={shade(trim, -0.25)} />
      </g>
      {/* carriage body */}
      <Piece d={rectPath(44, 6, 62, 40, 5)} fill={body} depth={5} />
      <rect x={14} y={-12} width={62} height={6} rx={2.5} fill={trim} stroke={shade(trim, -0.45)} strokeWidth={0.7} />
      <rect x={16} y={-7} width={58} height={2.4} fill={withAlpha(p.paperBase, 0.4)} />
      <Window p={p} x={36} y={2} w={18} h={16} glow frame={p.paperBase} mullions={2} />
      <Window p={p} x={60} y={2} w={16} h={16} glow frame={p.paperBase} mullions={2} />
      <rect x={16} y={16} width={58} height={3} fill={withAlpha(shade(body, -0.4), 0.5)} />
      <rect x={14} y={24} width={62} height={3.4} fill={p.accentPrimary} opacity={0.9} />
      <path d="M 20 30 L 74 30" stroke={withAlpha(shade(body, -0.4), 0.35)} strokeWidth={1} />
      <rect x={26} y={34} width={20} height={2.4} rx={1} fill={shade(body, -0.15)} />
      <rect x={56} y={34} width={14} height={2.4} rx={1} fill={shade(body, -0.15)} />
      {/* driver seat */}
      <path d="M 8 10 L 8 26 L 20 26 L 20 10 Z" fill={p.paperDark} opacity={0.9} />
      <rect x={4} y={4} width={16} height={5} rx={2} fill={trim} />
      {/* lamps */}
      <Lantern p={p} x={78} y={-4} w={8} h={12} />
      <Lantern p={p} x={18} y={-4} w={7} h={11} />
      {/* near wheel */}
      <SpokedWheel p={p} x={44} y={62} r={23} spokes={8} tire={p.inkPrimary} rim={trim} />
      <SpokedWheel p={p} x={20} y={68} r={17} spokes={8} tire={p.inkPrimary} rim={trim} />
      {/* fender over rear wheel */}
      <path d="M 20 40 Q 44 30 68 42" fill="none" stroke={trim} strokeWidth={3} opacity={0.85} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Sailboat: ObjectArt = ({ palette: p }) => {
  const hull = p.paperDark;
  const sail = p.paperBase;
  const jib = p.paperWarm;
  return (
    <g>
      <Ground p={p} y={95} rx={88} ry={5} opacity={0.12} />
      {/* water */}
      <path d="M -100 66 Q -62 58 -22 64 Q 18 70 58 62 Q 84 57 100 64 L 100 100 L -100 100 Z" fill={p.water} opacity={0.92} />
      <path d="M -96 72 Q -60 66 -26 71 Q 8 76 44 69 Q 74 64 98 70" fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.8} />
      {/* mast and rigging behind sail */}
      <line x1={4} y1={32} x2={4} y2={-78} stroke={p.paperDark} strokeWidth={3.6} strokeLinecap="round" />
      <line x1={4} y1={-74} x2={86} y2={24} stroke={withAlpha(p.inkSecondary, 0.75)} strokeWidth={1} />
      <line x1={4} y1={-74} x2={-70} y2={30} stroke={withAlpha(p.inkSecondary, 0.75)} strokeWidth={1} />
      <line x1={4} y1={-36} x2={-4} y2={30} stroke={withAlpha(p.inkSecondary, 0.6)} strokeWidth={0.9} />
      {/* jib */}
      <path d="M 4 -66 Q 48 -20 86 22 L 26 26 Z" fill={jib} stroke={withAlpha(shade(jib, -0.4), 0.55)} strokeWidth={0.9} />
      {[0.3, 0.55, 0.78].map((t) => (
        <line key={t} x1={4} y1={-66 + 90 * t * 0.55} x2={30 + 56 * t} y2={26 - 4 * t} stroke={withAlpha(shade(jib, -0.35), 0.4)} strokeWidth={0.8} />
      ))}
      {/* mainsail */}
      <path d="M 4 -72 Q 34 -36 58 4 L 4 4 Z" fill={sail} stroke={withAlpha(shade(sail, -0.45), 0.55)} strokeWidth={0.9} />
      {[1, 2, 3, 4].map((i) => {
        const t = i / 5;
        return <line key={i} x1={4} y1={-72 + 72 * t} x2={4 + 54 * t} y2={4 - 2 * t} stroke={withAlpha(shade(sail, -0.32), 0.42)} strokeWidth={0.8} />;
      })}
      <path d="M 4 -70 Q 34 -34 56 4" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={1.2} />
      {/* boom */}
      <line x1={2} y1={5} x2={62} y2={7} stroke={p.paperDark} strokeWidth={3.2} strokeLinecap="round" />
      {/* bowsprit */}
      <line x1={72} y1={30} x2={94} y2={19} stroke={p.paperDark} strokeWidth={2.8} strokeLinecap="round" />
      {/* hull */}
      <Piece d="M -72 30 L 78 30 Q 60 52 40 58 L -46 58 Q -68 54 -72 30 Z" fill={hull} depth={5} />
      <path d="M -70 34 L 74 34" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.2} />
      <path d="M -68 47 Q 0 52 70 40" fill="none" stroke={p.goldHighlight} strokeWidth={2.6} opacity={0.9} />
      <path d="M -64 52 Q -10 57 46 52" fill="none" stroke={withAlpha(p.paperBase, 0.22)} strokeWidth={1.4} />
      <path d="M -60 30 L -60 56 M -34 30 L -34 57 M 4 30 L 4 58 M 40 30 L 40 56" stroke={withAlpha(shade(hull, -0.4), 0.5)} strokeWidth={0.9} />
      {/* deck */}
      <rect x={-68} y={27.4} width={142} height={4} rx={1.4} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.7} />
      {/* cabin */}
      <rect x={-48} y={14} width={32} height={14} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.45)} strokeWidth={0.8} />
      <rect x={-50} y={11.6} width={36} height={3} rx={1.4} fill={p.paperDark} />
      <circle cx={-40} cy={21} r={2.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.6} />
      <circle cx={-30} cy={21} r={2.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.6} />
      {/* tiller */}
      <line x1={-58} y1={28} x2={-74} y2={20} stroke={p.paperDark} strokeWidth={2.2} strokeLinecap="round" />
      {/* pennant */}
      <path d="M 4 -78 L 22 -73 L 4 -68 Z" fill={p.accentPrimary} />
      {/* bow wave */}
      <path d="M 52 62 Q 72 58 92 64 Q 76 68 56 66 Z" fill={p.paperBase} opacity={0.6} />
      <Wave p={p} x={-62} y={78} w={72} h={14} fill={shade(p.water, -0.08)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Steamship: ObjectArt = ({ palette: p }) => {
  const hull = p.paperDark;
  const deck = p.paperBase;
  return (
    <g>
      <Ground p={p} y={95} rx={94} ry={5} opacity={0.1} />
      {/* water */}
      <path d="M -100 58 Q -70 54 -40 58 Q -6 63 26 57 Q 60 52 100 58 L 100 100 L -100 100 Z" fill={p.water} opacity={0.92} />
      {/* hull */}
      <Piece d="M -90 34 L 80 34 Q 92 36 86 50 L 62 60 L -72 60 Q -92 54 -90 34 Z" fill={hull} depth={6} />
      <path d="M -88 38 L 78 38" stroke={withAlpha(p.paperBase, 0.28)} strokeWidth={1.4} />
      <path d="M -86 48 L 78 44" stroke={p.goldHighlight} strokeWidth={2.6} opacity={0.85} />
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={i} cx={-62 + i * 20} cy={54} r={2.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.5} />
      ))}
      <path d="M -80 34 L -80 58 M -50 34 L -50 59 M 60 34 L 60 57" stroke={withAlpha(shade(hull, -0.4), 0.5)} strokeWidth={0.9} />
      {/* lower deck */}
      <rect x={-78} y={20} width={154} height={14} fill={deck} stroke={withAlpha(shade(deck, -0.45), 0.45)} strokeWidth={0.8} />
      <PlankLines p={p} x={-78} y={20} w={154} h={14} step={7} fill={deck} />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={-72 + i * 21} y={23} width={9} height={8} rx={3} fill={p.goldHighlight} opacity={0.85} stroke={shade(deck, -0.3)} strokeWidth={0.6} />
      ))}
      {/* paddle wheel */}
      <SpokedWheel p={p} x={0} y={44} r={22} spokes={10} tire={p.inkPrimary} rim={p.paperWarm} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <rect
            key={i}
            x={-3}
            y={-22}
            width={6}
            height={7}
            rx={1}
            fill={p.paperWarm}
            transform={`rotate(${(a * 180) / Math.PI} 0 44) translate(0 0)`}
            opacity={0}
          />
        );
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const cx = 0 + Math.cos(a) * 24;
        const cy = 44 + Math.sin(a) * 24;
        return (
          <rect
            key={`p${i}`}
            x={cx - 3}
            y={cy - 3}
            width={6}
            height={6}
            rx={1}
            fill={p.paperWarm}
            stroke={shade(p.paperWarm, -0.45)}
            strokeWidth={0.6}
            transform={`rotate(${(a * 180) / Math.PI + 45} ${cx} ${cy})`}
          />
        );
      })}
      <circle cx={0} cy={44} r={8} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.8} />
      {/* paddle housing */}
      <path d="M -30 34 Q -30 8 0 8 Q 30 8 30 34 Z" fill={p.paperWarm} stroke={shade(p.paperWarm, -0.45)} strokeWidth={1} />
      <path d="M -24 32 Q -24 14 0 14 Q 24 14 24 32" fill="none" stroke={withAlpha(shade(p.paperWarm, -0.4), 0.5)} strokeWidth={1} />
      <rect x={-30} y={30} width={60} height={4} fill={p.paperDark} opacity={0.8} />
      {/* upper deck */}
      <rect x={-64} y={2} width={128} height={18} fill={shade(deck, 0.03)} stroke={withAlpha(shade(deck, -0.45), 0.45)} strokeWidth={0.8} />
      <rect x={-68} y={-1} width={136} height={4} rx={1.5} fill={p.paperDark} />
      {Array.from({ length: 6 }, (_, i) => (
        <Window key={i} p={p} x={-52 + i * 21} y={11} w={12} h={9} glow frame={p.paperBase} mullions={1} />
      ))}
      {/* railing */}
      <line x1={-66} y1={-4} x2={66} y2={-4} stroke={p.paperDark} strokeWidth={1.6} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={-64 + i * 11.6} y1={-4} x2={-64 + i * 11.6} y2={2} stroke={p.paperDark} strokeWidth={1.2} />
      ))}
      {/* wheelhouse */}
      <rect x={-52} y={-22} width={30} height={21} rx={2} fill={p.paperBase} stroke={shade(p.paperBase, -0.45)} strokeWidth={0.9} />
      <rect x={-56} y={-25} width={38} height={4} rx={1.5} fill={p.paperDark} />
      <Window p={p} x={-44} y={-13} w={9} h={9} glow frame={p.paperBase} mullions={1} />
      <Window p={p} x={-31} y={-13} w={9} h={9} glow frame={p.paperBase} mullions={1} />
      {/* funnels */}
      <Funnel p={p} x={16} y={-22} w={15} h={44} fill={p.accentPrimary} bands={3} />
      <Funnel p={p} x={40} y={-18} w={13} h={38} fill={p.accentPrimary} bands={3} />
      <Smoke p={p} x={12} y={-54} scale={0.85} opacity={0.4} />
      <Smoke p={p} x={40} y={-50} scale={0.7} opacity={0.32} />
      {/* masts */}
      <line x1={-76} y1={2} x2={-76} y2={-58} stroke={p.paperDark} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={-76} y1={-58} x2={-40} y2={-6} stroke={withAlpha(p.inkSecondary, 0.6)} strokeWidth={0.8} />
      <line x1={-76} y1={-58} x2={-88} y2={0} stroke={withAlpha(p.inkSecondary, 0.6)} strokeWidth={0.8} />
      <path d="M -76 -58 L -64 -55 L -76 -52 Z" fill={p.accentSecondary} />
      <line x1={64} y1={2} x2={64} y2={-40} stroke={p.paperDark} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M 64 -40 L 76 -36 L 64 -33 Z" fill={p.accentPrimary} />
      {/* stern flag */}
      <line x1={-86} y1={30} x2={-86} y2={10} stroke={p.paperDark} strokeWidth={1.8} />
      <path d="M -86 10 L -72 14 L -86 19 Z" fill={p.accentSecondary} />
      {/* front wave */}
      <Wave p={p} x={54} y={62} w={86} h={16} fill={shade(p.water, 0.06)} />
      <path d="M 62 60 Q 76 55 92 60 Q 78 66 64 63 Z" fill={p.paperBase} opacity={0.55} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Biplane: ObjectArt = ({ palette: p }) => {
  const wing = p.paperBase;
  const body = p.accentPrimary;
  return (
    <g>
      <Ground p={p} y={94} rx={66} ry={5} opacity={0.13} />
      {/* tail surfaces */}
      <Piece d={polyPath([[-62, -2], [-86, -8], [-86, 4], [-62, 8]])} fill={wing} depth={3} />
      <Piece d={polyPath([[-64, -6], [-80, -30], [-72, -30], [-58, -4]])} fill={wing} depth={3} />
      <line x1={-84} y1={-2} x2={-62} y2={2} stroke={withAlpha(shade(wing, -0.4), 0.4)} strokeWidth={0.8} />
      {/* lower wing */}
      <Piece d={rectPath(-6, 10, 156, 12, 6)} fill={wing} depth={4} />
      {[-70, -50, -30, -10, 10, 30, 50, 70].map((x) => (
        <line key={x} x1={x} y1={5} x2={x} y2={15} stroke={withAlpha(shade(wing, -0.35), 0.4)} strokeWidth={0.8} />
      ))}
      <circle cx={-46} cy={10} r={7} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.9} />
      <circle cx={-46} cy={10} r={3.2} fill={p.paperBase} />
      {/* fuselage */}
      <Piece d="M -62 -2 Q -62 10 -48 12 L 40 12 Q 54 10 56 2 Q 54 -8 40 -10 L -46 -10 Q -62 -8 -62 -2 Z" fill={body} depth={5} />
      <path d="M -56 -4 Q -40 -8 36 -8" fill="none" stroke={withAlpha(shade(body, 0.3), 0.55)} strokeWidth={1.6} />
      <path d="M -50 6 L 40 6" stroke={withAlpha(shade(body, -0.35), 0.4)} strokeWidth={1} />
      {/* cockpit */}
      <ellipse cx={-10} cy={-4} rx={13} ry={5} fill={p.inkPrimary} opacity={0.85} />
      <path d="M -22 -5 Q -22 -12 -16 -12 L -6 -12 Q -2 -12 -1 -5" fill="none" stroke={p.paperBase} strokeWidth={1.6} opacity={0.7} />
      <circle cx={-12} cy={-8} r={3.4} fill={p.paperWarm} />
      <path d="M -14 -10 L -10 -10 L -9 -8 L -15 -8 Z" fill={p.paperDark} />
      {/* engine cowling */}
      <rect x={52} y={-9} width={16} height={19} rx={5} fill={shade(body, -0.1)} stroke={shade(body, -0.45)} strokeWidth={0.9} />
      <circle cx={62} cy={0} r={7.4} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.8} />
      {/* propeller */}
      <ellipse cx={66} cy={0} rx={3.4} ry={26} fill={p.paperBase} opacity={0.22} />
      <g transform="rotate(18 66 0)">
        <rect x={64} y={-27} width={4.4} height={25} rx={2.2} fill={p.paperDark} />
        <rect x={64} y={2} width={4.4} height={25} rx={2.2} fill={p.paperDark} />
      </g>
      <circle cx={66} cy={0} r={3.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.7} />
      {/* struts */}
      {[-52, -30, 24, 44].map((x) => (
        <g key={x}>
          <rect x={x - 1.6} y={-36} width={3.2} height={46} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.5} />
        </g>
      ))}
      {/* bracing wires */}
      <path d="M -52 -36 L -30 4 M -30 -36 L -52 4 M 24 -36 L 44 4 M 44 -36 L 24 4" stroke={withAlpha(p.inkSecondary, 0.6)} strokeWidth={0.9} />
      <path d="M -52 -36 L 44 -36 M -52 4 L 44 4" stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.7} />
      {/* upper wing */}
      <Piece d={rectPath(-8, -42, 172, 13, 6)} fill={wing} depth={4} />
      {[-78, -58, -38, -18, 2, 22, 42, 62, 78].map((x) => (
        <line key={x} x1={x} y1={-47} x2={x} y2={-36} stroke={withAlpha(shade(wing, -0.35), 0.4)} strokeWidth={0.8} />
      ))}
      <path d="M -84 -45 H 76" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={1.2} />
      {/* landing gear */}
      <path d="M 18 12 L 8 52 M 40 12 L 50 52" stroke={p.paperDark} strokeWidth={3} strokeLinecap="round" />
      <line x1={8} y1={52} x2={50} y2={52} stroke={p.paperDark} strokeWidth={2.4} />
      <SpokedWheel p={p} x={10} y={64} r={10} spokes={8} tire={p.inkPrimary} rim={p.paperDark} />
      <SpokedWheel p={p} x={48} y={64} r={10} spokes={8} tire={p.inkPrimary} rim={p.paperDark} />
      {/* tail skid */}
      <path d="M -58 10 L -62 24" stroke={p.paperDark} strokeWidth={2.4} strokeLinecap="round" />
      {/* exhaust */}
      <path d="M 52 8 L 46 14" stroke={p.inkSecondary} strokeWidth={2} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Bicycle: ObjectArt = ({ palette: p }) => {
  const frame = p.accentPrimary;
  const metal = p.paperDark;
  return (
    <g>
      <Ground p={p} y={92} rx={80} ry={5} opacity={0.13} />
      {/* wheels */}
      <SpokedWheel p={p} x={-46} y={50} r={30} spokes={12} tire={p.inkPrimary} rim={p.paperWarm} />
      <SpokedWheel p={p} x={52} y={50} r={30} spokes={12} tire={p.inkPrimary} rim={p.paperWarm} />
      {/* mudguards */}
      <path d="M -74 38 A 30 30 0 0 1 -18 38" fill="none" stroke={metal} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M 24 38 A 30 30 0 0 1 80 38" fill="none" stroke={metal} strokeWidth={3.4} strokeLinecap="round" />
      {/* chain */}
      <path d="M 0 42 L -46 45 M 0 62 L -46 55" stroke={metal} strokeWidth={1.8} strokeDasharray="3 2" />
      <circle cx={-46} cy={50} r={5} fill={shade(metal, 0.1)} stroke={shade(metal, -0.4)} strokeWidth={0.7} />
      {/* frame */}
      <g stroke={frame} strokeWidth={4.6} strokeLinecap="round" fill="none">
        <line x1={-46} y1={50} x2={0} y2={52} />
        <line x1={-46} y1={50} x2={-20} y2={2} />
        <line x1={0} y1={52} x2={-20} y2={2} />
        <line x1={0} y1={52} x2={40} y2={-6} />
        <line x1={-20} y1={2} x2={40} y2={-6} />
        <path d="M 40 -6 L 44 18 L 52 50" />
      </g>
      <g stroke={withAlpha(shade(frame, 0.35), 0.6)} strokeWidth={1.2} fill="none">
        <line x1={-44} y1={47} x2={-2} y2={49} />
        <line x1={-18} y1={-1} x2={38} y2={-9} />
      </g>
      {/* head tube */}
      <rect x={38.6} y={-8} width={7} height={24} rx={2} fill={shade(frame, -0.15)} stroke={shade(frame, -0.45)} strokeWidth={0.7} transform="rotate(12 42 4)" />
      {/* handlebars */}
      <line x1={40} y1={-6} x2={36} y2={-20} stroke={metal} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M 24 -20 Q 34 -26 44 -20 L 52 -18" fill="none" stroke={metal} strokeWidth={3.2} strokeLinecap="round" />
      <rect x={50} y={-21} width={9} height={5} rx={2.4} fill={p.inkPrimary} transform="rotate(-12 54 -18)" />
      <circle cx={30} cy={-22} r={2.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.5} />
      {/* saddle */}
      <line x1={-20} y1={2} x2={-22} y2={-8} stroke={metal} strokeWidth={3} strokeLinecap="round" />
      <path d="M -32 -9 Q -22 -16 -10 -9 Q -18 -5 -32 -7 Z" fill={p.inkPrimary} stroke={shade(p.inkPrimary, -0.3)} strokeWidth={0.6} />
      {/* crank and pedals */}
      <circle cx={0} cy={52} r={10} fill="none" stroke={p.goldHighlight} strokeWidth={2.4} />
      <circle cx={0} cy={52} r={10} fill={withAlpha(p.goldHighlight, 0.2)} />
      <line x1={0} y1={52} x2={8} y2={66} stroke={metal} strokeWidth={3} strokeLinecap="round" />
      <line x1={0} y1={52} x2={-8} y2={38} stroke={metal} strokeWidth={3} strokeLinecap="round" />
      <rect x={3} y={65} width={12} height={4.4} rx={1.8} fill={p.inkPrimary} />
      <rect x={-15} y={35} width={12} height={4.4} rx={1.8} fill={p.inkPrimary} />
      <circle cx={0} cy={52} r={3.4} fill={shade(metal, 0.15)} />
      {/* rear rack */}
      <path d="M -60 34 L -46 30 L -40 34 M -60 34 L -66 30" fill="none" stroke={metal} strokeWidth={2} />
      <path d="M -62 33 H -40" stroke={metal} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const TramCar: ObjectArt = ({ palette: p }) => {
  const body = p.accentPrimary;
  return (
    <g>
      <Ground p={p} y={94} rx={92} ry={5} opacity={0.12} />
      {/* track */}
      <path d="M -100 80 H 100" stroke={p.inkSecondary} strokeWidth={2.4} />
      <path d="M -100 86 H 100" stroke={p.inkSecondary} strokeWidth={2.4} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={-92 + i * 16} y={80} width={7} height={7} fill={p.paperDark} opacity={0.7} />
      ))}
      {/* overhead wire */}
      <path d="M -100 -66 Q 0 -72 100 -66" fill="none" stroke={p.inkSecondary} strokeWidth={1.6} />
      <path d="M -100 -66 L -100 -80 M 100 -66 L 100 -80" stroke={p.paperDark} strokeWidth={2} />
      {/* undercarriage */}
      <rect x={-72} y={50} width={142} height={9} rx={3} fill={p.paperDark} />
      {[-48, -28, 26, 46].map((x) => (
        <g key={x}>
          <circle cx={x} cy={64} r={11} fill={p.paperDark} stroke={p.inkPrimary} strokeWidth={3} />
          <circle cx={x} cy={64} r={4} fill={p.paperWarm} />
        </g>
      ))}
      <path d="M -56 56 H -20 M 18 56 H 54" stroke={p.paperDark} strokeWidth={4} />
      {/* body */}
      <Piece d={rectPath(0, 16, 148, 68, 12)} fill={body} depth={6} />
      <rect x={-74} y={42} width={148} height={8} fill={shade(body, -0.18)} />
      <path d="M -74 44 H 74" stroke={p.goldHighlight} strokeWidth={2} />
      <path d="M -74 20 H 74" stroke={withAlpha(shade(body, 0.35), 0.4)} strokeWidth={1.2} />
      {/* windows */}
      {[-58, -32, 8, 32].map((x) => (
        <Window key={x} p={p} x={x} y={0} w={20} h={26} glow frame={p.paperBase} mullions={2} />
      ))}
      {/* door */}
      <rect x={-12} y={-2} width={30} height={44} rx={3} fill={shade(body, -0.12)} stroke={shade(body, -0.4)} strokeWidth={0.9} />
      <line x1={3} y1={-2} x2={3} y2={42} stroke={shade(body, -0.4)} strokeWidth={1.2} />
      <rect x={-6} y={16} width={5} height={10} rx={2} fill={p.goldHighlight} />
      <rect x={7} y={16} width={5} height={10} rx={2} fill={p.goldHighlight} />
      {/* front cab */}
      <rect x={52} y={-6} width={22} height={48} rx={4} fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={0.9} />
      <rect x={56} y={0} width={14} height={18} rx={2} fill={p.skyTop} opacity={0.9} />
      <path d="M 56 19 H 70" stroke={p.paperBase} strokeWidth={1.4} />
      {/* headlamp */}
      <circle cx={70} cy={38} r={6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.9} />
      <circle cx={70} cy={38} r={3} fill={p.paperBase} />
      {/* roof */}
      <Piece d="M -80 -18 Q -78 -38 0 -38 Q 78 -38 80 -18 Z" fill={p.paperBase} depth={5} />
      <path d="M -76 -22 Q 0 -40 76 -22" fill="none" stroke={withAlpha(shade(p.paperBase, -0.35), 0.5)} strokeWidth={1.2} />
      <rect x={-30} y={-42} width={60} height={7} rx={2.5} fill={p.paperDark} />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={-25 + i * 7.4} y={-40} width={3} height={3} rx={0.8} fill={p.goldHighlight} />
      ))}
      {/* pantograph */}
      <rect x={-14} y={-38} width={5} height={5} fill={p.paperDark} />
      <rect x={9} y={-38} width={5} height={5} fill={p.paperDark} />
      <path d="M -11 -34 L 3 -58 L 12 -34 M 12 -34 L -2 -58 L -11 -34" fill="none" stroke={p.paperDark} strokeWidth={2.2} strokeLinecap="round" />
      <rect x={-18} y={-61} width={36} height={3.4} rx={1.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.5} />
      {/* bell and details */}
      <path d="M 30 -42 Q 30 -50 36 -50 Q 42 -50 42 -42 Z" fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.7} />
      <circle cx={36} cy={-41} r={1.6} fill={p.paperDark} />
      <rect x={-68} y={30} width={12} height={6} rx={1.6} fill={p.goldHighlight} opacity={0.85} />
      <rect x={56} y={30} width={12} height={6} rx={1.6} fill={p.goldHighlight} opacity={0.85} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const CoveredWagon: ObjectArt = ({ palette: p }) => {
  const canvas = p.paperBase;
  const wood = p.paperDark;
  return (
    <g>
      <Ground p={p} y={92} rx={94} ry={6} opacity={0.13} />
      {/* tongue and doubletree */}
      <path d="M 60 58 L 98 44" stroke={wood} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M 76 52 L 84 64" stroke={wood} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={76} cy={53} r={2.4} fill={p.goldHighlight} />
      {/* wheels */}
      <SpokedWheel p={p} x={-46} y={62} r={26} spokes={12} tire={p.inkPrimary} rim={wood} />
      <SpokedWheel p={p} x={50} y={64} r={20} spokes={10} tire={p.inkPrimary} rim={wood} />
      <line x1={-46} y1={62} x2={-46} y2={42} stroke={wood} strokeWidth={4} />
      <line x1={50} y1={64} x2={50} y2={44} stroke={wood} strokeWidth={3.6} />
      {/* bed */}
      <Piece d={rectPath(0, 38, 132, 16, 3)} fill={wood} depth={4} />
      <PlankLines p={p} x={0} y={38} w={132} h={16} step={8} fill={wood} />
      <rect x={-66} y={30} width={132} height={4} rx={1.4} fill={p.paperWarm} />
      <path d="M -60 34 L -60 46 M -40 34 L -40 46 M -20 34 L -20 46 M 0 34 L 0 46 M 20 34 L 20 46 M 40 34 L 40 46 M 60 34 L 60 46" stroke={withAlpha(shade(wood, -0.4), 0.5)} strokeWidth={1} />
      {/* canvas hoop */}
      <Piece d="M -64 32 Q -64 -48 0 -48 Q 64 -48 64 32 Z" fill={canvas} depth={5} />
      <path d="M 6 32 Q 6 -46 64 -30 L 64 32 Z" fill={shade(canvas, -0.16)} opacity={0.85} />
      <path d="M -64 32 Q -64 -28 -34 -42 L -48 32 Z" fill={shade(canvas, 0.05)} opacity={0.55} />
      <path d="M -64 30 Q 0 22 64 30 L 64 36 Q 0 28 -64 36 Z" fill={shade(canvas, -0.22)} opacity={0.55} />
      <path d="M -64 32 Q -64 -48 0 -48 Q 64 -48 64 32" fill="none" stroke={withAlpha(shade(canvas, -0.5), 0.55)} strokeWidth={1.4} />
      {/* ribs */}
      {[-48, -32, -16, 0, 16, 32, 48].map((x, i) => (
        <path key={i} d={`M ${x} 32 Q ${x + 2} ${-46 + Math.abs(x) * 0.18} ${x} ${-46 + Math.abs(x) * 0.5}`} fill="none" stroke={withAlpha(shade(canvas, -0.38), 0.7)} strokeWidth={1.4} />
      ))}
      <path d="M -56 -14 Q 0 -44 56 -14" fill="none" stroke={withAlpha(shade(canvas, -0.25), 0.4)} strokeWidth={1} />
      {/* rear opening */}
      <ellipse cx={-62} cy={2} rx={7} ry={22} fill={p.inkPrimary} opacity={0.35} />
      <path d="M -64 32 Q -64 -48 0 -48" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={1.6} />
      {/* ropes */}
      <path d="M -62 30 L -50 52 M 62 30 L 54 52" stroke={p.paperWarm} strokeWidth={1.6} />
      <circle cx={-50} cy={53} r={2} fill={p.paperDark} />
      <circle cx={54} cy={53} r={2} fill={p.paperDark} />
      {/* barrel and bucket */}
      <path d="M -22 46 L -22 60 Q -14 64 -6 60 L -6 46 Z" fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <path d="M -22 52 H -6 M -22 57 H -6" stroke={p.inkSecondary} strokeWidth={1.2} opacity={0.6} />
      <path d="M -30 52 Q -30 60 -24 62 Q -18 60 -18 52 Z" fill={p.paperDark} opacity={0.85} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const AirshipZeppelin: ObjectArt = ({ palette: p }) => {
  const skin = p.paperBase;
  const fin = p.accentPrimary;
  return (
    <g>
      <circle cx={-20} cy={-40} r={70} fill={p.skyTop} opacity={0.12} />
      <Ground p={p} y={94} rx={70} ry={4} opacity={0.09} />
      {/* clouds behind */}
      <g opacity={0.7} fill={shade(p.paperBase, -0.03)}>
        <ellipse cx={-62} cy={62} rx={26} ry={9} />
        <ellipse cx={-46} cy={58} rx={17} ry={8} />
        <ellipse cx={70} cy={54} rx={22} ry={8} />
      </g>
      {/* tail fins */}
      <path d="M -74 -24 L -98 -56 L -60 -38 Z" fill={fin} stroke={shade(fin, -0.4)} strokeWidth={0.9} />
      <path d="M -74 0 L -98 34 L -62 22 Z" fill={shade(fin, -0.1)} stroke={shade(fin, -0.4)} strokeWidth={0.9} />
      <path d="M -80 -12 L -100 0 L -80 10 Z" fill={shade(fin, 0.08)} opacity={0.95} />
      <path d="M -84 -16 L -92 -14 L -84 -6 Z" fill={shade(fin, -0.2)} />
      {/* envelope */}
      <Piece d="M -88 -14 Q -58 -52 0 -52 Q 60 -52 88 -14 Q 60 24 0 24 Q -58 24 -88 -14 Z" fill={skin} depth={6} />
      <path d="M -86 -16 Q -56 -50 0 -50 Q 56 -50 84 -18 Q 54 -30 0 -30 Q -56 -30 -86 -16 Z" fill={shade(skin, 0.06)} opacity={0.7} />
      <path d="M -84 -8 Q -54 8 0 8 Q 56 8 86 -6 Q 56 20 0 20 Q -56 20 -84 -8 Z" fill={shade(skin, -0.08)} opacity={0.65} />
      {/* seams */}
      {[-64, -40, -16, 8, 32, 56].map((x, i) => (
        <path key={i} d={`M ${x} ${-48 + Math.abs(x) * 0.28} Q ${x + 4} -14 ${x} ${18 - Math.abs(x) * 0.22}`} fill="none" stroke={withAlpha(shade(skin, -0.35), 0.4)} strokeWidth={1} />
      ))}
      <path d="M -84 -14 Q -54 -46 0 -46" fill="none" stroke={withAlpha(p.paperBase, 0.85)} strokeWidth={1.6} />
      {/* nose cap */}
      <path d="M 82 -18 Q 90 -14 86 -4 Q 80 4 76 -4" fill={withAlpha(shade(skin, -0.15), 0.6)} />
      {/* gondola struts */}
      <path d="M -30 20 L -24 34 M 6 20 L 6 34 M 34 18 L 30 34" stroke={p.paperDark} strokeWidth={2.4} />
      {/* gondola */}
      <Piece d={rectPath(-2, 44, 58, 20, 6)} fill={p.paperDark} depth={4} />
      <rect x={-28} y={40} width={52} height={5} rx={2} fill={p.paperWarm} />
      {[-22, -8, 6, 20].map((x) => (
        <rect key={x} x={x - 5} y={43} width={10} height={9} rx={2} fill={p.goldHighlight} opacity={0.9} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
      ))}
      <path d="M -30 54 H 26" stroke={p.goldHighlight} strokeWidth={1.4} opacity={0.8} />
      {/* engine nacelle and propeller */}
      <rect x={32} y={36} width={16} height={12} rx={4} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.4)} strokeWidth={0.8} />
      <ellipse cx={52} cy={42} rx={3} ry={17} fill={p.paperBase} opacity={0.28} />
      <g transform="rotate(20 52 42)">
        <rect x={50} y={26} width={4} height={15} rx={2} fill={p.paperDark} />
        <rect x={50} y={43} width={4} height={15} rx={2} fill={p.paperDark} />
      </g>
      <circle cx={52} cy={42} r={3} fill={p.goldHighlight} />
      {/* mooring rope */}
      <path d="M -2 54 Q -6 66 -12 78" fill="none" stroke={p.paperWarm} strokeWidth={1.6} />
      <path d="M -12 78 l 6 2 l -4 5 l -6 -3 Z" fill={p.paperDark} opacity={0.7} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Submarine: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  return (
    <g>
      {/* water */}
      <rect x={-100} y={-100} width={200} height={200} fill={withAlpha(p.water, 0.22)} />
      <path d="M -100 -54 Q -66 -60 -30 -54 Q 6 -48 42 -55 Q 74 -61 100 -54 L 100 -44 Q 70 -51 40 -45 Q 4 -38 -30 -44 Q -68 -50 -100 -44 Z" fill={withAlpha(p.paperBase, 0.25)} />
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={`M ${-80 + i * 34} -60 L ${-58 + i * 34} 20`} stroke={withAlpha(p.paperBase, 0.12)} strokeWidth={7} />
      ))}
      {/* seabed */}
      <path d="M -100 78 Q -60 66 -22 74 Q 20 82 62 72 Q 82 68 100 74 L 100 100 L -100 100 Z" fill={p.paperWarm} opacity={0.85} />
      <path d="M -96 84 Q -56 74 -18 82 Q 22 90 64 80 Q 84 76 98 82" fill="none" stroke={withAlpha(shade(p.paperWarm, -0.4), 0.35)} strokeWidth={1.2} />
      {/* seaweed */}
      {[[-78, 74], [-64, 78], [66, 76], [82, 72]].map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y} Q ${x - 8} ${y - 20} ${x + 2} ${y - 36} Q ${x + 8} ${y - 48} ${x + 2} ${y - 58}`} fill="none" stroke={p.foliage} strokeWidth={3.4} strokeLinecap="round" opacity={0.85} />
      ))}
      {/* propeller */}
      <ellipse cx={-86} cy={6} rx={4} ry={20} fill={p.paperBase} opacity={0.2} />
      <g transform="rotate(28 -86 6)">
        <rect x={-88} y={-14} width={5} height={18} rx={2.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.5} />
        <rect x={-88} y={2} width={5} height={18} rx={2.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.5} />
      </g>
      <circle cx={-86} cy={6} r={4.4} fill={p.paperDark} />
      {/* hull */}
      <Piece d="M -80 6 Q -64 -18 -8 -18 L 44 -18 Q 74 -18 84 6 Q 74 28 44 28 L -8 28 Q -64 28 -80 6 Z" fill={steel} depth={6} />
      <path d="M -76 2 Q -58 -14 -6 -14 L 44 -14 Q 70 -14 80 2" fill="none" stroke={withAlpha(shade(steel, 0.4), 0.55)} strokeWidth={2} />
      <path d="M -74 20 Q -50 25 -4 25 L 46 25 Q 72 24 80 16" fill="none" stroke={withAlpha(shade(steel, -0.4), 0.4)} strokeWidth={1.4} />
      {/* seams and rivets */}
      <path d="M -70 6 H 82" stroke={withAlpha(shade(steel, -0.35), 0.4)} strokeWidth={1} />
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={-64 + i * 13} cy={-6} r={1.1} fill={withAlpha(shade(steel, -0.5), 0.55)} />
      ))}
      {/* portholes */}
      {[-50, -28, -6, 16, 38].map((x) => (
        <g key={x}>
          <circle cx={x} cy={6} r={6} fill={p.paperDark} stroke={p.goldHighlight} strokeWidth={2} />
          <circle cx={x} cy={6} r={3.4} fill={p.skyTop} />
          <path d={`M ${x - 3} ${4} A 3.4 3.4 0 0 1 ${x} ${2.6}`} fill="none" stroke={p.paperBase} strokeWidth={1} opacity={0.8} />
        </g>
      ))}
      {/* conning tower */}
      <Piece d={rectPath(-8, -28, 42, 24, 7)} fill={shade(steel, -0.08)} depth={4} />
      <rect x={-24} y={-40} width={34} height={5} rx={2} fill={p.paperDark} />
      <rect x={-18} y={-35} width={10} height={8} rx={2} fill={p.skyTop} stroke={p.paperDark} strokeWidth={0.7} />
      <rect x={-4} y={-35} width={10} height={8} rx={2} fill={p.skyTop} stroke={p.paperDark} strokeWidth={0.7} />
      <path d="M -20 -40 H 16" stroke={p.goldHighlight} strokeWidth={1.4} opacity={0.8} />
      {/* periscope and antenna */}
      <rect x={-18} y={-68} width={4} height={30} fill={p.paperDark} />
      <rect x={-22} y={-72} width={12} height={5} rx={2} fill={p.paperDark} />
      <line x1={4} y1={-40} x2={4} y2={-64} stroke={p.inkSecondary} strokeWidth={2} />
      <circle cx={4} cy={-66} r={2} fill={p.accentPrimary} />
      {/* dive planes and rudder */}
      <path d="M 68 8 L 90 0 L 90 12 Z" fill={shade(steel, -0.1)} stroke={shade(steel, -0.4)} strokeWidth={0.8} />
      <path d="M -72 -12 L -72 26 L -80 22 L -80 -8 Z" fill={shade(steel, -0.14)} stroke={shade(steel, -0.4)} strokeWidth={0.8} />
      <path d="M 44 -18 L 44 28" stroke={withAlpha(shade(steel, -0.35), 0.35)} strokeWidth={1} />
      {/* bubbles */}
      {[[-60, -6, 3], [-52, -18, 2.2], [-44, -30, 3.4], [-36, -44, 2.4], [-30, -58, 1.8], [58, -18, 2.6], [66, -30, 2]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={1} />
      ))}
      {/* fish */}
      <g opacity={0.75}>
        <ellipse cx={58} cy={-34} rx={8} ry={3.4} fill={p.goldHighlight} />
        <path d="M 66 -34 l 5 -4 l 0 8 Z" fill={p.goldHighlight} />
        <circle cx={54} cy={-35} r={0.9} fill={p.inkPrimary} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const CableCar: ObjectArt = ({ palette: p }) => {
  const body = p.accentPrimary;
  return (
    <g>
      <circle cx={0} cy={-20} r={78} fill={p.skyTop} opacity={0.1} />
      {/* mountains */}
      <path d="M -100 70 L -54 6 L -20 70 Z" fill={shade(p.accentSecondary, 0.05)} opacity={0.7} />
      <path d="M -66 34 L -54 6 L -40 34 L -48 28 L -54 38 L -60 28 Z" fill={p.paperBase} opacity={0.85} />
      <path d="M -18 76 L 34 20 L 84 76 Z" fill={shade(p.accentSecondary, -0.05)} opacity={0.65} />
      <path d="M 22 38 L 34 20 L 48 38 L 40 32 L 34 42 L 28 32 Z" fill={p.paperBase} opacity={0.8} />
      <Ground p={p} y={94} rx={92} ry={5} opacity={0.1} />
      {/* cable */}
      <path d="M -100 -62 Q 0 -68 100 -62" fill="none" stroke={p.inkSecondary} strokeWidth={2.2} />
      {/* tower */}
      <path d="M -88 -62 L -94 86 M -80 -62 L -74 86" stroke={p.paperDark} strokeWidth={3.2} strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => {
        const t = i / 5;
        const y = -58 + t * 140;
        return <line key={i} x1={-88 + t * 8} y1={y} x2={-80 - t * 6} y2={y} stroke={p.paperDark} strokeWidth={1.8} />;
      })}
      <circle cx={-84} cy={-64} r={6} fill={p.paperDark} stroke={p.paperWarm} strokeWidth={1.6} />
      <circle cx={-84} cy={-64} r={2} fill={p.paperWarm} />
      {/* hanger */}
      <rect x={5} y={-68} width={12} height={7} rx={2} fill={p.paperDark} />
      <circle cx={11} cy={-64} r={3.4} fill={p.paperWarm} stroke={p.paperDark} strokeWidth={0.8} />
      <path d="M 11 -60 L 11 -38" stroke={p.paperDark} strokeWidth={3.4} />
      <path d="M 11 -40 L -20 -30 M 11 -40 L 42 -30" stroke={p.paperDark} strokeWidth={2} />
      {/* cabin */}
      <Piece d={rectPath(11, 4, 78, 58, 8)} fill={body} depth={6} />
      <path d="M -26 -24 L 48 -24 L 44 -34 L -22 -34 Z" fill={p.paperDark} />
      <rect x={-26} y={-28} width={74} height={5} rx={2} fill={p.paperWarm} />
      <rect x={-24} y={28} width={70} height={8} fill={shade(body, -0.2)} />
      <path d="M -24 30 H 46" stroke={p.goldHighlight} strokeWidth={1.6} opacity={0.85} />
      {/* windows */}
      {[-10, 12, 34].map((x) => (
        <Window key={x} p={p} x={x} y={2} w={18} h={30} glow frame={p.paperBase} mullions={1} />
      ))}
      <path d="M -20 -22 L 42 -22" stroke={withAlpha(shade(body, 0.35), 0.4)} strokeWidth={1.2} />
      {/* door seam and step */}
      <path d="M 46 -18 L 46 30" stroke={shade(body, -0.4)} strokeWidth={1.2} />
      <rect x={40} y={34} width={12} height={3} rx={1} fill={p.paperWarm} />
      {/* undercarriage */}
      <path d="M -6 34 L -10 44 M 26 34 L 30 44" stroke={p.paperDark} strokeWidth={2.4} />
      <rect x={-16} y={44} width={52} height={5} rx={2} fill={p.paperDark} />
      <circle cx={10} cy={50} r={4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const OxCart: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  return (
    <g>
      <Ground p={p} y={92} rx={96} ry={6} opacity={0.12} />
      {/* shafts to ox */}
      <path d="M -8 34 L -86 36 M -8 40 L -86 44" stroke={wood} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M -80 34 L -80 46" stroke={wood} strokeWidth={3} />
      {/* far wheel */}
      <SpokedWheel p={p} x={32} y={58} r={24} spokes={10} tire={p.inkSecondary} rim={shade(wood, -0.1)} />
      {/* cart bed */}
      <Piece d={rectPath(34, 32, 88, 14, 3)} fill={wood} depth={4} />
      <PlankLines p={p} x={34} y={32} w={88} h={14} step={7} fill={wood} />
      <rect x={-10} y={24} width={88} height={4} rx={1.4} fill={p.paperWarm} />
      <rect x={-10} y={38} width={88} height={4} rx={1.4} fill={shade(wood, 0.08)} />
      <path d="M -8 28 L -8 40 M 12 28 L 12 40 M 34 28 L 34 40 M 56 28 L 56 40 M 76 28 L 76 40" stroke={withAlpha(shade(wood, -0.4), 0.5)} strokeWidth={1} />
      {/* near wheel */}
      <SpokedWheel p={p} x={48} y={62} r={26} spokes={12} tire={p.inkPrimary} rim={wood} />
      <circle cx={48} cy={62} r={4} fill={p.goldHighlight} />
      <line x1={48} y1={62} x2={48} y2={40} stroke={wood} strokeWidth={3.6} />
      {/* load */}
      <Barrel p={p} x={16} y={12} w={22} h={26} fill={p.paperWarm} />
      <ellipse cx={44} cy={12} rx={13} ry={9} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <ellipse cx={62} cy={14} rx={11} ry={8} fill={shade(p.paperWarm, -0.06)} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <path d="M 34 12 Q 44 2 54 12" fill="none" stroke={p.inkSecondary} strokeWidth={1.4} opacity={0.6} />
      <path d="M 54 14 Q 62 6 70 14" fill="none" stroke={p.inkSecondary} strokeWidth={1.4} opacity={0.6} />
      {/* rope over load */}
      <path d="M -8 24 Q 34 2 78 26" fill="none" stroke={p.paperWarm} strokeWidth={2} />
      {/* ox */}
      <Ox p={p} x={-50} y={48} s={1.1} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Rowboat: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  return (
    <g>
      {/* water */}
      <path d="M -100 40 Q -64 34 -26 40 Q 12 46 50 40 Q 76 36 100 42 L 100 100 L -100 100 Z" fill={p.water} opacity={0.9} />
      <path d="M -96 48 Q -60 42 -24 48 Q 14 54 52 48 Q 78 44 98 50" fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={1.6} />
      {/* wake */}
      <path d="M -84 62 Q -60 56 -40 62" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.4} />
      <path d="M 56 60 Q 74 54 92 60" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.4} />
      {/* oars behind */}
      <line x1={-30} y1={16} x2={-74} y2={54} stroke={p.paperDark} strokeWidth={3.4} strokeLinecap="round" />
      <ellipse cx={-78} cy={58} rx={7} ry={3.4} fill={p.paperDark} transform="rotate(-38 -78 58)" />
      <line x1={22} y1={16} x2={66} y2={52} stroke={p.paperDark} strokeWidth={3.4} strokeLinecap="round" />
      <ellipse cx={70} cy={56} rx={7} ry={3.4} fill={p.paperDark} transform="rotate(38 70 56)" />
      {/* hull */}
      <Piece d="M -70 20 L 54 20 Q 72 22 64 36 L 36 48 Q 0 54 -36 48 L -62 36 Q -76 28 -70 20 Z" fill={wood} depth={5} />
      <path d="M -64 24 Q 0 20 58 24" fill="none" stroke={withAlpha(shade(wood, -0.4), 0.45)} strokeWidth={1} />
      <path d="M -56 32 Q 0 36 56 30" fill="none" stroke={withAlpha(shade(wood, -0.35), 0.4)} strokeWidth={1} />
      <path d="M -48 40 Q 0 46 46 39" fill="none" stroke={withAlpha(shade(wood, -0.35), 0.4)} strokeWidth={1} />
      {/* inner hull */}
      <path d="M -62 22 L 50 22 Q 62 24 56 32 L 32 42 Q 0 47 -32 42 L -56 32 Q -66 28 -62 22 Z" fill={shade(wood, -0.18)} />
      <path d="M -58 24 Q 0 21 52 24" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.2} />
      {/* gunwale */}
      <path d="M -70 20 L 54 20 Q 72 22 64 36" fill="none" stroke={p.paperDark} strokeWidth={3.4} strokeLinecap="round" />
      {/* thwarts */}
      <rect x={-28} y={20} width={12} height={16} rx={1.6} fill={p.paperDark} stroke={shade(p.paperDark, -0.3)} strokeWidth={0.6} />
      <rect x={6} y={20} width={12} height={16} rx={1.6} fill={p.paperDark} stroke={shade(p.paperDark, -0.3)} strokeWidth={0.6} />
      <rect x={38} y={20} width={10} height={12} rx={1.4} fill={p.paperDark} />
      {/* oarlocks */}
      <path d="M -34 18 L -34 12 M 28 18 L 28 12" stroke={p.inkSecondary} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={-34} cy={11} r={2.6} fill="none" stroke={p.inkSecondary} strokeWidth={1.4} />
      <circle cx={28} cy={11} r={2.6} fill="none" stroke={p.inkSecondary} strokeWidth={1.4} />
      {/* bow rope */}
      <path d="M 64 30 Q 76 34 84 44" fill="none" stroke={p.paperWarm} strokeWidth={1.6} />
      <circle cx={85} cy={46} r={4} fill="none" stroke={p.paperWarm} strokeWidth={1.6} />
      {/* stern coil */}
      <circle cx={-58} cy={16} r={5} fill="none" stroke={p.paperWarm} strokeWidth={1.6} />
      <circle cx={-58} cy={16} r={2} fill="none" stroke={p.paperWarm} strokeWidth={1.2} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const FireEngine: ObjectArt = ({ palette: p }) => {
  const red = p.accentPrimary;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} y={94} rx={94} ry={5} opacity={0.12} />
      {/* wheels */}
      <SpokedWheel p={p} x={-42} y={62} r={24} spokes={12} tire={p.inkPrimary} rim={p.paperDark} />
      <SpokedWheel p={p} x={54} y={64} r={20} spokes={10} tire={p.inkPrimary} rim={p.paperDark} />
      {/* chassis */}
      <rect x={-64} y={44} width={146} height={9} rx={3} fill={p.paperDark} />
      <path d="M -60 47 H 78" stroke={brass} strokeWidth={1.6} opacity={0.8} />
      {/* rear firebox */}
      <Piece d={rectPath(-48, 24, 28, 38, 4)} fill={shade(red, -0.1)} depth={4} />
      <rect x={-60} y={18} width={24} height={4} rx={1.4} fill={brass} />
      {/* boiler */}
      <Piece d={rectPath(-8, 20, 66, 34, 15)} fill={brass} depth={5} />
      <path d="M -36 12 Q -8 4 20 12" fill="none" stroke={withAlpha(shade(brass, 0.4), 0.6)} strokeWidth={2} />
      <path d="M -38 28 Q -8 20 28 28" fill="none" stroke={withAlpha(shade(brass, -0.3), 0.4)} strokeWidth={1.2} />
      {[-28, -12, 4, 20].map((x) => (
        <path key={x} d={`M ${x} 4 L ${x} 36`} stroke={withAlpha(shade(brass, -0.35), 0.5)} strokeWidth={1.6} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={-32 + i * 9} cy={8} r={1.1} fill={withAlpha(shade(brass, -0.5), 0.6)} />
      ))}
      <circle cx={-38} cy={20} r={8} fill={shade(brass, -0.1)} stroke={shade(brass, -0.4)} strokeWidth={1} />
      <circle cx={-38} cy={20} r={3} fill={p.paperDark} />
      {/* smokestack */}
      <path d="M 26 6 L 22 -38 L 34 -38 L 32 6 Z" fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.8} />
      <path d="M 20 -38 L 36 -38 L 38 -46 L 18 -46 Z" fill={shade(p.paperDark, 0.1)} />
      <path d="M 24 -44 H 34" stroke={brass} strokeWidth={1.6} />
      <Smoke p={p} x={26} y={-60} scale={0.8} opacity={0.4} />
      {/* cab */}
      <Piece d={rectPath(56, 8, 30, 38, 4)} fill={red} depth={4} />
      <path d="M 50 -12 L 78 -12 L 76 8 L 52 8 Z" fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={0.9} />
      <rect x={56} y={-8} width={16} height={12} rx={2} fill={p.skyTop} opacity={0.9} />
      <rect x={50} y={-15} width={30} height={4} rx={1.4} fill={p.paperDark} />
      {/* seat */}
      <rect x={44} y={-16} width={20} height={5} rx={2} fill={p.paperDark} />
      {/* bell */}
      <path d="M 42 -16 Q 42 -26 48 -26 Q 54 -26 54 -16 Z" fill={brass} stroke={shade(brass, -0.45)} strokeWidth={0.7} />
      <circle cx={48} cy={-15} r={1.6} fill={p.paperDark} />
      {/* hose reel */}
      <circle cx={-62} cy={28} r={16} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.9} />
      <circle cx={-62} cy={28} r={11} fill="none" stroke={red} strokeWidth={4} />
      <circle cx={-62} cy={28} r={5} fill="none" stroke={red} strokeWidth={3} />
      <circle cx={-62} cy={28} r={2.4} fill={brass} />
      <path d="M -78 40 Q -86 46 -82 52" fill="none" stroke={red} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M -82 52 L -76 56 L -84 58 Z" fill={brass} />
      {/* side ladder */}
      <path d="M -24 -6 L 30 -22 M -24 0 L 30 -16" stroke={p.paperWarm} strokeWidth={2.2} strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => {
        const t = i / 5;
        return <line key={i} x1={-24 + t * 54} y1={-6 - t * 16} x2={-24 + t * 54} y2={-0 - t * 16} stroke={p.paperWarm} strokeWidth={1.6} />;
      })}
      {/* lanterns */}
      <circle cx={-70} cy={16} r={4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.8} />
      <circle cx={72} cy={24} r={4.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.8} />
      <circle cx={72} cy={24} r={2} fill={p.paperBase} />
      {/* front bumper */}
      <rect x={68} y={44} width={16} height={5} rx={2} fill={brass} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const DeliveryVan: ObjectArt = ({ palette: p }) => {
  const body = p.accentSecondary;
  return (
    <g>
      <Ground p={p} y={92} rx={92} ry={5} opacity={0.12} />
      {/* wheels */}
      <SpokedWheel p={p} x={-38} y={62} r={18} spokes={8} tire={p.inkPrimary} rim={p.paperDark} />
      <SpokedWheel p={p} x={56} y={64} r={16} spokes={8} tire={p.inkPrimary} rim={p.paperDark} />
      {/* rear fender */}
      <path d="M -58 56 A 18 18 0 0 1 -18 56" fill="none" stroke={shade(body, -0.25)} strokeWidth={4} />
      <path d="M 38 58 A 16 16 0 0 1 72 58" fill="none" stroke={shade(body, -0.25)} strokeWidth={4} />
      {/* chassis */}
      <rect x={-52} y={42} width={136} height={7} rx={2.6} fill={p.paperDark} />
      <rect x={-64} y={48} width={150} height={3} rx={1.2} fill={p.paperWarm} />
      {/* box body */}
      <Piece d={rectPath(-14, -4, 120, 60, 7)} fill={body} depth={6} />
      <rect x={-74} y={-34} width={120} height={6} rx={2.4} fill={p.paperBase} />
      <path d="M -74 -28 V 24" stroke={withAlpha(shade(body, 0.35), 0.45)} strokeWidth={1.4} />
      <path d="M -72 18 H 44" stroke={p.goldHighlight} strokeWidth={1.8} opacity={0.85} />
      {/* cab */}
      <path d="M 46 -30 L 72 -12 L 72 26 L 46 26 Z" fill={shade(body, 0.04)} stroke={shade(body, -0.35)} strokeWidth={0.9} />
      <path d="M 50 -24 L 68 -10 L 68 4 L 50 4 Z" fill={p.skyTop} stroke={p.paperBase} strokeWidth={1.6} />
      <path d="M 50 -24 L 68 -10" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={1.2} />
      {/* hood */}
      <rect x={80} y={16} width={26} height={20} rx={5} fill={shade(body, -0.04)} stroke={shade(body, -0.4)} strokeWidth={0.9} />
      <path d="M 72 14 H 92" stroke={p.paperBase} strokeWidth={2.2} />
      <rect x={74} y={4} width={10} height={8} rx={2} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.7} />
      <rect x={90} y={34} width={12} height={5} rx={2} fill={p.paperDark} />
      {/* side door */}
      <rect x={6} y={-22} width={30} height={50} rx={3} fill={shade(body, -0.08)} stroke={shade(body, -0.4)} strokeWidth={1} />
      <path d="M 6 2 H 36" stroke={withAlpha(shade(body, -0.45), 0.5)} strokeWidth={0.9} />
      <rect x={28} y={4} width={5} height={9} rx={2} fill={p.goldHighlight} />
      {/* emblem */}
      <circle cx={-42} cy={-4} r={16} fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={1} />
      <circle cx={-42} cy={-4} r={11} fill="none" stroke={p.accentPrimary} strokeWidth={2.4} />
      <path d="M -48 2 L -42 -10 L -36 2 Z" fill={p.accentPrimary} />
      <rect x={-54} y={-2} width={24} height={3} rx={1.5} fill={p.accentPrimary} />
      {/* panel seams */}
      <path d="M -70 8 H -56 M -70 12 H -56" stroke={withAlpha(shade(body, -0.4), 0.35)} strokeWidth={0.9} />
      <path d="M 42 -28 V 24" stroke={withAlpha(shade(body, -0.45), 0.5)} strokeWidth={1} />
      {/* roof rack */}
      <path d="M -64 -38 H 30" stroke={p.paperDark} strokeWidth={2.4} />
      <path d="M -58 -38 V -32 M -30 -38 V -32 M 0 -38 V -32 M 24 -38 V -32" stroke={p.paperDark} strokeWidth={1.8} />
      <Crate p={p} x={-42} y={-46} w={26} h={16} fill={p.paperWarm} />
      <Barrel p={p} x={-6} y={-46} w={18} h={18} fill={p.paperWarm} />
      {/* exhaust */}
      <path d="M -66 44 Q -76 48 -74 56" fill="none" stroke={p.inkSecondary} strokeWidth={2} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Handcart: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  return (
    <g>
      <Ground p={p} y={92} rx={92} ry={5} opacity={0.12} />
      {/* wheel */}
      <SpokedWheel p={p} x={34} y={64} r={22} spokes={10} tire={p.inkPrimary} rim={wood} />
      <circle cx={34} cy={64} r={3.6} fill={p.goldHighlight} />
      <path d="M 26 64 H 42" stroke={p.paperDark} strokeWidth={2.4} />
      {/* legs */}
      <path d="M 66 32 L 72 86 M 60 32 L 66 86" stroke={wood} strokeWidth={3} strokeLinecap="round" />
      <path d="M -16 32 L -12 86 M -22 32 L -18 86" stroke={wood} strokeWidth={3} strokeLinecap="round" />
      {/* bed */}
      <Piece d={rectPath(24, 26, 92, 12, 2.5)} fill={wood} depth={4} />
      <PlankLines p={p} x={24} y={26} w={92} h={12} step={6} fill={wood} />
      <rect x={-22} y={20} width={92} height={4} rx={1.4} fill={p.paperWarm} />
      <rect x={-22} y={30} width={92} height={4} rx={1.4} fill={shade(wood, 0.08)} />
      <path d="M -18 24 V 32 M 2 24 V 32 M 22 24 V 32 M 42 24 V 32 M 62 24 V 32" stroke={withAlpha(shade(wood, -0.4), 0.5)} strokeWidth={1} />
      {/* handles */}
      <path d="M -22 26 L -84 -8" stroke={wood} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M -22 30 L -80 4" stroke={wood} strokeWidth={4.4} strokeLinecap="round" />
      <rect x={-90} y={-12} width={14} height={6} rx={3} fill={p.inkPrimary} transform="rotate(-28 -83 -9)" />
      <rect x={-88} y={1} width={14} height={6} rx={3} fill={p.inkPrimary} transform="rotate(-16 -81 4)" />
      <path d="M -76 -6 L -66 2" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.2} />
      {/* load */}
      <Crate p={p} x={6} y={6} w={32} h={24} fill={p.paperWarm} />
      <Crate p={p} x={40} y={8} w={26} h={20} fill={shade(p.paperWarm, -0.06)} />
      <ellipse cx={64} cy={12} rx={11} ry={8} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <path d="M 54 12 Q 64 3 74 12" fill="none" stroke={p.inkSecondary} strokeWidth={1.3} opacity={0.6} />
      {/* rope */}
      <path d="M -16 22 Q 22 2 70 22" fill="none" stroke={p.paperWarm} strokeWidth={1.8} />
      {/* brace */}
      <path d="M 34 42 L 34 32" stroke={wood} strokeWidth={4} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Stagecoach: ObjectArt = ({ palette: p }) => {
  const coach = p.accentPrimary;
  const trim = p.goldHighlight;
  return (
    <g>
      <Ground p={p} y={94} rx={98} ry={6} opacity={0.12} />
      {/* harness lines */}
      <path d="M -26 -4 L -48 44 M -26 2 L -44 48" stroke={p.paperWarm} strokeWidth={1.8} />
      <path d="M -20 6 L -38 52" stroke={p.paperWarm} strokeWidth={1.6} />
      {/* horses */}
      <Horse p={p} x={-66} y={58} s={0.64} tone={shade(p.paperDark, -0.1)} opacity={0.9} harness={p.accentSecondary} />
      <Horse p={p} x={-58} y={62} s={0.72} tone={p.paperDark} harness={p.accentPrimary} />
      {/* wheels */}
      <SpokedWheel p={p} x={-18} y={64} r={20} spokes={10} tire={p.inkPrimary} rim={p.paperDark} />
      <SpokedWheel p={p} x={46} y={60} r={26} spokes={12} tire={p.inkPrimary} rim={p.paperDark} />
      {/* axles and springs */}
      <line x1={-18} y1={64} x2={-18} y2={40} stroke={p.paperDark} strokeWidth={3.4} />
      <line x1={46} y1={60} x2={46} y2={34} stroke={p.paperDark} strokeWidth={3.6} />
      <path d="M -34 40 Q -18 32 -2 40" fill="none" stroke={p.paperDark} strokeWidth={2.6} />
      <path d="M 30 36 Q 46 28 62 36" fill="none" stroke={p.paperDark} strokeWidth={2.8} />
      {/* coach body */}
      <Piece d={rectPath(18, -4, 84, 50, 5)} fill={coach} depth={6} />
      <rect x={-26} y={16} width={88} height={12} rx={3} fill={shade(coach, -0.18)} />
      <path d="M -26 19 H 62" stroke={trim} strokeWidth={1.8} opacity={0.85} />
      <path d="M -24 30 H 60" stroke={withAlpha(shade(coach, -0.45), 0.5)} strokeWidth={1} />
      {/* windows */}
      <Window p={p} x={0} y={-8} w={22} h={22} glow frame={p.paperBase} mullions={1} />
      <Window p={p} x={30} y={-8} w={22} h={22} glow frame={p.paperBase} mullions={1} />
      {/* curtains */}
      <path d="M -9 -18 Q -4 -8 -9 2" fill="none" stroke={p.accentSecondary} strokeWidth={2.6} />
      <path d="M 39 -18 Q 44 -8 39 2" fill="none" stroke={p.accentSecondary} strokeWidth={2.6} />
      {/* door */}
      <rect x={46} y={-16} width={16} height={38} rx={2} fill={shade(coach, -0.06)} stroke={shade(coach, -0.45)} strokeWidth={0.9} />
      <circle cx={58} cy={2} r={1.8} fill={trim} />
      {/* roof */}
      <rect x={-28} y={-34} width={92} height={7} rx={2.4} fill={p.paperDark} />
      <path d="M -24 -28 H 60" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1} />
      {/* luggage rack */}
      <path d="M -22 -40 H 54" stroke={p.paperDark} strokeWidth={2.2} />
      <path d="M -16 -40 V -34 M 0 -40 V -34 M 18 -40 V -34 M 40 -40 V -34" stroke={p.paperDark} strokeWidth={1.6} />
      <rect x={-16} y={-54} width={30} height={13} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <path d="M -16 -48 H 14" stroke={p.paperDark} strokeWidth={1.2} />
      <rect x={18} y={-51} width={22} height={10} rx={2} fill={shade(p.paperWarm, -0.08)} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <path d="M 18 -46 H 40" stroke={p.paperDark} strokeWidth={1.2} />
      <path d="M 42 -40 Q 50 -52 58 -42" fill="none" stroke={p.paperDark} strokeWidth={2.4} />
      {/* driver seat */}
      <rect x={-40} y={-2} width={22} height={6} rx={2.4} fill={p.paperDark} />
      <path d="M -40 -2 L -44 -10 L -32 -10 L -28 -2" fill="none" stroke={p.paperDark} strokeWidth={2.4} />
      <rect x={-42} y={-14} width={20} height={4} rx={1.6} fill={shade(p.paperDark, 0.12)} />
      {/* front boot */}
      <path d="M -26 -4 L -34 -8 L -34 20 L -26 24 Z" fill={shade(coach, -0.1)} stroke={shade(coach, -0.45)} strokeWidth={0.8} />
      {/* lanterns */}
      <circle cx={-32} cy={28} r={5} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.9} />
      <circle cx={-32} cy={28} r={2.2} fill={p.paperBase} />
      <circle cx={60} cy={26} r={5} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.9} />
      <circle cx={60} cy={26} r={2.2} fill={p.paperBase} />
      {/* trim details */}
      <path d="M -22 -30 L 58 -30" stroke={trim} strokeWidth={1.4} opacity={0.8} />
      <rect x={-24} y={22} width={82} height={2} rx={1} fill={trim} opacity={0.7} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

export const VEHICLES_ART: Record<string, ObjectArt> = {
  'steam-locomotive': SteamLocomotive,
  'hot-air-balloon': HotAirBalloon,
  'horse-carriage': HorseCarriage,
  sailboat: Sailboat,
  steamship: Steamship,
  biplane: Biplane,
  bicycle: Bicycle,
  'tram-car': TramCar,
  'covered-wagon': CoveredWagon,
  'airship-zeppelin': AirshipZeppelin,
  submarine: Submarine,
  'cable-car': CableCar,
  'ox-cart': OxCart,
  rowboat: Rowboat,
  'fire-engine': FireEngine,
  'delivery-van': DeliveryVan,
  handcart: Handcart,
  stagecoach: Stagecoach,
};

/* __MORE__ */
