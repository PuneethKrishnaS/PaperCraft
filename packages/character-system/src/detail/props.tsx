import React from 'react';
import type { ColorPalette } from '@papercraft/project-schema';
import { circlePath, mix, polyPath, rectPath, shade, withAlpha } from './color';

/**
 * Small held props and faint background motifs for the computing-history
 * portraits. Every prop is drawn around the origin in a ~48 x 48 unit box so
 * the portrait renderer can place and scale it consistently.
 */

export type PropStyle =
  | 'none'
  | 'gear'
  | 'punch-card'
  | 'paper-tape'
  | 'valve'
  | 'chip'
  | 'wafer'
  | 'relay'
  | 'apple'
  | 'coffee-cup'
  | 'penguin'
  | 'gnu'
  | 'snake'
  | 'mouse'
  | 'rocket'
  | 'globe'
  | 'neural-net'
  | 'brain'
  | 'code'
  | 'network'
  | 'satellite'
  | 'radio-wave'
  | 'abacus'
  | 'loom'
  | 'differential'
  | 'eniac-panel'
  | 'supercomputer'
  | 'laptop'
  | 'phone'
  | 'book'
  | 'compass'
  | 'microscope'
  | 'telescope'
  | 'wrench'
  | 'moth'
  | 'crown'
  | 'flag'
  | 'atom';

export type MotifStyle =
  | 'none'
  | 'gear'
  | 'circuit'
  | 'binary'
  | 'neural'
  | 'stars'
  | 'punch-grid'
  | 'waves'
  | 'code-lines'
  | 'network'
  | 'atom'
  | 'chip-grid'
  | 'loom-threads'
  | 'valve-glow';

export interface PropProps {
  p: ColorPalette;
  style: PropStyle;
  x: number;
  y: number;
  s?: number;
}

const gearPath = (teeth: number, rOuter: number, rInner: number): string => {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return polyPath(pts);
};

const GearProp: React.FC<{ p: ColorPalette }> = ({ p }) => {
  const metal = p.goldHighlight;
  return (
    <g>
      <path d={gearPath(9, 21, 16)} fill={metal} stroke={shade(metal, -0.5)} strokeWidth={1.2} />
      <circle cx={0} cy={0} r={7} fill={shade(metal, -0.18)} stroke={shade(metal, -0.5)} strokeWidth={1} />
      <circle cx={0} cy={0} r={3.4} fill={p.paperBase} stroke={shade(metal, -0.45)} strokeWidth={0.8} />
      <path d="M -14 -10 A 18 18 0 0 1 2 -20" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
};

const PunchCard: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g transform="rotate(-8)">
    <rect x={-21} y={-15} width={42} height={30} rx={2} fill={p.paperBase} stroke={shade(p.paperBase, -0.45)} strokeWidth={1} />
    <path d="M -21 -9 H 21" stroke={withAlpha(p.accentPrimary, 0.6)} strokeWidth={2} />
    {Array.from({ length: 4 }, (_, r) =>
      Array.from({ length: 8 }, (_, c) => {
        const on = (r * 3 + c * 5) % 7 < 3;
        return on ? (
          <rect key={`${r}-${c}`} x={-17 + c * 4.6} y={-5 + r * 4.6} width={2.4} height={2.4} rx={0.6} fill={p.inkPrimary} opacity={0.8} />
        ) : null;
      }),
    )}
    <path d="M -21 13 H 21" stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.8} />
  </g>
);

const PaperTape: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path
      d="M -24 10 Q -12 -8 0 2 Q 12 12 24 -6 L 24 2 Q 12 20 0 10 Q -12 0 -24 18 Z"
      fill={p.paperBase}
      stroke={shade(p.paperBase, -0.4)}
      strokeWidth={0.9}
    />
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={-21 + i * 3.8} cy={8 + Math.sin(i * 0.9) * 4} r={1.1} fill={p.inkPrimary} opacity={0.75} />
    ))}
  </g>
);

const Valve: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -9 -20 L 9 -20 L 11 -6 L 11 14 Q 0 22 -11 14 L -11 -6 Z" fill={mix(p.skyTop, p.paperBase, 0.4)} stroke={withAlpha(p.paperDark, 0.6)} strokeWidth={1} />
    <rect x={-10} y={14} width={20} height={7} rx={2} fill={p.paperDark} />
    <path d="M -5 -14 L -3 6 L 3 6 L 5 -14" fill="none" stroke={p.accentPrimary} strokeWidth={1.6} />
    <circle cx={0} cy={0} r={7} fill={p.goldHighlight} opacity={0.4} />
    <path d="M -6 -18 L 6 -18" stroke={p.goldHighlight} strokeWidth={2} strokeLinecap="round" />
  </g>
);

