import React from 'react';
import {
  ClockDial,
  Gauge,
  Ground,
  Piece,
  StarShape,
  archPath,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
} from './kit';
import type { ObjectArt } from './kit';

/* ------------------------------------------------------------------ */
/* Instruments — 18 hand-composed paper-craft objects                  */
/* ------------------------------------------------------------------ */

const circlePath = (x: number, y: number, r: number): string =>
  `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;

/* ------------------------------------------------------------------ */

const PocketWatch: ObjectArt = ({ palette: p }) => {
  const gold = p.goldHighlight;
  const goldDark = shade(gold, -0.34);
  const goldDeep = shade(gold, -0.52);

  const chain = Array.from({ length: 12 }, (_, i) => {
    const t = i / 11;
    const x = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 76 + t * t * 80;
    const y = (1 - t) * (1 - t) * -88 + 2 * (1 - t) * t * -28 + t * t * 40;
    return { x, y, a: -20 + t * 120 };
  });

  return (
    <g>
      <Ground p={p} rx={38} ry={7} y={84} opacity={0.16} />

      {/* chain */}
      <path d="M 10 -88 Q 76 -28 80 40" fill="none" stroke={withAlpha(goldDeep, 0.55)} strokeWidth={2.2} />
      {chain.map((l, i) => (
        <ellipse
          key={i}
          cx={l.x}
          cy={l.y}
          rx={3.8}
          ry={2.2}
          fill={i % 2 === 0 ? gold : shade(gold, 0.16)}
          stroke={goldDark}
          strokeWidth={0.5}
          transform={`rotate(${l.a} ${l.x} ${l.y})`}
        />
      ))}

      {/* bow + crown */}
      <circle cx={0} cy={-82} r={9} fill="none" stroke={goldDark} strokeWidth={5} />
      <circle cx={0} cy={-82} r={9} fill="none" stroke={gold} strokeWidth={2.4} />
      <circle cx={0} cy={-72} r={2.4} fill={goldDark} />
      <rect x={-5} y={-68} width={10} height={12} rx={2} fill={gold} stroke={goldDark} strokeWidth={0.8} />
      <ellipse cx={0} cy={-70} rx={13} ry={7} fill={gold} stroke={goldDark} strokeWidth={1} />
      {Array.from({ length: 9 }, (_, i) => (
        <line
          key={i}
          x1={-11 + i * 2.75}
          y1={-75}
          x2={-11 + i * 2.75}
          y2={-65}
          stroke={goldDeep}
          strokeWidth={0.8}
          opacity={0.75}
        />
      ))}

      {/* case + bezel */}
      <Piece d={circlePath(0, 0, 54)} fill={gold} depth={5} edge={goldDeep} edgeWidth={1.2} />
      <circle cx={0} cy={0} r={49} fill={shade(gold, -0.12)} stroke={goldDeep} strokeWidth={1} />
      <path d="M -38 -38 A 54 54 0 0 1 20 -50" fill="none" stroke={withAlpha(shade(gold, 0.45), 0.75)} strokeWidth={4} strokeLinecap="round" />
      <circle cx={45} cy={24} r={2.2} fill={goldDeep} />

      {/* minute track */}
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i / 60) * Math.PI * 2;
        const long = i % 5 === 0;
        return (
          <line
            key={i}
            x1={Math.cos(a) * (long ? 38 : 41)}
            y1={Math.sin(a) * (long ? 38 : 41)}
            x2={Math.cos(a) * 46}
            y2={Math.sin(a) * 46}
            stroke={p.inkSecondary}
            strokeWidth={long ? 1.2 : 0.55}
            opacity={long ? 0.9 : 0.6}
          />
        );
      })}

      <ClockDial p={p} x={0} y={0} r={38} hands={[10, 2]} face={p.paperBase} ring={p.paperWarm} />
      <line x1={0} y1={0} x2={-16} y2={19} stroke={p.accentPrimary} strokeWidth={1} strokeLinecap="round" />
      <circle cx={0} cy={0} r={2.6} fill={p.inkPrimary} />

      {/* seconds sub-dial */}
      <circle cx={0} cy={23} r={10.5} fill={p.paperWarm} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.8} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * 7} y1={23 + Math.sin(a) * 7} x2={Math.cos(a) * 9} y2={23 + Math.sin(a) * 9} stroke={p.inkSecondary} strokeWidth={0.6} />;
      })}
      <line x1={0} y1={23} x2={5} y2={29} stroke={p.accentPrimary} strokeWidth={1.1} strokeLinecap="round" />

      {/* glass reflection */}
      <path d="M -30 -28 A 38 38 0 0 1 16 -34" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={3} strokeLinecap="round" />
      <path d="M -34 -18 A 38 38 0 0 1 -29 -27" fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Compass: ObjectArt = ({ palette: p }) => {
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.34);
  const face = mix(p.paperWarm, p.paperBase, 0.5);

  return (
    <g>
      <Ground p={p} rx={52} ry={8} y={82} opacity={0.17} />

      {/* hanging lug */}
      <circle cx={0} cy={-76} r={7} fill="none" stroke={brassDark} strokeWidth={3.4} />
      <rect x={-8} y={-70} width={16} height={11} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.8} />
      <circle cx={0} cy={-64} r={2} fill={brassDark} />

      {/* case */}
      <Piece d={circlePath(0, 0, 58)} fill={brass} depth={5} edge={brassDark} edgeWidth={1.2} />
      <circle cx={0} cy={0} r={53} fill={shade(brass, -0.22)} stroke={brassDark} strokeWidth={1} />
      <circle cx={0} cy={0} r={49} fill={face} stroke={withAlpha(p.inkSecondary, 0.45)} strokeWidth={0.9} />
      <path d="M -41 -38 A 56 56 0 0 1 24 -50" fill="none" stroke={withAlpha(shade(brass, 0.5), 0.7)} strokeWidth={3.4} strokeLinecap="round" />

      {/* degree ring */}
      {Array.from({ length: 72 }, (_, i) => {
        const a = (i / 72) * Math.PI * 2;
        const long = i % 6 === 0;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 43}
            y1={Math.sin(a) * 43}
            x2={Math.cos(a) * (long ? 48 : 46)}
            y2={Math.sin(a) * (long ? 48 : 46)}
            stroke={p.inkSecondary}
            strokeWidth={long ? 1.4 : 0.6}
            opacity={0.8}
          />
        );
      })}

      {/* rose */}
      <StarShape p={p} x={0} y={0} r={36} points={8} fill={mix(brass, p.paperWarm, 0.5)} />
      <StarShape p={p} x={0} y={0} r={24} points={8} fill={mix(brass, p.paperBase, 0.35)} />
      <circle cx={0} cy={0} r={13} fill={face} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.8} />

      {/* diagonal direction pins */}
      {[45, 135, 225, 315].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return <circle key={deg} cx={Math.cos(a) * 29} cy={Math.sin(a) * 29} r={1.8} fill={brassDark} />;
      })}

      {/* needle */}
      <g transform="rotate(-27 0 0)">
        <path d={polyPath([[0, -33], [7.5, -4], [0, 0]])} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.6} />
        <path d={polyPath([[0, -33], [-7.5, -4], [0, 0]])} fill={shade(p.accentPrimary, 0.18)} opacity={0.85} />
        <path d={polyPath([[0, 29], [6.5, 4], [0, 0]])} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.35)} strokeWidth={0.6} />
        <path d={polyPath([[0, 29], [-6.5, 4], [0, 0]])} fill={shade(p.accentSecondary, 0.18)} opacity={0.85} />
      </g>
      <circle cx={0} cy={0} r={6} fill={brass} stroke={brassDark} strokeWidth={1} />
      <circle cx={0} cy={0} r={3.2} fill={shade(brass, -0.2)} stroke={brassDark} strokeWidth={0.6} />
      <line x1={-2.4} y1={0} x2={2.4} y2={0} stroke={brassDark} strokeWidth={0.8} />

      {/* glass highlights */}
      <path d="M -32 -30 A 42 42 0 0 1 12 -42" fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={3} strokeLinecap="round" />
      <path d="M 16 36 A 42 42 0 0 1 37 12" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.6} strokeLinecap="round" />

      {/* side hinge + screws */}
      <rect x={55} y={-4} width={9} height={8} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.8} />
      <circle cx={-35} cy={35} r={2} fill={brassDark} />
      <circle cx={35} cy={35} r={2} fill={brassDark} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Sextant: ObjectArt = ({ palette: p }) => {
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.35);
  const wood = p.paperDark;
  const steel = p.accentSecondary;

  const A: [number, number] = [0, -62];
  const P0: [number, number] = [-74, 20];
  const P1: [number, number] = [0, 58];
  const P2: [number, number] = [74, 12];

  const ticks = Array.from({ length: 37 }, (_, i) => {
    const t = i / 36;
    const u = 1 - t;
    const x = u * u * P0[0] + 2 * u * t * P1[0] + t * t * P2[0];
    const y = u * u * P0[1] + 2 * u * t * P1[1] + t * t * P2[1];
    const dx = 2 * u * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]);
    const dy = 2 * u * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]);
    const len = Math.hypot(dx, dy);
    const nx = -dy / len;
    const ny = dx / len;
    const long = i % 5 === 0;
    return { x, y, nx, ny, long };
  });

  return (
    <g>
      <Ground p={p} rx={62} ry={7} y={80} opacity={0.16} />

      {/* frame arms */}
      <path d={`M ${A[0]} ${A[1]} L ${P0[0]} ${P0[1]}`} stroke={brassDark} strokeWidth={13} strokeLinecap="round" />
      <path d={`M ${A[0]} ${A[1]} L ${P2[0]} ${P2[1]}`} stroke={brassDark} strokeWidth={13} strokeLinecap="round" />
      <path d={`M ${A[0]} ${A[1]} L ${P0[0]} ${P0[1]}`} stroke={brass} strokeWidth={9} strokeLinecap="round" />
      <path d={`M ${A[0]} ${A[1]} L ${P2[0]} ${P2[1]}`} stroke={brass} strokeWidth={9} strokeLinecap="round" />
      <path d={`M ${A[0]} ${A[1]} L ${P0[0]} ${P0[1]}`} stroke={withAlpha(shade(brass, 0.4), 0.5)} strokeWidth={2} strokeLinecap="round" />
      <path d={`M ${A[0]} ${A[1]} L ${P2[0]} ${P2[1]}`} stroke={withAlpha(shade(brass, 0.4), 0.45)} strokeWidth={2} strokeLinecap="round" />

      {/* graduated arc */}
      <path d={`M ${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1] + 3} ${P2[0]} ${P2[1]}`} fill="none" stroke={brassDark} strokeWidth={12} />
      <path d={`M ${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1] + 3} ${P2[0]} ${P2[1]}`} fill="none" stroke={brass} strokeWidth={9} />
      <path d={`M ${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1] + 3} ${P2[0]} ${P2[1]}`} fill="none" stroke={withAlpha(shade(brass, 0.35), 0.45)} strokeWidth={1.6} />
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x - t.nx * 4}
          y1={t.y - t.ny * 4}
          x2={t.x + t.nx * (t.long ? 8 : 5)}
          y2={t.y + t.ny * (t.long ? 8 : 5)}
          stroke={p.inkPrimary}
          strokeWidth={t.long ? 1.2 : 0.55}
          opacity={0.85}
        />
      ))}

      {/* index arm + clamp */}
      <path d={`M ${A[0]} ${A[1] + 3} L 26 44`} stroke={shade(brass, 0.12)} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${A[0]} ${A[1] + 3} L 26 44`} stroke={withAlpha(p.inkPrimary, 0.35)} strokeWidth={1.4} strokeLinecap="round" />
      <rect x={22} y={40} width={13} height={12} rx={2.5} fill={shade(brass, -0.18)} stroke={brassDark} strokeWidth={0.8} />
      <circle cx={28.5} cy={46} r={3.2} fill={brass} stroke={brassDark} strokeWidth={0.6} />
      <circle cx={A[0]} cy={A[1]} r={8} fill={brass} stroke={brassDark} strokeWidth={1.2} />
      <circle cx={A[0]} cy={A[1]} r={3} fill={shade(brass, -0.3)} />

      {/* mirrors */}
      <g transform="rotate(-42 -4 -42)">
        <rect x={-14} y={-53} width={20} height={24} rx={2} fill={brass} stroke={brassDark} strokeWidth={1} />
        <rect x={-10.5} y={-49.5} width={13} height={17} fill={p.skyTop} stroke={withAlpha(p.inkPrimary, 0.5)} strokeWidth={0.7} />
        <path d="M -9 -48 L 1 -30" stroke={withAlpha(p.paperBase, 0.85)} strokeWidth={2} />
      </g>
      <g transform="rotate(28 24 -18)">
        <rect x={16} y={-28} width={17} height={20} rx={2} fill={brass} stroke={brassDark} strokeWidth={1} />
        <rect x={19} y={-24.5} width={11} height={13} fill={p.skyTop} stroke={withAlpha(p.inkPrimary, 0.5)} strokeWidth={0.7} />
        <path d="M 20 -23 L 28 -12" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={1.6} />
      </g>

      {/* telescope */}
      <path d="M -66 -50 L -14 -46" stroke={brassDark} strokeWidth={13} strokeLinecap="butt" />
      <path d="M -66 -50 L -14 -46" stroke={brass} strokeWidth={10} strokeLinecap="butt" />
      <path d="M -66 -53.5 L -14 -49.5" stroke={withAlpha(shade(brass, 0.35), 0.55)} strokeWidth={2} />
      <rect x={-70} y={-56} width={5} height={13} rx={1.5} fill={shade(brass, -0.15)} stroke={brassDark} strokeWidth={0.7} />
      <rect x={-20} y={-54} width={5} height={13} rx={1.5} fill={shade(brass, -0.1)} stroke={brassDark} strokeWidth={0.7} />
      <ellipse cx={-70} cy={-49.5} rx={2.6} ry={6} fill={steel} stroke={shade(steel, -0.4)} strokeWidth={0.6} />
      <rect x={-40} y={-48} width={4} height={11} fill={brassDark} opacity={0.65} />
      <path d="M -22 -46 L -16 -53" stroke={brassDark} strokeWidth={3} strokeLinecap="round" />

      {/* handle */}
      <g transform="rotate(58 -18 2)">
        <rect x={-25} y={-3} width={30} height={9} rx={4.5} fill={wood} stroke={shade(wood, -0.4)} strokeWidth={0.8} />
        <path d="M -20 0 H 1" stroke={withAlpha(shade(wood, 0.32), 0.5)} strokeWidth={1.2} />
        <circle cx={-25} cy={1.5} r={5} fill={brass} stroke={brassDark} strokeWidth={0.7} />
      </g>

      {/* frame screws */}
      <circle cx={-37} cy={-21} r={2.6} fill={brass} stroke={brassDark} strokeWidth={0.6} />
      <circle cx={37} cy={-25} r={2.6} fill={brass} stroke={brassDark} strokeWidth={0.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Microscope: ObjectArt = ({ palette: p }) => {
  const metal = p.inkSecondary;
  const dark = shade(metal, -0.32);
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.36);

  return (
    <g>
      <Ground p={p} rx={50} ry={8} y={88} opacity={0.17} />

      {/* base */}
      <Piece d={rectPath(4, 78, 114, 18, 9)} fill={metal} depth={4} edge={dark} />
      <rect x={-38} y={70} width={84} height={7} rx={3.5} fill={shade(metal, 0.14)} stroke={dark} strokeWidth={0.7} />
      <circle cx={-30} cy={80} r={2.6} fill={brass} stroke={brassDark} strokeWidth={0.5} />
      <circle cx={38} cy={80} r={2.6} fill={brass} stroke={brassDark} strokeWidth={0.5} />
      <path d="M -36 74 Q 4 71 40 74" fill="none" stroke={withAlpha(p.paperBase, 0.25)} strokeWidth={1.2} />

      {/* curved arm */}
      <Piece
        d="M 28 69 L 48 66 L 53 -6 Q 54 -34 27 -43 L 19 -33 Q 38 -28 38 -6 L 35 60 Z"
        fill={metal}
        depth={4}
        edge={dark}
      />
      <path d="M 42 62 L 46 -6 Q 47 -27 31 -37" fill="none" stroke={withAlpha(shade(metal, 0.35), 0.5)} strokeWidth={2.2} />
      <path d="M 33 60 L 33 -4" fill="none" stroke={withAlpha(p.inkPrimary, 0.3)} strokeWidth={1} />

      {/* stage */}
      <Piece d={rectPath(2, 30, 96, 9, 4)} fill={shade(metal, 0.08)} depth={3} edge={dark} />
      <rect x={-40} y={27} width={80} height={2.4} rx={1.2} fill={withAlpha(shade(metal, 0.35), 0.6)} />
      <ellipse cx={2} cy={30} rx={12} ry={3.2} fill={p.inkPrimary} opacity={0.85} />
      <rect x={-25} y={24} width={15} height={4} rx={1.5} fill={brass} stroke={brassDark} strokeWidth={0.6} />
      <rect x={21} y={24} width={13} height={4} rx={1.5} fill={brass} stroke={brassDark} strokeWidth={0.6} />

      {/* substage + mirror */}
      <rect x={-1.6} y={34} width={3.2} height={10} fill={dark} />
      <g transform="rotate(-26 2 54)">
        <ellipse cx={2} cy={54} rx={24} ry={13} fill={metal} stroke={dark} strokeWidth={1.2} />
        <ellipse cx={2} cy={54} rx={20} ry={10} fill={p.skyTop} stroke={withAlpha(p.inkPrimary, 0.45)} strokeWidth={0.8} />
        <path d="M -10 49 Q 1 44 12 49" fill="none" stroke={withAlpha(p.paperBase, 0.85)} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M -13 58 Q 0 54 14 58" fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={1.2} />
      </g>

      {/* body tube */}
      <g transform="rotate(-9 4 0)">
        <rect x={-9} y={-47} width={25} height={64} rx={4} fill={metal} stroke={dark} strokeWidth={1} />
        <rect x={-9} y={-47} width={7} height={64} fill={withAlpha(shade(metal, 0.35), 0.35)} />
        <rect x={-10.5} y={-44} width={28} height={6} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.7} />
        <rect x={-10.5} y={8} width={28} height={5} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.7} />

        {/* focus rack */}
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={-12} y={-14 + i * 4.4} width={4} height={2.4} rx={0.6} fill={shade(metal, -0.15)} />
        ))}

        {/* focus knobs */}
        <circle cx={25} cy={-4} r={12} fill={brass} stroke={brassDark} strokeWidth={1.2} />
        <circle cx={25} cy={-4} r={7} fill={shade(brass, 0.16)} stroke={brassDark} strokeWidth={0.8} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={25 + Math.cos(a) * 8} y1={-4 + Math.sin(a) * 8} x2={25 + Math.cos(a) * 11} y2={-4 + Math.sin(a) * 11} stroke={brassDark} strokeWidth={0.7} />;
        })}
        <circle cx={25} cy={-4} r={2.4} fill={brassDark} />
        <circle cx={25} cy={15} r={8} fill={brass} stroke={brassDark} strokeWidth={1} />
        <circle cx={25} cy={15} r={4.5} fill={shade(brass, 0.1)} stroke={brassDark} strokeWidth={0.7} />

        {/* eyepiece */}
        <rect x={-4} y={-58} width={14} height={12} fill={shade(metal, 0.08)} stroke={dark} strokeWidth={0.8} />
        <path d={polyPath([[-9, -68], [15, -68], [10, -57], [-4, -57]])} fill={brass} stroke={brassDark} strokeWidth={0.8} />
        <ellipse cx={3} cy={-68} rx={12} ry={4.2} fill={shade(brass, -0.1)} stroke={brassDark} strokeWidth={0.8} />
        <ellipse cx={3} cy={-68} rx={8} ry={2.4} fill={p.inkPrimary} opacity={0.8} />
        <path d="M -6 -64 Q 3 -67 12 -64" fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={1.4} />

        {/* objective turret */}
        <ellipse cx={4} cy={17} rx={15} ry={5} fill={shade(metal, 0.1)} stroke={dark} strokeWidth={0.8} />
        <rect x={0} y={21} width={10} height={13} rx={2} fill={metal} stroke={dark} strokeWidth={0.7} />
        <rect x={-8} y={22} width={8} height={10} rx={2} fill={shade(metal, -0.06)} stroke={dark} strokeWidth={0.7} />
        <rect x={12} y={22} width={8} height={10} rx={2} fill={shade(metal, -0.06)} stroke={dark} strokeWidth={0.7} />
        <rect x={-0.5} y={33} width={11} height={3} rx={1.2} fill={brass} stroke={brassDark} strokeWidth={0.5} />
        <rect x={-8.5} y={31} width={9} height={2.4} rx={1} fill={brass} stroke={brassDark} strokeWidth={0.5} />
        <rect x={11.5} y={31} width={9} height={2.4} rx={1} fill={brass} stroke={brassDark} strokeWidth={0.5} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Telescope: ObjectArt = ({ palette: p }) => {
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.38);
  const wood = p.paperDark;
  const woodDark = shade(wood, -0.35);

  return (
    <g>
      <Ground p={p} rx={58} ry={8} y={92} opacity={0.17} />

      {/* tripod */}
      <path d="M -4 24 L -48 88" stroke={woodDark} strokeWidth={8} strokeLinecap="round" />
      <path d="M -4 24 L -48 88" stroke={wood} strokeWidth={5} strokeLinecap="round" />
      <path d="M 12 24 L 56 86" stroke={woodDark} strokeWidth={8} strokeLinecap="round" />
      <path d="M 12 24 L 56 86" stroke={wood} strokeWidth={5} strokeLinecap="round" />
      <path d="M 4 24 L 6 96" stroke={woodDark} strokeWidth={9} strokeLinecap="round" />
      <path d="M 4 24 L 6 96" stroke={shade(wood, 0.04)} strokeWidth={5.5} strokeLinecap="round" />
      <rect x={-53} y={84} width={10} height={7} rx={2} fill={brassDark} />
      <rect x={51} y={82} width={10} height={7} rx={2} fill={brassDark} />
      <rect x={1} y={92} width={10} height={7} rx={2} fill={brassDark} />

      {/* tube */}
      <g transform="translate(4 -10) rotate(-24)">
        <rect x={-52} y={-14} width={104} height={28} rx={6} fill={brass} stroke={brassDark} strokeWidth={1.2} />
        <rect x={-52} y={-14} width={104} height={8} fill={withAlpha(shade(brass, 0.4), 0.5)} />
        <rect x={-52} y={7} width={104} height={7} fill={withAlpha(shade(brass, -0.35), 0.35)} />
        <path d="M -48 -2 H 48" stroke={withAlpha(shade(brass, 0.5), 0.4)} strokeWidth={1.4} />

        {/* bands */}
        {[-36, -12, 20, 44].map((x) => (
          <g key={x}>
            <rect x={x - 3} y={-15} width={6} height={30} rx={1.5} fill={shade(brass, 0.12)} stroke={brassDark} strokeWidth={0.6} />
            {Array.from({ length: 7 }, (_, i) => (
              <line key={i} x1={x - 2.2} y1={-12 + i * 4} x2={x + 2.2} y2={-12 + i * 4} stroke={brassDark} strokeWidth={0.5} opacity={0.65} />
            ))}
          </g>
        ))}

        {/* objective barrel */}
        <rect x={50} y={-16} width={22} height={32} rx={3} fill={shade(brass, -0.06)} stroke={brassDark} strokeWidth={0.9} />
        <rect x={70} y={-19} width={7} height={38} rx={2.5} fill={shade(brass, -0.16)} stroke={brassDark} strokeWidth={0.9} />
        <line x1={73.5} y1={-18} x2={73.5} y2={18} stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={2} />
        <rect x={50} y={-11} width={20} height={3} fill={withAlpha(shade(brass, 0.45), 0.55)} />

        {/* eyepiece */}
        <rect x={-58} y={-9} width={10} height={18} rx={2} fill={shade(brass, -0.18)} stroke={brassDark} strokeWidth={0.8} />
        <path d={polyPath([[-72, -8], [-58, -10], [-58, 10], [-72, 8]])} fill={brass} stroke={brassDark} strokeWidth={0.8} />
        <rect x={-73} y={-8} width={3} height={16} rx={1} fill={shade(brass, -0.3)} />
        <ellipse cx={-73} cy={0} rx={2} ry={7.5} fill={p.inkPrimary} opacity={0.7} />

        {/* finder scope */}
        <rect x={-10} y={-27} width={52} height={8} rx={4} fill={shade(brass, -0.07)} stroke={brassDark} strokeWidth={0.7} />
        <rect x={12} y={-28} width={4} height={10} rx={1} fill={brassDark} />
        <rect x={34} y={-28} width={4} height={10} rx={1} fill={brassDark} />
        <line x1={-6} y1={-25.5} x2={38} y2={-25.5} stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.2} />

        {/* focus knob */}
        <circle cx={-36} cy={17} r={6.5} fill={brass} stroke={brassDark} strokeWidth={0.9} />
        <circle cx={-36} cy={17} r={3} fill={shade(brass, -0.15)} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <line key={i} x1={-36 + Math.cos(a) * 3.5} y1={17 + Math.sin(a) * 3.5} x2={-36 + Math.cos(a) * 6} y2={17 + Math.sin(a) * 6} stroke={brassDark} strokeWidth={0.5} />;
        })}
      </g>

      {/* mount */}
      <rect x={-8} y={16} width={24} height={15} rx={3} fill={brass} stroke={brassDark} strokeWidth={1} />
      <rect x={-8} y={16} width={24} height={5} fill={withAlpha(shade(brass, 0.4), 0.5)} />
      <circle cx={4} cy={24} r={4.5} fill={shade(brass, -0.2)} stroke={brassDark} strokeWidth={0.8} />
      <circle cx={4} cy={24} r={1.5} fill={p.inkPrimary} opacity={0.7} />
      <ellipse cx={4} cy={-12} rx={17} ry={11} fill="none" stroke={brass} strokeWidth={4} transform="rotate(-24 4 -12)" />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Barometer: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const woodLight = shade(wood, 0.16);
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.38);

  return (
    <g>
      <Ground p={p} rx={48} ry={7} y={88} opacity={0.16} />

      {/* shield board */}
      <Piece
        d="M -52 72 L -52 -40 Q -52 -78 0 -78 Q 52 -78 52 -40 L 52 72 Q 52 80 44 80 L -44 80 Q -52 80 -52 72 Z"
        fill={wood}
        depth={5}
        edge={shade(wood, -0.45)}
      />
      <path d="M -46 70 L -46 -38 Q -46 -70 0 -70 Q 46 -70 46 -38 L 46 70 Q 46 74 42 74 L -42 74 Q -46 74 -46 70 Z" fill="none" stroke={withAlpha(woodLight, 0.75)} strokeWidth={1.6} />
      {[-36, -18, 4, 26, 48, 64].map((yy, i) => (
        <path
          key={yy}
          d={`M -44 ${yy} Q -10 ${yy - 5 + (i % 2) * 8} 44 ${yy + 2}`}
          fill="none"
          stroke={withAlpha(shade(wood, i % 2 === 0 ? 0.18 : -0.28), 0.35)}
          strokeWidth={1.3}
        />
      ))}
      {[
        [-42, -64],
        [42, -64],
        [-42, 68],
        [42, 68],
      ].map(([sx, sy]) => (
        <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r={2.4} fill={brass} stroke={brassDark} strokeWidth={0.6} />
      ))}

      {/* hanging ring */}
      <rect x={-4} y={-84} width={8} height={8} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.7} />
      <circle cx={0} cy={-91} r={7} fill="none" stroke={brassDark} strokeWidth={3.2} />
      <circle cx={0} cy={-91} r={7} fill="none" stroke={brass} strokeWidth={1.5} />

      {/* dial */}
      <circle cx={0} cy={-22} r={47} fill={shade(wood, 0.1)} stroke={shade(wood, -0.4)} strokeWidth={1.2} />
      <Gauge p={p} x={0} y={-22} r={42} value={0.58} face={p.paperBase} />
      <line x1={0} y1={-22} x2={-19} y2={-41} stroke={p.accentPrimary} strokeWidth={1.4} strokeLinecap="round" />
      <circle cx={0} cy={-22} r={4} fill={brass} stroke={brassDark} strokeWidth={0.8} />

      {/* bezel screws */}
      {[-135, -45, 45, 135].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return <circle key={deg} cx={Math.cos(a) * 44.5} cy={-22 + Math.sin(a) * 44.5} r={1.8} fill={brass} stroke={brassDark} strokeWidth={0.4} />;
      })}

      {/* glass reflection */}
      <path d="M -30 -50 A 42 42 0 0 1 12 -60" fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={3} strokeLinecap="round" />

      {/* thermometer */}
      <rect x={-12} y={34} width={24} height={44} rx={4} fill={brass} stroke={brassDark} strokeWidth={1} />
      <rect x={-8} y={38} width={16} height={36} rx={5} fill={mix(p.skyTop, p.paperBase, 0.55)} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.6} />
      <circle cx={0} cy={68} r={7} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.35)} strokeWidth={0.7} />
      <circle cx={-2} cy={66} r={2} fill={withAlpha(p.paperBase, 0.65)} />
      <rect x={-2.4} y={44} width={4.8} height={22} rx={2.4} fill={p.accentPrimary} />
      <rect x={-2.4} y={44} width={1.8} height={22} fill={withAlpha(p.paperBase, 0.35)} />
      {Array.from({ length: 11 }, (_, i) => {
        const yy = 42 + i * 3.3;
        const long = i % 2 === 0;
        return (
          <g key={i}>
            <line x1={-7.6} y1={yy} x2={-7.6 + (long ? 3 : 1.8)} y2={yy} stroke={p.inkSecondary} strokeWidth={0.6} />
            <line x1={7.6} y1={yy} x2={7.6 - (long ? 3 : 1.8)} y2={yy} stroke={p.inkSecondary} strokeWidth={0.6} />
          </g>
        );
      })}
      <rect x={-12} y={34} width={24} height={3} fill={withAlpha(shade(brass, 0.45), 0.6)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Gramophone: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const woodLight = shade(wood, 0.18);
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.38);

  return (
    <g>
      <Ground p={p} rx={62} ry={8} y={88} opacity={0.18} />

      {/* cabinet */}
      <Piece d={polyPath([[-58, 30], [58, 30], [66, 40], [66, 82], [-66, 82], [-66, 40]])} fill={wood} depth={5} edge={shade(wood, -0.45)} />
      <rect x={-52} y={46} width={104} height={30} rx={2} fill={shade(wood, 0.08)} stroke={withAlpha(woodLight, 0.8)} strokeWidth={1.2} />
      <rect x={-44} y={51} width={88} height={20} rx={1.5} fill={shade(wood, -0.06)} stroke={withAlpha(woodLight, 0.5)} strokeWidth={0.8} />
      <rect x={-66} y={76} width={132} height={6} fill={shade(wood, -0.16)} />
      <rect x={-58} y={30} width={116} height={3} fill={withAlpha(woodLight, 0.85)} />
      {[
        [-58, 36],
        [58, 36],
        [-58, 72],
        [58, 72],
      ].map(([sx, sy]) => (
        <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r={2.3} fill={brass} stroke={brassDark} strokeWidth={0.5} />
      ))}

      {/* platter + record */}
      <ellipse cx={-2} cy={26} rx={48} ry={15} fill={brassDark} />
      <ellipse cx={-2} cy={24} rx={47} ry={14} fill={brass} stroke={brassDark} strokeWidth={0.8} />
      <ellipse cx={-2} cy={23} rx={42} ry={11.5} fill={p.inkPrimary} stroke={shade(p.inkPrimary, 0.3)} strokeWidth={0.8} />
      {[36, 29, 22, 15].map((rx) => (
        <ellipse key={rx} cx={-2} cy={23} rx={rx} ry={rx * 0.274} fill="none" stroke={withAlpha(p.paperBase, 0.2)} strokeWidth={0.7} />
      ))}
      <ellipse cx={-2} cy={23} rx={11} ry={3.2} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.35)} strokeWidth={0.6} />
      <circle cx={-2} cy={23} r={2.6} fill={brass} stroke={brassDark} strokeWidth={0.5} />
      <path d="M 18 20 A 34 9 0 0 0 4 14" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1} />

      {/* crank */}
      <circle cx={58} cy={61} r={5} fill={brass} stroke={brassDark} strokeWidth={0.8} />
      <line x1={58} y1={61} x2={73} y2={70} stroke={brassDark} strokeWidth={3.4} strokeLinecap="round" />
      <line x1={73} y1={70} x2={78} y2={76} stroke={wood} strokeWidth={6} strokeLinecap="round" />
      <circle cx={79} cy={78} r={3.6} fill={wood} stroke={shade(wood, -0.4)} strokeWidth={0.7} />

      {/* tone arm */}
      <path d="M 6 17 C 26 12 38 6 40 -8" fill="none" stroke={brassDark} strokeWidth={6} strokeLinecap="round" />
      <path d="M 6 17 C 26 12 38 6 40 -8" fill="none" stroke={brass} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={7} cy={17} r={4} fill={brass} stroke={brassDark} strokeWidth={0.7} />
      <rect x={30} y={0} width={13} height={8} rx={2.5} fill={shade(brass, -0.1)} stroke={brassDark} strokeWidth={0.7} transform="rotate(36 36 4)" />
      <circle cx={40} cy={-8} r={4.5} fill={shade(brass, -0.16)} stroke={brassDark} strokeWidth={0.7} />

      {/* horn */}
      <g transform="translate(40 -10) rotate(205)">
        <Piece d="M 0 -6 C 30 -8 52 -24 77 -33 L 77 33 C 52 24 30 8 0 6 Z" fill={brass} depth={4} edge={brassDark} />
        <path d="M 4 -5 C 32 -7 50 -20 70 -28" fill="none" stroke={withAlpha(shade(brass, 0.45), 0.6)} strokeWidth={2.4} />
        {[10, 20, 30, 42].map((xx) => (
          <ellipse key={xx} cx={xx} cy={0} rx={1.6} ry={6 + xx * 0.24} fill="none" stroke={withAlpha(brassDark, 0.55)} strokeWidth={0.9} />
        ))}
        <ellipse cx={78} cy={0} rx={22} ry={35} fill={shade(brass, -0.12)} stroke={brassDark} strokeWidth={1.4} />
        <ellipse cx={78} cy={0} rx={16} ry={27} fill={shade(brass, -0.32)} stroke={withAlpha(brassDark, 0.7)} strokeWidth={1} />
        <ellipse cx={78} cy={0} rx={9.5} ry={18} fill={p.inkPrimary} opacity={0.78} />
        <ellipse cx={76} cy={-3} rx={5} ry={10} fill={withAlpha(p.inkPrimary, 0.5)} />
        <path d="M 66 -30 A 34 34 0 0 1 66 30" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={2} />
        <circle cx={0} cy={0} r={8.5} fill={shade(brass, -0.1)} stroke={brassDark} strokeWidth={1} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const TuningFork: ObjectArt = ({ palette: p }) => {
  const metal = p.goldHighlight;
  const metalDark = shade(metal, -0.38);
  const wood = p.paperDark;

  return (
    <g>
      <Ground p={p} rx={30} ry={6} y={86} opacity={0.16} />

      {/* vibration arcs */}
      {[-1, 1].map((dir) => (
        <g key={dir}>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${dir * (33 + i * 6)} -62 Q ${dir * (44 + i * 7)} -46 ${dir * (36 + i * 6)} -28`}
              fill="none"
              stroke={withAlpha(p.accentSecondary, 0.5 - i * 0.12)}
              strokeWidth={1.7 - i * 0.25}
              strokeLinecap="round"
            />
          ))}
        </g>
      ))}

      {/* fork */}
      <path
        d="M -22 -72 L -22 7 Q -22 31 0 31 Q 22 31 22 7 L 22 -72"
        fill="none"
        stroke={metalDark}
        strokeWidth={17}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -22 -73 L -22 7 Q -22 30 0 30 Q 22 30 22 7 L 22 -73"
        fill="none"
        stroke={metal}
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -24 -70 L -24 6 Q -24 27 -1 27"
        fill="none"
        stroke={withAlpha(shade(metal, 0.5), 0.55)}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path d="M -18 -68 L -18 6 Q -18 24 -1 24" fill="none" stroke={withAlpha(p.inkPrimary, 0.22)} strokeWidth={1.2} />
      <circle cx={-22} cy={-73} r={7} fill={metal} stroke={metalDark} strokeWidth={1} />
      <circle cx={22} cy={-73} r={7} fill={metal} stroke={metalDark} strokeWidth={1} />
      <circle cx={-24} cy={-75} r={2} fill={withAlpha(p.paperBase, 0.55)} />
      <circle cx={20} cy={-75} r={2} fill={withAlpha(p.paperBase, 0.45)} />

      {/* stem + collar */}
      <rect x={-6} y={30} width={12} height={18} fill={metal} stroke={metalDark} strokeWidth={0.8} />
      <rect x={-9} y={30} width={18} height={4} rx={1.5} fill={shade(metal, -0.12)} stroke={metalDark} strokeWidth={0.6} />
      <rect x={-7} y={45} width={14} height={4} rx={1.5} fill={shade(metal, -0.18)} stroke={metalDark} strokeWidth={0.6} />
      <line x1={-3} y1={36} x2={-3} y2={43} stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={1} />

      {/* wooden handle */}
      <ellipse cx={0} cy={62} rx={16} ry={15} fill={wood} stroke={shade(wood, -0.45)} strokeWidth={1} />
      <ellipse cx={-4} cy={58} rx={6} ry={5} fill={withAlpha(shade(wood, 0.28), 0.5)} />
      <path d="M -9 58 Q 0 55 9 60" fill="none" stroke={withAlpha(shade(wood, 0.3), 0.4)} strokeWidth={1.2} />
      <path d="M -11 66 Q 0 70 10 64" fill="none" stroke={withAlpha(shade(wood, -0.4), 0.45)} strokeWidth={1.2} />
      <rect x={-7} y={47} width={14} height={7} rx={3} fill={shade(wood, -0.12)} stroke={shade(wood, -0.4)} strokeWidth={0.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Thermometer: ObjectArt = ({ palette: p }) => {
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.4);
  const glass = mix(p.skyTop, p.paperBase, 0.55);

  return (
    <g>
      <Ground p={p} rx={30} ry={6} y={86} opacity={0.15} />

      {/* hanging ring */}
      <circle cx={0} cy={-89} r={6} fill="none" stroke={brassDark} strokeWidth={3} />
      <rect x={-3.5} y={-83} width={7} height={7} fill={brass} stroke={brassDark} strokeWidth={0.6} />

      {/* backplate */}
      <Piece d={rectPath(0, 0, 48, 150, 9)} fill={p.paperBase} depth={4} edge={withAlpha(p.inkSecondary, 0.55)} />
      <rect x={-20} y={-69} width={40} height={138} rx={6} fill="none" stroke={brass} strokeWidth={2.6} />
      <rect x={-16.5} y={-65.5} width={33} height={131} rx={4} fill={withAlpha(glass, 0.55)} stroke={withAlpha(p.inkSecondary, 0.25)} strokeWidth={0.6} />

      {/* glass tube + capillary */}
      <rect x={-8} y={-62} width={16} height={116} rx={8} fill={withAlpha(p.paperBase, 0.6)} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.8} />
      <rect x={-3.5} y={-54} width={7} height={108} rx={3.5} fill={p.paperBase} />
      <rect x={-2.6} y={-54} width={2.2} height={108} fill={withAlpha(p.paperBase, 0.8)} />

      {/* mercury */}
      <rect x={-3} y={-16} width={6} height={72} rx={3} fill={p.accentPrimary} />
      <rect x={-2.4} y={-16} width={2} height={72} fill={withAlpha(p.paperBase, 0.35)} />
      <circle cx={0} cy={62} r={13.5} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={1} />
      <circle cx={-4} cy={57} r={3.4} fill={withAlpha(p.paperBase, 0.5)} />
      <path d="M -6 68 Q 0 73 6 68" fill="none" stroke={withAlpha(shade(p.accentPrimary, 0.45), 0.65)} strokeWidth={1.5} />

      {/* scale */}
      {Array.from({ length: 25 }, (_, i) => {
        const yy = -52 + i * 4.6;
        const long = i % 4 === 0;
        return (
          <g key={i}>
            <line x1={-13} y1={yy} x2={-13 + (long ? 5 : 2.6)} y2={yy} stroke={p.inkSecondary} strokeWidth={0.7} opacity={0.85} />
            <line x1={13} y1={yy} x2={13 - (long ? 5 : 2.6)} y2={yy} stroke={p.inkSecondary} strokeWidth={0.7} opacity={0.85} />
          </g>
        );
      })}
      <line x1={-9.8} y1={-52} x2={-9.8} y2={56} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.6} />
      <line x1={9.8} y1={-52} x2={9.8} y2={56} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.6} />

      {/* collars */}
      <rect x={-13} y={-59} width={26} height={5} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.7} />
      <rect x={-14} y={52} width={28} height={6} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.7} />
      <rect x={-16} y={-72} width={32} height={5} rx={2} fill={shade(brass, -0.1)} stroke={brassDark} strokeWidth={0.7} />

      {/* glass shine */}
      <line x1={-5.2} y1={-50} x2={-5.2} y2={40} stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={2} strokeLinecap="round" />
      <line x1={5.2} y1={-44} x2={5.2} y2={10} stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.2} strokeLinecap="round" />

      {/* screws */}
      {[
        [-17, -66],
        [17, -66],
        [-17, 66],
        [17, 66],
      ].map(([sx, sy]) => (
        <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r={1.8} fill={brass} stroke={brassDark} strokeWidth={0.4} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Abacus: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const woodLight = shade(wood, 0.18);
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.4);

  const rods = [-36, -22, -8, 6, 20, 34];
  const beads: number[][] = [
    [-62, -50, -38, 18, 30, 42, 54],
    [-62, -50, 4, 16, 28, 40, 52],
    [-62, -50, -38, -26, 30, 42, 54],
    [-62, 10, 22, 34, 46, 58],
    [-62, -50, -38, -26, -14, 40, 52],
    [-62, -50, 8, 20, 32, 44, 56],
  ];

  return (
    <g>
      <Ground p={p} rx={78} ry={8} y={88} opacity={0.16} />

      {/* feet */}
      <rect x={-64} y={68} width={16} height={12} rx={2} fill={shade(wood, -0.18)} />
      <rect x={48} y={68} width={16} height={12} rx={2} fill={shade(wood, -0.18)} />

      {/* frame */}
      <Piece d={rectPath(-77, 2, 14, 118, 2)} fill={wood} depth={4} edge={shade(wood, -0.4)} />
      <Piece d={rectPath(77, 2, 14, 118, 2)} fill={wood} depth={4} edge={shade(wood, -0.4)} />
      <Piece d={rectPath(0, -53, 154, 15, 2)} fill={wood} depth={4} edge={shade(wood, -0.4)} />
      <Piece d={rectPath(0, 54, 154, 15, 2)} fill={wood} depth={4} edge={shade(wood, -0.4)} />
      <rect x={-70} y={-57} width={140} height={3} fill={withAlpha(woodLight, 0.8)} />
      <rect x={-70} y={50} width={140} height={3} fill={withAlpha(shade(wood, -0.35), 0.7)} />
      <line x1={-77} y1={-46} x2={-70} y2={-46} stroke={withAlpha(woodLight, 0.6)} strokeWidth={1.2} />
      {[-60, -36, -12, 12, 36, 60].map((xx) => (
        <path key={xx} d={`M ${xx} -57 Q ${xx + 3} -50 ${xx} -44`} fill="none" stroke={withAlpha(shade(wood, 0.22), 0.35)} strokeWidth={1} />
      ))}

      {/* corner brackets */}
      {[
        [-70, -46],
        [70, -46],
        [-70, 47],
        [70, 47],
      ].map(([bx, by]) => (
        <g key={`${bx}-${by}`}>
          <rect x={bx - 7} y={by - (by < 0 ? 4 : 0)} width={14} height={4} rx={1} fill={brass} stroke={brassDark} strokeWidth={0.4} />
          <circle cx={bx} cy={by + (by < 0 ? 2 : 2)} r={1.4} fill={brassDark} />
        </g>
      ))}

      {/* rods + beads */}
      {rods.map((ry, ri) => (
        <g key={ry}>
          <line x1={-70} y1={ry} x2={70} y2={ry} stroke={shade(brass, -0.45)} strokeWidth={2.4} />
          <line x1={-70} y1={ry - 1} x2={70} y2={ry - 1} stroke={withAlpha(brass, 0.7)} strokeWidth={0.7} />
          {beads[ri].map((bx) => (
            <g key={bx}>
              <ellipse cx={bx} cy={ry} rx={5.6} ry={8.8} fill={brass} stroke={brassDark} strokeWidth={0.8} />
              <ellipse cx={bx - 1} cy={ry} rx={2.1} ry={5.4} fill={shade(brass, 0.22)} opacity={0.85} />
              <ellipse cx={bx + 2.6} cy={ry + 2.8} rx={1.4} ry={2.2} fill={withAlpha(p.paperBase, 0.45)} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ */

const SlideRule: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.4);
  const ink = p.inkSecondary;

  const tickRow = (y: number, dir: number, count: number) =>
    Array.from({ length: count }, (_, i) => {
      const x = -84 + (168 * i) / (count - 1);
      const long = i % 5 === 0;
      const mid = i % 2 === 0;
      const len = long ? 9 : mid ? 5 : 3;
      return (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={x}
          y2={y + dir * len}
          stroke={ink}
          strokeWidth={long ? 0.9 : 0.55}
          opacity={0.8}
        />
      );
    });

  return (
    <g>
      <Ground p={p} rx={82} ry={6} y={44} opacity={0.12} />
      <g transform="rotate(-4 0 2)">
        {/* body */}
        <Piece d={rectPath(0, 2, 184, 46, 4)} fill={wood} depth={4} edge={withAlpha(shade(wood, -0.5), 0.5)} />
        <rect x={-92} y={-21} width={184} height={3} fill={withAlpha(shade(wood, 0.35), 0.6)} />
        <rect x={-92} y={22} width={184} height={3} fill={withAlpha(shade(wood, -0.35), 0.5)} />

        {/* sections */}
        <rect x={-88} y={-21} width={176} height={14} fill={shade(wood, 0.08)} />
        <rect x={-82} y={-7} width={170} height={15} rx={1} fill={p.paperBase} stroke={withAlpha(ink, 0.35)} strokeWidth={0.6} />
        <rect x={-88} y={8} width={176} height={14} fill={shade(wood, 0.03)} />

        {/* scales */}
        {tickRow(-7, -1, 57)}
        {tickRow(-8, 1, 41)}
        {tickRow(8, 1, 57)}
        {tickRow(9, -1, 41)}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={-72 + i * 18} cy={2} r={1.1} fill={withAlpha(ink, 0.55)} />
        ))}

        {/* end caps */}
        <rect x={-89} y={-21} width={11} height={46} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.8} />
        <rect x={78} y={-21} width={11} height={46} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.8} />
        <rect x={-86} y={-18} width={4} height={40} fill={withAlpha(shade(brass, 0.4), 0.6)} />
        <rect x={81} y={-18} width={4} height={40} fill={withAlpha(shade(brass, 0.4), 0.6)} />

        {/* cursor */}
        <rect x={16} y={-28} width={24} height={60} rx={2} fill={withAlpha(p.skyTop, 0.35)} stroke={brassDark} strokeWidth={1.4} />
        <rect x={16} y={-28} width={24} height={9} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.7} />
        <rect x={16} y={23} width={24} height={9} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.7} />
        <line x1={28} y1={-27} x2={28} y2={31} stroke={p.accentPrimary} strokeWidth={1.2} />
        <line x1={18} y1={-14} x2={18} y2={18} stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={1.4} />
        <circle cx={23} cy={-24} r={1.6} fill={brassDark} />
        <circle cx={33} cy={-24} r={1.6} fill={brassDark} />
        <circle cx={23} cy={28} r={1.6} fill={brassDark} />
        <circle cx={33} cy={28} r={1.6} fill={brassDark} />
        <rect x={26} y={-14} width={4} height={7} rx={1.4} fill={brass} stroke={brassDark} strokeWidth={0.5} />

        {/* centre slide end grip */}
        <rect x={64} y={-6} width={12} height={13} rx={2} fill={shade(brass, -0.1)} stroke={brassDark} strokeWidth={0.6} />
        <line x1={67} y1={-2} x2={73} y2={-2} stroke={brassDark} strokeWidth={0.7} />
        <line x1={67} y1={1} x2={73} y2={1} stroke={brassDark} strokeWidth={0.7} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Protractor: ObjectArt = ({ palette: p }) => {
  const body = mix(p.paperBase, p.skyTop, 0.22);
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.4);
  const R = 72;
  const cy = 30;

  return (
    <g>
      <Ground p={p} rx={62} ry={6} y={48} opacity={0.12} />

      {/* body */}
      <Piece d={`M ${-R} ${cy} A ${R} ${R} 0 0 1 ${R} ${cy} Z`} fill={body} depth={4} edge={withAlpha(p.inkSecondary, 0.55)} />
      <path d={`M ${-66} ${cy} A 66 66 0 0 1 66 ${cy}`} fill="none" stroke={withAlpha(p.paperBase, 0.75)} strokeWidth={2} />
      <path d={`M ${-R} ${cy} A ${R} ${R} 0 0 1 ${R} ${cy}`} fill="none" stroke={brass} strokeWidth={3} />
      <path d={`M ${-70.5} ${cy} A 70.5 70.5 0 0 1 70.5 ${cy}`} fill="none" stroke={withAlpha(brassDark, 0.55)} strokeWidth={0.8} />

      {/* degree ticks */}
      {Array.from({ length: 73 }, (_, i) => {
        const deg = i * 2.5;
        const a = (deg * Math.PI) / 180;
        const outer = 67;
        const long = i % 12 === 0;
        const mid = i % 4 === 0;
        const inner = outer - (long ? 11 : mid ? 7 : 4);
        return (
          <line
            key={i}
            x1={Math.cos(a) * inner}
            y1={cy - Math.sin(a) * inner}
            x2={Math.cos(a) * outer}
            y2={cy - Math.sin(a) * outer}
            stroke={p.inkPrimary}
            strokeWidth={long ? 1.3 : 0.6}
            opacity={0.82}
          />
        );
      })}
      <path d={`M ${-54} ${cy} A 54 54 0 0 1 54 ${cy}`} fill="none" stroke={withAlpha(p.inkSecondary, 0.45)} strokeWidth={0.9} strokeDasharray="2 2.4" />
      <path d={`M ${-30} ${cy} A 30 30 0 0 1 30 ${cy}`} fill="none" stroke={withAlpha(p.inkSecondary, 0.32)} strokeWidth={0.8} />

      {/* baseline ruler */}
      <rect x={-R} y={cy + 1} width={R * 2} height={9} rx={2} fill={p.paperBase} stroke={withAlpha(p.inkSecondary, 0.5)} strokeWidth={0.8} />
      {Array.from({ length: 37 }, (_, i) => {
        const x = -66 + i * 3.66;
        const long = i % 5 === 0;
        return <line key={i} x1={x} y1={cy + 5} x2={x} y2={cy + 5 + (long ? 4 : 2)} stroke={p.inkSecondary} strokeWidth={long ? 0.9 : 0.5} opacity={0.8} />;
      })}

      {/* centre cross + hole */}
      <circle cx={0} cy={cy} r={5} fill={p.paperBase} stroke={p.inkSecondary} strokeWidth={0.9} />
      <circle cx={0} cy={cy} r={2} fill={p.inkPrimary} opacity={0.8} />
      <line x1={-12} y1={cy} x2={12} y2={cy} stroke={withAlpha(p.inkPrimary, 0.6)} strokeWidth={0.8} />
      <line x1={0} y1={cy - 12} x2={0} y2={cy + 8} stroke={withAlpha(p.inkPrimary, 0.5)} strokeWidth={0.8} />

      {/* hanging hole */}
      <circle cx={0} cy={-30} r={4.2} fill={p.paperBase} stroke={withAlpha(p.inkSecondary, 0.55)} strokeWidth={1} />

      {/* glass highlight */}
      <path d="M -46 8 A 58 58 0 0 1 -4 -22" fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M 14 -23 A 58 58 0 0 1 46 10" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const QuillPen: ObjectArt = ({ palette: p }) => {
  const vane = mix(p.paperBase, p.paperWarm, 0.32);
  const vaneDark = shade(vane, -0.12);
  const ink = p.inkSecondary;
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.4);

  const top = 54;
  const bottom = -86;
  const N = 15;
  const left: Array<[number, number]> = [];
  const right: Array<[number, number]> = [];
  const step = (top - bottom) / N;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const y = top - i * step;
    const hw = 3 + 18 * Math.pow(Math.sin(t * Math.PI), 0.68);
    left.push([-hw, y]);
    right.push([hw, y]);
    if (i < N) {
      const y2 = y - step * 0.42;
      const hw2 = hw * 0.7;
      left.push([-hw2, y2]);
      right.push([hw2, y2]);
    }
  }
  const feather = polyPath([...left, ...right.slice().reverse()]);

  return (
    <g>
      <Ground p={p} rx={34} ry={6} y={84} opacity={0.14} />
      <g transform="rotate(24 0 0)">
        {/* vane */}
        <Piece d={feather} fill={vane} depth={3} edge={withAlpha(ink, 0.55)} edgeWidth={0.8} />
        <path d={`M 0 ${top - 6} L 0 ${bottom + 8} L 8 ${bottom + 32} L 4 ${top - 20} Z`} fill={withAlpha(vaneDark, 0.6)} />
        <path d="M -3 44 Q -10 10 -6 -30" fill="none" stroke={withAlpha(shade(vane, 0.5), 0.65)} strokeWidth={2.4} strokeLinecap="round" />

        {/* barbs */}
        {Array.from({ length: 13 }, (_, i) => {
          const t = (i + 1) / 14;
          const y = top - t * (top - bottom);
          const hw = 3 + 18 * Math.pow(Math.sin(t * Math.PI), 0.68);
          return (
            <g key={i}>
              <path d={`M 0 ${y} Q ${-hw * 0.55} ${y - 3} ${-hw * 0.96} ${y - 5}`} fill="none" stroke={withAlpha(ink, 0.32)} strokeWidth={0.8} />
              <path d={`M 0 ${y - 1} Q ${hw * 0.55} ${y - 4} ${hw * 0.94} ${y - 6}`} fill="none" stroke={withAlpha(ink, 0.4)} strokeWidth={0.8} />
            </g>
          );
        })}
        {[0.32, 0.52, 0.7].map((t, i) => {
          const y = top - t * (top - bottom);
          const hw = 3 + 18 * Math.pow(Math.sin(t * Math.PI), 0.68);
          return <path key={i} d={`M ${-hw * 0.3} ${y} L ${-hw * 0.9} ${y - 10}`} fill="none" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={1.6} strokeLinecap="round" />;
        })}

        {/* rachis */}
        <path d={`M 0 58 L 0 -84`} stroke={shade(vane, -0.42)} strokeWidth={4.2} strokeLinecap="round" />
        <path d={`M -1 54 L -1 -70`} stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={1.4} strokeLinecap="round" />

        {/* nib */}
        <path d="M -6 54 L 6 54 L 3.5 76 L 0 85 L -3.5 76 Z" fill={shade(brass, -0.06)} stroke={brassDark} strokeWidth={0.9} />
        <path d="M 0 58 L 0 84" stroke={p.inkPrimary} strokeWidth={0.9} />
        <circle cx={0} cy={65} r={2.1} fill={p.inkPrimary} opacity={0.85} />
        <path d="M -3.5 54 L -2 74" stroke={withAlpha(shade(brass, 0.4), 0.7)} strokeWidth={1.2} />
        <rect x={-7} y={52} width={14} height={5} rx={1.6} fill={brass} stroke={brassDark} strokeWidth={0.7} />
        <rect x={-5.5} y={57} width={11} height={2} fill={withAlpha(brassDark, 0.6)} />
        <path d="M 0 84 L 0 88" stroke={p.inkPrimary} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Hammer: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  const steelDark = shade(steel, -0.4);
  const wood = p.paperWarm;
  const woodDark = shade(wood, -0.35);
  const brass = p.goldHighlight;

  return (
    <g>
      <Ground p={p} rx={44} ry={7} y={88} opacity={0.16} />
      <g transform="rotate(-6 0 0)">
        {/* handle */}
        <Piece
          d="M 4 -48 L 17 -48 Q 30 18 34 62 Q 36 75 25 79 Q 15 81 13 70 Q 9 18 4 -48 Z"
          fill={wood}
          depth={4}
          edge={woodDark}
        />
        <path d="M 9 -40 Q 18 10 23 66" fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 13 -30 Q 22 14 27 64" fill="none" stroke={withAlpha(woodDark, 0.55)} strokeWidth={1.2} />
        {[40, 48, 56, 64].map((yy, i) => (
          <path key={yy} d={`M ${17 + i * 1.5} ${yy} Q ${24 + i * 1.5} ${yy + 2} ${31 + i * 1} ${yy - 1}`} fill="none" stroke={withAlpha(woodDark, 0.5)} strokeWidth={1.4} />
        ))}

        {/* head */}
        <Piece d={rectPath(-14, -59, 96, 30, 5)} fill={steel} depth={4} edge={steelDark} />
        <rect x={-52} y={-72} width={78} height={4} rx={2} fill={withAlpha(shade(steel, 0.4), 0.6)} />
        <rect x={-52} y={-47} width={78} height={3} fill={withAlpha(steelDark, 0.55)} />

        {/* striking face */}
        <ellipse cx={-59} cy={-59} rx={7.5} ry={16.5} fill={shade(steel, 0.18)} stroke={steelDark} strokeWidth={1.1} />
        <ellipse cx={-62} cy={-59} rx={3.5} ry={12} fill={shade(steel, 0.34)} stroke={steelDark} strokeWidth={0.6} />
        <path d="M -56 -70 Q -50 -59 -56 -48" fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.2} />

        {/* claw prongs */}
        <Piece
          d="M 26 -74 C 45 -77 59 -70 61 -58 C 59 -50 51 -46 47 -51 C 50 -60 41 -65 26 -65 Z"
          fill={steel}
          depth={3}
          edge={steelDark}
        />
        <Piece
          d="M 26 -44 C 43 -42 55 -40 53 -31 C 49 -25 40 -29 38 -34 C 40 -42 33 -44 26 -44 Z"
          fill={steel}
          depth={3}
          edge={steelDark}
        />
        <path d="M 32 -70 C 46 -71 55 -65 57 -58" fill="none" stroke={withAlpha(shade(steel, 0.4), 0.55)} strokeWidth={1.6} />
        <path d="M 31 -40 C 43 -39 51 -36 51 -33" fill="none" stroke={withAlpha(shade(steel, 0.4), 0.45)} strokeWidth={1.2} />

        {/* eye + wedge */}
        <rect x={-2} y={-48} width={18} height={9} rx={2} fill={shade(steel, -0.16)} stroke={steelDark} strokeWidth={0.8} />
        <path d="M 0 -48 L 8 -40 L 15 -48" fill="none" stroke={brass} strokeWidth={1.6} strokeLinejoin="round" />
        <circle cx={7} cy={-44} r={1.6} fill={brass} />

        {/* screws + checks */}
        <circle cx={-40} cy={-59} r={2.2} fill={shade(steel, -0.2)} stroke={steelDark} strokeWidth={0.5} />
        <circle cx={-40} cy={-59} r={0.8} fill={withAlpha(p.paperBase, 0.6)} />
        <path d="M -50 -69 L 22 -69" stroke={withAlpha(shade(steel, 0.35), 0.4)} strokeWidth={1.2} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Wrench: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  const steelDark = shade(steel, -0.45);
  const steelLight = shade(steel, 0.35);

  const jaw = (sx: number) =>
    `M ${sx * 40} -8 L ${sx * 60} -20 Q ${sx * 72} -23 ${sx * 76} -16 L ${sx * 76} -9 L ${sx * 50} -6 L ${sx * 50} 6 L ${sx * 76} 9 L ${sx * 76} 16 Q ${sx * 72} 23 ${sx * 60} 20 L ${sx * 40} 8 Z`;

  return (
    <g>
      <Ground p={p} rx={76} ry={7} y={76} opacity={0.15} />
      <g transform="translate(0 2) rotate(-30)">
        {/* slender handle */}
        <Piece d={rectPath(0, 0, 84, 16, 5)} fill={steel} depth={4} edge={steelDark} />
        <rect x={-34} y={-4.6} width={68} height={3.4} rx={1.6} fill={withAlpha(steelLight, 0.45)} />
        <rect x={-34} y={4.6} width={68} height={2.6} rx={1.2} fill={withAlpha(steelDark, 0.4)} />
        <rect x={-22} y={-2} width={44} height={4} rx={1.4} fill={withAlpha(steelDark, 0.25)} />
        {[-18, -10, -2, 6, 14].map((x) => (
          <line key={x} x1={x} y1={-5.4} x2={x} y2={-1.6} stroke={withAlpha(steelDark, 0.7)} strokeWidth={1} />
        ))}

        {/* open jaws, one at each end */}
        <Piece d={jaw(-1)} fill={steel} depth={4} edge={steelDark} />
        <Piece d={jaw(1)} fill={steel} depth={4} edge={steelDark} />

        {/* serrated inner faces */}
        {[-1, 1].map((sx) =>
          [0, 1, 2].map((k) => (
            <path
              key={`${sx}-${k}`}
              d={`M ${sx * (54 + k * 7)} ${sx < 0 ? -6 : 6} l ${sx * 4} ${sx < 0 ? -1.6 : 1.6} l ${sx * 0} 3`}
              fill="none"
              stroke={steelDark}
              strokeWidth={1}
            />
          )),
        )}
        <path d="M -58 -19 Q -68 -14 -68 -8" fill="none" stroke={withAlpha(steelLight, 0.5)} strokeWidth={1.4} strokeLinecap="round" />
        <path d="M 58 -19 Q 68 -14 68 -8" fill="none" stroke={withAlpha(steelLight, 0.5)} strokeWidth={1.4} strokeLinecap="round" />
        <path d="M -58 19 Q -68 14 -68 8" fill="none" stroke={withAlpha(steelDark, 0.5)} strokeWidth={1.2} strokeLinecap="round" />
        <path d="M 58 19 Q 68 14 68 8" fill="none" stroke={withAlpha(steelDark, 0.5)} strokeWidth={1.2} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const HandSaw: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  const steelDark = shade(steel, -0.4);
  const steelLight = shade(steel, 0.4);
  const wood = p.paperDark;
  const woodLight = shade(wood, 0.18);

  const toothCount = 16;
  const x0 = -46;
  const x1 = 94;
  const y0 = 20;
  const y1 = -4;
  const teeth: Array<[number, number]> = [];
  for (let i = 0; i < toothCount; i++) {
    const bx = x0 + ((x1 - x0) * i) / toothCount;
    const by = y0 + ((y1 - y0) * i) / toothCount;
    teeth.push([bx, by]);
    teeth.push([bx + ((x1 - x0) / toothCount) * 0.52, by + 6.4]);
  }
  const toothStrip = polyPath([[x0, y0 - 1], ...teeth, [x1, y1 - 1]]);

  return (
    <g>
      <Ground p={p} rx={58} ry={6} y={74} opacity={0.14} />
      <g transform="rotate(-5 0 0)">
        {/* handle */}
        <Piece
          d="M -48 -30 Q -74 -34 -85 -16 Q -93 -1 -84 16 Q -74 33 -48 30 L -36 21 L -36 -21 Z"
          fill={wood}
          depth={4}
          edge={shade(wood, -0.45)}
        />
        <path d="M -62 -28 Q -78 -26 -82 -12" fill="none" stroke={withAlpha(woodLight, 0.6)} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M -60 28 Q -76 24 -81 12" fill="none" stroke={withAlpha(shade(wood, -0.35), 0.55)} strokeWidth={1.6} />
        <rect x={-72} y={-14} width={22} height={28} rx={10} fill={p.paperBase} stroke={shade(wood, -0.55)} strokeWidth={2} />
        <path d="M -68 -8 Q -62 -11 -56 -7" fill="none" stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={1} />

        {/* metal back-plate */}
        <rect x={-44} y={-23} width={12} height={46} rx={2} fill={shade(steel, -0.1)} stroke={steelDark} strokeWidth={0.9} />
        <circle cx={-62} cy={-17} r={3.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.6} />
        <circle cx={-62} cy={17} r={3.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.6} />
        <line x1={-63} y1={-19} x2={-61} y2={-15} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.9} />
        <line x1={-63} y1={15} x2={-61} y2={19} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.9} />

        {/* teeth */}
        <path d={toothStrip} fill={steel} stroke={steelDark} strokeWidth={0.7} strokeLinejoin="round" />

        {/* blade */}
        <Piece d="M -50 -24 L 92 -13 L 94 -3 L -44 20 Z" fill={steel} depth={3} edge={steelDark} />
        <path d="M -48 -21 L 88 -11" fill="none" stroke={withAlpha(steelLight, 0.7)} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M -44 -15 L 86 -6" fill="none" stroke={withAlpha(shade(steel, -0.2), 0.4)} strokeWidth={1.2} />
        <path d="M -40 12 L 84 -1" fill="none" stroke={withAlpha(steelLight, 0.35)} strokeWidth={1.1} />
        <rect x={-48} y={-22} width={10} height={43} rx={1.5} fill={withAlpha(shade(steel, -0.12), 0.8)} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */

const MagnifyingGlass: ObjectArt = ({ palette: p }) => {
  const brass = p.goldHighlight;
  const brassDark = shade(brass, -0.4);
  const wood = p.paperDark;
  const glass = mix(p.skyTop, p.paperBase, 0.4);
  const lensX = -12;
  const lensY = -22;

  return (
    <g>
      <Ground p={p} rx={44} ry={7} y={86} opacity={0.16} />

      {/* handle */}
      <g transform="translate(14 -2) rotate(-42)">
        <rect x={-9} y={6} width={18} height={12} rx={2} fill={brass} stroke={brassDark} strokeWidth={0.9} />
        <rect x={-9} y={14} width={18} height={5} fill={brassDark} opacity={0.7} />
        <Piece d={rectPath(0, 47, 17, 64, 7)} fill={wood} depth={4} edge={shade(wood, -0.45)} />
        <path d="M -4 22 Q -6 48 0 72" fill="none" stroke={withAlpha(shade(wood, 0.32), 0.55)} strokeWidth={2} strokeLinecap="round" />
        <path d="M 5 24 Q 7 50 3 72" fill="none" stroke={withAlpha(shade(wood, -0.4), 0.5)} strokeWidth={1.2} />
        <ellipse cx={0} cy={79} rx={8.5} ry={4} fill={shade(wood, -0.12)} stroke={shade(wood, -0.45)} strokeWidth={0.7} />
        <rect x={-10} y={20} width={20} height={5} rx={2} fill={shade(brass, -0.15)} stroke={brassDark} strokeWidth={0.7} />
        <circle cx={0} cy={78} r={1.6} fill={brass} />
      </g>

      {/* neck */}
      <path d={polyPath([[16, -8], [28, 1], [24, 10], [12, 2]])} fill={brass} stroke={brassDark} strokeWidth={0.9} />

      {/* lens rim */}
      <Piece d={circlePath(lensX, lensY, 48)} fill={brass} depth={5} edge={brassDark} edgeWidth={1.1} />
      <circle cx={lensX} cy={lensY} r={42} fill={shade(brass, -0.22)} stroke={brassDark} strokeWidth={1} />
      {Array.from({ length: 56 }, (_, i) => {
        const a = (i / 56) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={lensX + Math.cos(a) * 43}
            y1={lensY + Math.sin(a) * 43}
            x2={lensX + Math.cos(a) * 47}
            y2={lensY + Math.sin(a) * 47}
            stroke={brassDark}
            strokeWidth={0.7}
            opacity={0.8}
          />
        );
      })}
      <path d={`M ${lensX - 34} ${lensY - 34} A 48 48 0 0 1 ${lensX + 18} ${lensY - 45}`} fill="none" stroke={withAlpha(shade(brass, 0.45), 0.7)} strokeWidth={3.4} strokeLinecap="round" />

      {/* glass */}
      <circle cx={lensX} cy={lensY} r={37} fill={glass} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.9} />
      <circle cx={lensX} cy={lensY} r={31} fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.2} />
      <path d={`M ${lensX - 25} ${lensY - 25} A 34 34 0 0 1 ${lensX + 12} ${lensY - 36}`} fill="none" stroke={withAlpha(p.paperBase, 0.75)} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${lensX - 31} ${lensY - 10} A 34 34 0 0 1 ${lensX - 24} ${lensY - 24}`} fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={2} strokeLinecap="round" />
      <path d={`M ${lensX - 20} ${lensY + 24} Q ${lensX - 4} ${lensY + 30} ${lensX + 22} ${lensY + 16}`} fill="none" stroke={withAlpha(p.paperBase, 0.28)} strokeWidth={3} strokeLinecap="round" />

      {/* magnified fibre detail */}
      <g opacity={0.35}>
        <path d={`M ${lensX - 18} ${lensY + 6} Q ${lensX - 4} ${lensY - 8} ${lensX + 17} ${lensY + 3}`} fill="none" stroke={p.accentSecondary} strokeWidth={1.2} />
        <path d={`M ${lensX - 14} ${lensY + 15} Q ${lensX + 2} ${lensY + 4} ${lensX + 20} ${lensY + 12}`} fill="none" stroke={p.accentSecondary} strokeWidth={0.9} />
      </g>

      <circle cx={lensX + 39} cy={lensY + 23} r={2.2} fill={brassDark} />
      <circle cx={lensX - 35} cy={lensY + 30} r={2} fill={brassDark} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const Stethoscope: ObjectArt = ({ palette: p }) => {
  const rubber = p.accentSecondary;
  const rubberDark = shade(rubber, -0.38);
  const steel = p.goldHighlight;
  const steelDark = shade(steel, -0.42);

  return (
    <g>
      <Ground p={p} rx={42} ry={7} y={89} opacity={0.16} />

      {/* chest piece */}
      <circle cx={0} cy={64} r={23} fill={steel} stroke={steelDark} strokeWidth={1.4} />
      <circle cx={0} cy={64} r={19} fill={shade(steel, -0.12)} stroke={steelDark} strokeWidth={0.9} />
      <circle cx={0} cy={64} r={15} fill={mix(p.paperBase, p.skyTop, 0.25)} stroke={withAlpha(p.inkSecondary, 0.45)} strokeWidth={0.9} />
      <circle cx={0} cy={64} r={11} fill="none" stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={0.8} />
      <circle cx={0} cy={64} r={6.5} fill="none" stroke={withAlpha(p.inkSecondary, 0.28)} strokeWidth={0.7} />
      <circle cx={0} cy={64} r={2} fill={steelDark} />
      <path d="M -14 53 A 19 19 0 0 1 3 46" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={2.6} strokeLinecap="round" />
      <rect x={-5} y={38} width={10} height={8} rx={2} fill={shade(steel, -0.08)} stroke={steelDark} strokeWidth={0.8} />
      <circle cx={0} cy={41} r={3.4} fill={steelDark} />

      {/* main tube */}
      <path d="M 0 38 C 8 28 8 15 0 6" fill="none" stroke={rubberDark} strokeWidth={12} strokeLinecap="round" />
      <path d="M 0 38 C 8 28 8 15 0 6" fill="none" stroke={rubber} strokeWidth={9} strokeLinecap="round" />
      <path d="M -2 36 C 4 27 4 16 -1 8" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={2} strokeLinecap="round" />

      {/* splitter */}
      <path d={polyPath([[-9, 6], [9, 6], [6, -2], [-6, -2]])} fill={steel} stroke={steelDark} strokeWidth={0.8} />
      <rect x={-8} y={-4} width={16} height={4} rx={1.5} fill={shade(steel, -0.12)} stroke={steelDark} strokeWidth={0.6} />

      {/* acoustic tubes */}
      <path d="M -3 2 C -26 -3 -47 -17 -48 -38" fill="none" stroke={rubberDark} strokeWidth={11} strokeLinecap="round" />
      <path d="M 3 2 C 26 -3 47 -17 48 -38" fill="none" stroke={rubberDark} strokeWidth={11} strokeLinecap="round" />
      <path d="M -3 2 C -26 -3 -47 -17 -48 -38" fill="none" stroke={rubber} strokeWidth={8} strokeLinecap="round" />
      <path d="M 3 2 C 26 -3 47 -17 48 -38" fill="none" stroke={rubber} strokeWidth={8} strokeLinecap="round" />
      <path d="M -6 0 C -28 -4 -45 -17 -47 -34" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M 6 0 C 28 -4 45 -17 47 -34" fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.4} strokeLinecap="round" />

      {/* binaurals */}
      <path d="M -48 -36 L -58 -56" stroke={steelDark} strokeWidth={7} strokeLinecap="round" />
      <path d="M 48 -36 L 58 -56" stroke={steelDark} strokeWidth={7} strokeLinecap="round" />
      <path d="M -48 -36 L -58 -56" stroke={steel} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M 48 -36 L 58 -56" stroke={steel} strokeWidth={4.4} strokeLinecap="round" />
      <circle cx={-48} cy={-36} r={4.6} fill={steel} stroke={steelDark} strokeWidth={0.8} />
      <circle cx={48} cy={-36} r={4.6} fill={steel} stroke={steelDark} strokeWidth={0.8} />

      {/* earpieces */}
      <g transform="rotate(-24 -60 -62)">
        <ellipse cx={-60} cy={-63} rx={5.4} ry={9} fill={p.inkSecondary} stroke={shade(p.inkSecondary, -0.4)} strokeWidth={0.9} />
        <ellipse cx={-61} cy={-65} rx={1.8} ry={4} fill={withAlpha(p.paperBase, 0.4)} />
      </g>
      <g transform="rotate(24 60 -62)">
        <ellipse cx={60} cy={-63} rx={5.4} ry={9} fill={p.inkSecondary} stroke={shade(p.inkSecondary, -0.4)} strokeWidth={0.9} />
        <ellipse cx={59} cy={-65} rx={1.8} ry={4} fill={withAlpha(p.paperBase, 0.4)} />
      </g>

      {/* tube highlight glints */}
      <path d="M -13 9 Q -4 2 -6 -2" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={0} cy={64} r={20.5} fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.2} strokeDasharray="3 4" />
    </g>
  );
};

/* ------------------------------------------------------------------ */

export const INSTRUMENTS_ART: Record<string, ObjectArt> = {
  'pocket-watch': PocketWatch,
  compass: Compass,
  sextant: Sextant,
  microscope: Microscope,
  telescope: Telescope,
  barometer: Barometer,
  gramophone: Gramophone,
  'tuning-fork': TuningFork,
  thermometer: Thermometer,
  abacus: Abacus,
  'slide-rule': SlideRule,
  protractor: Protractor,
  'quill-pen': QuillPen,
  hammer: Hammer,
  wrench: Wrench,
  'hand-saw': HandSaw,
  'magnifying-glass': MagnifyingGlass,
  stethoscope: Stethoscope,
};