const Chip: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-15} y={-15} width={30} height={30} rx={2.5} fill={shade(p.inkPrimary, 0.12)} stroke={p.inkPrimary} strokeWidth={1} />
    <rect x={-9} y={-9} width={18} height={18} rx={1.5} fill={p.accentSecondary} opacity={0.8} />
    <circle cx={0} cy={0} r={4} fill={p.goldHighlight} opacity={0.75} />
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i}>
        <rect x={-18} y={-12 + i * 4.8} width={3} height={2.2} fill={p.goldHighlight} />
        <rect x={15} y={-12 + i * 4.8} width={3} height={2.2} fill={p.goldHighlight} />
        <rect x={-12 + i * 4.8} y={-18} width={2.2} height={3} fill={p.goldHighlight} />
        <rect x={-12 + i * 4.8} y={15} width={2.2} height={3} fill={p.goldHighlight} />
      </g>
    ))}
  </g>
);

const Wafer: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <circle cx={0} cy={0} r={20} fill={mix(p.skyTop, p.paperBase, 0.35)} stroke={p.inkSecondary} strokeWidth={1} />
    {Array.from({ length: 4 }, (_, r) =>
      Array.from({ length: 4 }, (_, c) => (
        <rect key={`${r}-${c}`} x={-14 + c * 7.4} y={-14 + r * 7.4} width={5.4} height={5.4} fill={p.accentSecondary} opacity={0.35 + ((r + c) % 3) * 0.18} />
      )),
    )}
    <path d="M -12 -14 A 18 18 0 0 1 4 -20" fill="none" stroke={withAlpha(p.paperBase, 0.75)} strokeWidth={2.2} strokeLinecap="round" />
  </g>
);

const Relay: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-20} y={-13} width={40} height={26} rx={2} fill={p.paperDark} />
    <rect x={-16} y={-8} width={17} height={16} rx={2} fill={p.goldHighlight} opacity={0.75} />
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={-14} y1={-5 + i * 3.4} x2={-1} y2={-5 + i * 3.4} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={1} />
    ))}
    <path d="M 2 6 L 16 2" stroke={p.inkPrimary} strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={2} cy={6} r={2.4} fill={p.inkPrimary} />
    <circle cx={16} cy={2} r={2} fill={p.accentPrimary} />
  </g>
);

const Apple: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M 0 -8 C -6 -16 -22 -14 -21 0 C -20 12 -10 20 0 16 C 10 20 20 12 21 0 C 22 -14 6 -16 0 -8 Z" fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.45)} strokeWidth={1} />
    <path d="M 8 -12 Q 14 -14 15 -6 Q 10 -8 8 -12 Z" fill={p.foliage} />
    <path d="M 0 -8 Q 1 -15 -2 -20" stroke={p.paperDark} strokeWidth={2} fill="none" strokeLinecap="round" />
    <path d="M -14 -4 Q -12 6 -4 10" fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={2} strokeLinecap="round" />
  </g>
);

const CoffeeCup: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -14 -8 L 10 -8 L 8 14 Q 0 18 -8 14 Z" fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={1} />
    <path d="M 10 -4 Q 20 -2 18 6 Q 16 12 9 10" fill="none" stroke={shade(p.paperBase, -0.4)} strokeWidth={2.6} />
    <ellipse cx={-2} cy={-8} rx={12} ry={3.4} fill={p.paperDark} />
    <path d="M -4 -14 Q -8 -20 -2 -24 M 4 -14 Q 0 -22 6 -26" fill="none" stroke={withAlpha(p.inkSecondary, 0.5)} strokeWidth={1.6} strokeLinecap="round" />
  </g>
);

const Penguin: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <ellipse cx={0} cy={2} rx={15} ry={20} fill={p.inkPrimary} />
    <ellipse cx={0} cy={5} rx={9} ry={14} fill={p.paperBase} />
    <circle cx={0} cy={-14} r={10} fill={p.inkPrimary} />
    <circle cx={-4} cy={-15} r={2.2} fill={p.paperBase} />
    <circle cx={4} cy={-15} r={2.2} fill={p.paperBase} />
    <circle cx={-4} cy={-15} r={1} fill={p.inkPrimary} />
    <circle cx={4} cy={-15} r={1} fill={p.inkPrimary} />
    <path d="M -3 -11 L 3 -11 L 0 -7 Z" fill={p.goldHighlight} />
    <ellipse cx={-15} cy={4} rx={4} ry={11} fill={p.inkPrimary} transform="rotate(18 -15 4)" />
    <ellipse cx={15} cy={4} rx={4} ry={11} fill={p.inkPrimary} transform="rotate(-18 15 4)" />
    <path d="M -7 22 L -9 26 M 7 22 L 9 26" stroke={p.goldHighlight} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);

const Gnu: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -16 8 Q -18 -10 -4 -16 Q 10 -20 16 -8 Q 20 2 12 10 Q 2 16 -16 8 Z" fill={p.paperDark} />
    <path d="M -14 -10 Q -22 -18 -18 -24 Q -12 -22 -10 -14" fill="none" stroke={p.inkPrimary} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M -10 -14 Q -16 -22 -10 -26" fill="none" stroke={p.inkPrimary} strokeWidth={2.2} strokeLinecap="round" />
    <circle cx={-2} cy={-6} r={2} fill={p.paperBase} />
    <circle cx={-2} cy={-6} r={1} fill={p.inkPrimary} />
    <path d="M 8 2 Q 12 4 14 0" fill="none" stroke={p.paperBase} strokeWidth={1.6} strokeLinecap="round" />
    <path d="M -16 8 Q -8 12 4 10" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.6} />
  </g>
);

const Snake: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -18 16 Q -20 2 -6 2 Q 8 2 8 -8 Q 8 -16 -2 -16 Q -10 -16 -10 -8" fill="none" stroke={p.foliage} strokeWidth={7} strokeLinecap="round" />
    <path d="M -18 16 Q -20 2 -6 2 Q 8 2 8 -8 Q 8 -16 -2 -16 Q -10 -16 -10 -8" fill="none" stroke={shade(p.foliage, 0.18)} strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={-10} cy={-10} r={4.4} fill={p.foliage} />
    <circle cx={-12} cy={-11} r={1.4} fill={p.paperBase} />
    <circle cx={-8} cy={-11} r={1.4} fill={p.paperBase} />
    <path d="M -13 -6 L -10 -4 L -7 -6" fill="none" stroke={p.accentPrimary} strokeWidth={1.2} />
    <path d="M -18 18 Q -12 22 -6 18" fill="none" stroke={p.foliage} strokeWidth={3} strokeLinecap="round" />
  </g>
);

const MouseProp: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -13 4 Q -13 -14 0 -14 Q 13 -14 13 4 Q 13 16 0 16 Q -13 16 -13 4 Z" fill={p.paperBase} stroke={shade(p.paperBase, -0.45)} strokeWidth={1} />
    <path d="M 0 -14 L 0 2" stroke={withAlpha(p.inkSecondary, 0.6)} strokeWidth={1} />
    <rect x={-3.4} y={-9} width={6.8} height={9} rx={3} fill={p.accentSecondary} />
    <path d="M 0 -14 Q 0 -22 8 -22" fill="none" stroke={p.inkSecondary} strokeWidth={1.8} />
  </g>
);

const Rocket: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g transform="rotate(18)">
    <path d="M 0 -24 Q 10 -12 10 4 L 8 14 L -8 14 L -10 4 Q -10 -12 0 -24 Z" fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={1} />
    <path d="M -10 2 L -18 14 L -8 12 Z" fill={p.accentPrimary} />
    <path d="M 10 2 L 18 14 L 8 12 Z" fill={p.accentPrimary} />
    <circle cx={0} cy={-8} r={4.4} fill={p.accentSecondary} stroke={p.inkPrimary} strokeWidth={1} />
    <path d="M -6 14 Q 0 26 6 14" fill={p.goldHighlight} />
    <path d="M -3 14 Q 0 22 3 14" fill={p.accentPrimary} />
  </g>
);

const Globe: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <circle cx={0} cy={-2} r={18} fill={p.water} stroke={shade(p.water, -0.4)} strokeWidth={1} />
    <path d="M 0 -20 V 16 M -18 -2 H 18" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={1} />
    <ellipse cx={0} cy={-2} rx={9} ry={18} fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={0.9} />
    <path d="M -12 -12 Q -4 -8 -6 -2 Q -10 4 -4 8 Q 2 12 4 4 Q 6 -4 12 -6" fill="none" stroke={p.foliage} strokeWidth={4} strokeLinecap="round" />
    <path d="M 0 16 L 0 22 M -10 22 H 10" stroke={p.paperDark} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);

const NeuralNet: React.FC<{ p: ColorPalette }> = ({ p }) => {
  const layers = [
    [-16, -10, 8],
    [-2, -16, -2, 12],
    [12, -8, 8],
  ];
  return (
    <g>
      {layers[0].map((y1) =>
        layers[1].map((y2) => <line key={`a${y1}-${y2}`} x1={-16} y1={y1} x2={-2} y2={y2} stroke={withAlpha(p.accentSecondary, 0.45)} strokeWidth={1} />),
      )}
      {layers[1].map((y1) =>
        layers[2].map((y2) => <line key={`b${y1}-${y2}`} x1={-2} y1={y1} x2={12} y2={y2} stroke={withAlpha(p.accentSecondary, 0.45)} strokeWidth={1} />),
      )}
      {layers[0].map((y) => <circle key={`n0${y}`} cx={-16} cy={y} r={3} fill={p.accentPrimary} />)}
      {layers[1].map((y) => <circle key={`n1${y}`} cx={-2} cy={y} r={3} fill={p.goldHighlight} />)}
      {layers[2].map((y) => <circle key={`n2${y}`} cx={12} cy={y} r={3} fill={p.accentPrimary} />)}
    </g>
  );
};

const Brain: React.FC<{ p: ColorPalette }> = ({ p }) => {
  const brain = mix(p.accentPrimary, p.paperBase, 0.3);
  return (
    <g>
      <path d="M -2 -17 Q -16 -20 -17 -7 Q -22 -3 -17 4 Q -18 16 -5 15 Q 0 20 5 15 Q 18 16 17 4 Q 22 -3 17 -7 Q 16 -20 2 -17 Q 0 -21 -2 -17 Z" fill={brain} stroke={shade(brain, -0.42)} strokeWidth={1} />
      <path d="M 0 -17 Q 1 -2 0 15" fill="none" stroke={shade(brain, -0.32)} strokeWidth={1.5} />
      <g fill="none" stroke={shade(brain, -0.28)} strokeWidth={1.2} strokeLinecap="round">
        <path d="M -13 -11 Q -6 -8 -10 -2 Q -5 2 -11 8" />
        <path d="M 13 -11 Q 6 -8 10 -2 Q 5 2 11 8" />
        <path d="M -4 -13 Q -1 -6 -4 0 Q -1 6 -4 11" />
        <path d="M 4 -13 Q 7 -6 4 0 Q 7 6 4 11" />
      </g>
      <path d="M -12 -12 Q -14 -8 -12 -4" fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
};

const CodeProp: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-22} y={-15} width={44} height={30} rx={3} fill={p.inkPrimary} opacity={0.9} />
    <path d="M -14 -6 L -20 0 L -14 6 M 14 -6 L 20 0 L 14 6 M 4 -8 L -4 8" fill="none" stroke={p.goldHighlight} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={-17} cy={-11} r={1.6} fill={p.accentPrimary} />
    <circle cx={-12} cy={-11} r={1.6} fill={p.foliage} />
    <circle cx={-7} cy={-11} r={1.6} fill={p.goldHighlight} />
  </g>
);

const NetworkProp: React.FC<{ p: ColorPalette }> = ({ p }) => {
  const nodes: Array<[number, number]> = [[0, -16], [-16, 8], [16, 8], [0, 0], [-8, -6], [8, -6]];
  const edges: Array<[number, number]> = [[0, 1], [0, 2], [1, 2], [0, 3], [3, 4], [3, 5], [4, 1], [5, 2]];
  return (
    <g>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={withAlpha(p.accentSecondary, 0.6)} strokeWidth={1.4} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 3 ? 4 : 3} fill={i === 3 ? p.goldHighlight : p.accentPrimary} />
      ))}
    </g>
  );
};

const Satellite: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-6} y={-8} width={12} height={16} rx={2} fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={1} />
    <rect x={-24} y={-6} width={14} height={12} rx={1} fill={p.accentSecondary} />
    <rect x={10} y={-6} width={14} height={12} rx={1} fill={p.accentSecondary} />
    <path d="M -10 -2 H -6 M 6 -2 H 10" stroke={p.paperDark} strokeWidth={1.6} />
    <path d="M 0 -8 Q 0 -16 8 -18" fill="none" stroke={p.paperDark} strokeWidth={1.4} />
    <ellipse cx={9} cy={-19} rx={5} ry={3} fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={0.8} transform="rotate(-30 9 -19)" />
  </g>
);

const RadioWave: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M 0 18 L 0 -10" stroke={p.paperDark} strokeWidth={2.6} strokeLinecap="round" />
    <circle cx={0} cy={-12} r={3.4} fill={p.accentPrimary} />
    {[10, 16, 22].map((r) => (
      <path key={r} d={`M ${-r} ${-12 - r * 0.5} A ${r} ${r} 0 0 1 ${r} ${-12 - r * 0.5}`} fill="none" stroke={withAlpha(p.goldHighlight, 0.8 - r * 0.02)} strokeWidth={1.8} />
    ))}
    <path d="M -14 18 H 14" stroke={p.paperDark} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);

const Abacus: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-22} y={-16} width={44} height={32} rx={2} fill={p.paperDark} />
    <rect x={-18} y={-12} width={36} height={24} fill={p.paperWarm} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <line x1={-18} y1={-6 + r * 7} x2={18} y2={-6 + r * 7} stroke={p.paperDark} strokeWidth={1} />
        {[0, 1, 2, 3].map((c) => (
          <circle key={c} cx={-12 + c * 8} cy={-6 + r * 7} r={2.6} fill={c < 2 ? p.accentPrimary : p.goldHighlight} />
        ))}
      </g>
    ))}
  </g>
);

const Loom: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-20} y={-18} width={40} height={36} rx={2} fill="none" stroke={p.paperDark} strokeWidth={3} />
    {Array.from({ length: 7 }, (_, i) => (
      <line key={i} x1={-16 + i * 5.4} y1={-16} x2={-16 + i * 5.4} y2={16} stroke={i % 2 === 0 ? p.accentPrimary : p.paperBase} strokeWidth={1.6} />
    ))}
    <line x1={-18} y1={2} x2={18} y2={2} stroke={p.goldHighlight} strokeWidth={2.4} />
    <path d="M -6 2 L 6 2 L 0 8 Z" fill={p.goldHighlight} />
  </g>
);

const Differential: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d={gearPath(8, 14, 10)} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={1} transform="translate(-8 2)" />
    <path d={gearPath(8, 14, 10)} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.5)} strokeWidth={1} transform="translate(10 -4)" />
    <rect x={-24} y={14} width={48} height={4} rx={1} fill={p.paperDark} />
    <path d="M -20 14 L -14 4 M 20 14 L 14 4" stroke={p.paperDark} strokeWidth={2} />
  </g>
);

const EniacPanel: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-18} y={-20} width={36} height={40} rx={2} fill={p.paperDark} />
    <rect x={-14} y={-16} width={28} height={32} fill={shade(p.paperDark, 0.12)} />
    {Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 3 }, (_, c) => (
        <g key={`${r}-${c}`}>
          <circle cx={-8 + c * 8} cy={-10 + r * 10} r={2.8} fill={p.paperBase} stroke={p.inkPrimary} strokeWidth={0.6} />
          <line x1={-8 + c * 8} y1={-10 + r * 10} x2={-6 + c * 8} y2={-13 + r * 10} stroke={p.accentPrimary} strokeWidth={1} />
        </g>
      )),
    )}
    <path d="M -12 18 Q -4 10 4 16 Q 10 20 12 12" fill="none" stroke={p.goldHighlight} strokeWidth={1.4} />
  </g>
);

const Supercomputer: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -18 18 L -18 -12 Q 0 -22 18 -12 L 18 18 Z" fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={1} />
    {Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 4 }, (_, c) => (
        <rect key={`${r}-${c}`} x={-13 + c * 7} y={-8 + r * 8} width={4.4} height={4.4} rx={0.8} fill={(r + c) % 3 === 0 ? p.accentPrimary : p.goldHighlight} opacity={0.85} />
      )),
    )}
    <path d="M -14 16 H 14" stroke={p.accentSecondary} strokeWidth={2.4} />
  </g>
);

const Laptop: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -16 -12 L 16 -12 L 16 8 L -16 8 Z" fill={p.inkPrimary} stroke={shade(p.inkPrimary, 0.3)} strokeWidth={1} />
    <rect x={-13} y={-9} width={26} height={14} fill={p.accentSecondary} opacity={0.55} />
    <path d="M -22 8 L 22 8 L 18 14 L -18 14 Z" fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={1} />
    <path d="M -14 11 H 14" stroke={p.inkSecondary} strokeWidth={1} />
  </g>
);

const Phone: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <rect x={-10} y={-22} width={20} height={44} rx={4} fill={p.inkPrimary} />
    <rect x={-7.5} y={-17} width={15} height={30} rx={1.5} fill={p.accentSecondary} opacity={0.65} />
    <circle cx={0} cy={17} r={2} fill={p.paperBase} />
    <path d="M -5 -14 H 5" stroke={p.paperBase} strokeWidth={1} opacity={0.6} />
  </g>
);

const Book: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -22 -12 Q -10 -18 0 -12 Q 10 -18 22 -12 L 22 14 Q 10 8 0 14 Q -10 8 -22 14 Z" fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={1} />
    <path d="M 0 -12 V 14" stroke={p.paperDark} strokeWidth={1.6} />
    {Array.from({ length: 4 }, (_, i) => (
      <g key={i}>
        <line x1={-18} y1={-6 + i * 5} x2={-3} y2={-8 + i * 5} stroke={withAlpha(p.inkSecondary, 0.5)} strokeWidth={0.9} />
        <line x1={3} y1={-8 + i * 5} x2={18} y2={-6 + i * 5} stroke={withAlpha(p.inkSecondary, 0.5)} strokeWidth={0.9} />
      </g>
    ))}
  </g>
);

const CompassProp: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <circle cx={0} cy={0} r={19} fill={p.paperBase} stroke={p.goldHighlight} strokeWidth={3} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <path key={i} d={`M 0 0 L ${Math.cos(a) * 15} ${Math.sin(a) * 15}`} stroke={withAlpha(p.inkSecondary, 0.5)} strokeWidth={i % 2 === 0 ? 1.4 : 0.8} />;
    })}
    <path d="M 0 -15 L 5 0 L 0 15 L -5 0 Z" fill={p.accentPrimary} />
    <circle cx={0} cy={0} r={3} fill={p.goldHighlight} />
  </g>
);

const Microscope: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -14 20 Q -6 18 0 12 L 0 20 Z" fill={p.paperDark} />
    <path d="M 0 18 L 0 -6" stroke={p.paperDark} strokeWidth={4} strokeLinecap="round" />
    <path d="M 0 4 Q 12 0 14 -14" fill="none" stroke={p.paperDark} strokeWidth={4} strokeLinecap="round" />
    <rect x={8} y={-22} width={10} height={14} rx={2} fill={p.goldHighlight} transform="rotate(-18 13 -15)" />
    <circle cx={12} cy={-8} r={4} fill={p.accentSecondary} />
    <rect x={-8} y={4} width={16} height={3} fill={p.goldHighlight} />
  </g>
);

const Telescope: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -22 12 L 18 -10" stroke={p.goldHighlight} strokeWidth={8} strokeLinecap="round" />
    <path d="M -22 12 L 18 -10" stroke={shade(p.goldHighlight, -0.3)} strokeWidth={2} strokeLinecap="round" />
    <ellipse cx={18} cy={-10} rx={3.4} ry={6} fill={p.accentSecondary} transform="rotate(-24 18 -10)" />
    <path d="M -8 4 L -4 18 M 6 -2 L 10 18 M -4 18 H 10" stroke={p.paperDark} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);

const WrenchProp: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g transform="rotate(-30)">
    <rect x={-14} y={-4} width={28} height={8} rx={3} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.45)} strokeWidth={1} />
    <path d="M 14 -8 L 22 -12 L 22 -3 L 14 -1 Z M 14 8 L 22 12 L 22 3 L 14 1 Z" fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.45)} strokeWidth={1} />
    <circle cx={-14} cy={0} r={6} fill="none" stroke={p.accentSecondary} strokeWidth={5} />
  </g>
);

const Moth: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <ellipse cx={0} cy={2} rx={3} ry={12} fill={p.paperDark} />
    <path d="M 0 -2 Q -18 -16 -20 0 Q -18 12 -2 8 Z" fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
    <path d="M 0 -2 Q 18 -16 20 0 Q 18 12 2 8 Z" fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={0.8} />
    <circle cx={-11} cy={-1} r={3} fill={p.paperDark} opacity={0.5} />
    <circle cx={11} cy={-1} r={3} fill={p.paperDark} opacity={0.5} />
    <path d="M -1 -13 Q -6 -20 -10 -18 M 1 -13 Q 6 -20 10 -18" fill="none" stroke={p.paperDark} strokeWidth={1.2} strokeLinecap="round" />
  </g>
);

const Crown: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -20 10 L -22 -10 L -10 -2 L 0 -16 L 10 -2 L 22 -10 L 20 10 Z" fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={1} />
    <rect x={-20} y={10} width={40} height={5} rx={1} fill={shade(p.goldHighlight, -0.2)} />
    <circle cx={-22} cy={-12} r={2.4} fill={p.accentPrimary} />
    <circle cx={0} cy={-18} r={2.6} fill={p.accentPrimary} />
    <circle cx={22} cy={-12} r={2.4} fill={p.accentPrimary} />
  </g>
);

const Flag: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    <path d="M -16 20 L -16 -20" stroke={p.paperDark} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M -14 -18 Q -2 -22 8 -16 Q 16 -12 20 -16 L 18 2 Q 10 -2 2 2 Q -6 6 -14 2 Z" fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={1} />
    <circle cx={0} cy={-8} r={3.4} fill={p.goldHighlight} />
  </g>
);

const Atom: React.FC<{ p: ColorPalette }> = ({ p }) => (
  <g>
    {[0, 60, 120].map((deg) => (
      <ellipse key={deg} cx={0} cy={0} rx={20} ry={7} fill="none" stroke={p.accentSecondary} strokeWidth={1.8} transform={`rotate(${deg})`} />
    ))}
    <circle cx={0} cy={0} r={4} fill={p.accentPrimary} />
    <circle cx={18} cy={-4} r={2.4} fill={p.goldHighlight} />
    <circle cx={-14} cy={10} r={2.2} fill={p.foliage} />
  </g>
);

const PROP_MAP: Record<Exclude<PropStyle, 'none'>, React.FC<{ p: ColorPalette }>> = {
  gear: GearProp,
  'punch-card': PunchCard,
  'paper-tape': PaperTape,
  valve: Valve,
  chip: Chip,
  wafer: Wafer,
  relay: Relay,
  apple: Apple,
  'coffee-cup': CoffeeCup,
  penguin: Penguin,
  gnu: Gnu,
  snake: Snake,
  mouse: MouseProp,
  rocket: Rocket,
  globe: Globe,
  'neural-net': NeuralNet,
  brain: Brain,
  code: CodeProp,
  network: NetworkProp,
  satellite: Satellite,
  'radio-wave': RadioWave,
  abacus: Abacus,
  loom: Loom,
  differential: Differential,
  'eniac-panel': EniacPanel,
  supercomputer: Supercomputer,
  laptop: Laptop,
  phone: Phone,
  book: Book,
  compass: CompassProp,
  microscope: Microscope,
  telescope: Telescope,
  wrench: WrenchProp,
  moth: Moth,
  crown: Crown,
  flag: Flag,
  atom: Atom,
};

export const CharacterProp: React.FC<PropProps> = ({ p, style, x, y, s = 1 }) => {
  if (style === 'none') return null;
  const Draw = PROP_MAP[style];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Draw p={p} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Faint background motifs                                            */
/* ------------------------------------------------------------------ */

export interface MotifProps {
  p: ColorPalette;
  style: MotifStyle;
}

export const CharacterMotif: React.FC<MotifProps> = ({ p, style }) => {
  if (style === 'none') return null;
  const tint = p.accentSecondary;
  const faint = 0.07;

  switch (style) {
    case 'gear':
      return (
        <g opacity={faint} transform="translate(0 -8)">
          <path d={gearPath(12, 84, 70)} fill={tint} />
          <path d={gearPath(9, 52, 42)} fill={tint} transform="translate(62 44)" />
        </g>
      );
    case 'circuit':
      return (
        <g opacity={faint} stroke={tint} strokeWidth={2.2} fill="none">
          <path d="M -86 -34 H -46 V 10 H -18 V 44" />
          <path d="M 86 -44 H 48 V -4 H 20 V 40" />
          <path d="M -70 64 H -30 V 30 H 0" />
          <path d="M 70 58 H 34 V 22" />
          <circle cx={-46} cy={10} r={4} fill={tint} />
          <circle cx={48} cy={-4} r={4} fill={tint} />
          <circle cx={-30} cy={30} r={4} fill={tint} />
        </g>
      );
    case 'binary':
      return (
        <g opacity={faint} fill={tint}>
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 7 }, (_, c) =>
              (r + c) % 2 === 0 ? <rect key={`${r}-${c}`} x={-78 + c * 24} y={-78 + r * 26} width={12} height={12} rx={2} /> : null,
            ),
          )}
        </g>
      );
    case 'neural': {
      const left: Array<[number, number]> = [[-78, -40], [-78, 10], [-78, 58]];
      const mid: Array<[number, number]> = [[-10, -64], [-10, -6], [-10, 52]];
      const right: Array<[number, number]> = [[62, -36], [62, 16]];
      return (
        <g opacity={faint}>
          {left.map(([x1, y1], i) =>
            mid.map(([x2, y2], j) => <line key={`l${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={tint} strokeWidth={1.6} />),
          )}
          {mid.map(([x1, y1], i) =>
            right.map(([x2, y2], j) => <line key={`r${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={tint} strokeWidth={1.6} />),
          )}
          {[...left, ...mid, ...right].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={6} fill={tint} />
          ))}
        </g>
      );
    }
    case 'stars':
      return (
        <g opacity={faint} fill={tint}>
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const r = 58 + (i % 3) * 18;
            const s = 2 + (i % 4);
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r - 8} r={s} />;
          })}
        </g>
      );
    case 'punch-grid':
      return (
        <g opacity={faint} fill={tint}>
          {Array.from({ length: 8 }, (_, r) =>
            Array.from({ length: 8 }, (_, c) =>
              (r * 3 + c * 2) % 5 < 2 ? <circle key={`${r}-${c}`} cx={-70 + c * 20} cy={-66 + r * 19} r={3.2} /> : null,
            ),
          )}
        </g>
      );
    case 'waves':
      return (
        <g opacity={faint} fill="none" stroke={tint} strokeWidth={2.4}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M -92 ${-40 + i * 24} Q -46 ${-58 + i * 24} 0 ${-40 + i * 24} T 92 ${-40 + i * 24}`} />
          ))}
        </g>
      );
    case 'code-lines':
      return (
        <g opacity={faint} stroke={tint} strokeWidth={3} strokeLinecap="round">
          {Array.from({ length: 7 }, (_, i) => (
            <line key={i} x1={-76 + (i % 3) * 14} y1={-70 + i * 20} x2={20 + (i % 4) * 16} y2={-70 + i * 20} />
          ))}
        </g>
      );
    case 'network':
      return (
        <g opacity={faint} stroke={tint} strokeWidth={1.8}>
          {[
            [0, -70], [-72, -30], [72, -30], [-56, 40], [56, 40], [0, 70],
          ].map(([x, y], i) => (
            <g key={i}>
              {i > 0 && <line x1={0} y1={-70} x2={x} y2={y} />}
              <circle cx={x} cy={y} r={5} fill={tint} stroke="none" />
            </g>
          ))}
        </g>
      );
    case 'atom':
      return (
        <g opacity={faint} stroke={tint} strokeWidth={2.4} fill="none" transform="translate(0 -6)">
          {[0, 60, 120].map((deg) => (
            <ellipse key={deg} cx={0} cy={0} rx={88} ry={30} transform={`rotate(${deg})`} />
          ))}
          <circle cx={0} cy={0} r={10} fill={tint} stroke="none" />
        </g>
      );
    case 'chip-grid':
      return (
        <g opacity={faint} stroke={tint} strokeWidth={1.8} fill="none">
          {Array.from({ length: 5 }, (_, i) => (
            <rect key={i} x={-82 + i * 12} y={-82 + i * 12} width={164 - i * 24} height={164 - i * 24} rx={8} />
          ))}
        </g>
      );
    case 'loom-threads':
      return (
        <g opacity={faint} stroke={tint} strokeWidth={1.6}>
          {Array.from({ length: 14 }, (_, i) => (
            <line key={`v${i}`} x1={-84 + i * 13} y1={-84} x2={-84 + i * 13} y2={84} />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={`h${i}`} x1={-84} y1={-70 + i * 26} x2={84} y2={-70 + i * 26} strokeWidth={2.4} />
          ))}
        </g>
      );
    case 'valve-glow':
      return (
        <g opacity={faint} transform="translate(0 -6)">
          <circle cx={0} cy={0} r={84} fill={tint} />
          <circle cx={0} cy={0} r={54} fill={p.paperBase} />
        </g>
      );
    default:
      return null;
  }
};
