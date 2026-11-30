import React from 'react';
import { createSeededRandom, hashString } from '@papercraft/animation-core';
import { PaperCutShape, generateDeckledRectPath } from '@papercraft/paper-materials';
import type { ColorPalette, PaperMaterialSpec } from '@papercraft/project-schema';
import {
  PAPER_OBJECT_CATALOG,
  type PaperObjectCategory,
  type PaperObjectDefinition,
  type PaperObjectParams,
} from './catalog';
import { DETAILED_ART } from './detail';

export interface PaperCatalogObjectProps {
  id: string;
  palette: ColorPalette;
  frame?: number;
  fps?: number;
  seed?: number;
  size?: number;
}

const DEFINITIONS_BY_ID = new Map(PAPER_OBJECT_CATALOG.map((item) => [item.id, item]));

/** Returns the catalog entry for an id, falling back to the first catalog entry. */
export function getPaperObjectDefinition(id: string): PaperObjectDefinition {
  return DEFINITIONS_BY_ID.get(id) ?? PAPER_OBJECT_CATALOG[0];
}

/** Lists every catalog object, optionally restricted to one category. */
export function listPaperObjects(category?: PaperObjectCategory): PaperObjectDefinition[] {
  return category
    ? PAPER_OBJECT_CATALOG.filter((item) => item.category === category)
    : PAPER_OBJECT_CATALOG.slice();
}

function num(params: PaperObjectParams, key: string, fallback: number): number {
  const value = params[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function text(params: PaperObjectParams, key: string, fallback: string): string {
  const value = params[key];
  return typeof value === 'string' ? value : fallback;
}

function count(params: PaperObjectParams, key: string, fallback: number): number {
  return Math.max(1, Math.min(48, Math.round(num(params, key, fallback))));
}

function material(color: string, thickness = 4, elevation = 2): PaperMaterialSpec {
  return {
    id: `catalog-${color}`,
    name: color,
    baseColor: color,
    grainIntensity: 0.28,
    fibreDensity: 0,
    roughness: 0.32,
    thicknessPx: thickness,
    shadowElevation: elevation,
    edgeHighlight: 'rgba(255,250,240,0.44)',
    foldCreaseOpacity: 0.22,
  };
}

const Cut: React.FC<{
  d: string;
  color: string;
  seed: number;
  thickness?: number;
  elevation?: number;
  fold?: string;
}> = ({ d, color, seed, thickness = 4, elevation = 2, fold }) => (
  <PaperCutShape
    d={d}
    material={material(color, thickness, elevation)}
    textured={false}
    foldCreasePath={fold}
    bevelColor={`rgba(30,22,16,${seed % 2 === 0 ? 0.24 : 0.2})`}
  />
);

function ellipsePath(rx: number, ry: number, cx = 0, cy = 0): string {
  return `M ${(cx).toFixed(2)} ${(cy - ry).toFixed(2)} A ${Math.abs(rx).toFixed(2)} ${Math.abs(ry).toFixed(2)} 0 1 0 ${(cx).toFixed(2)} ${(cy + ry).toFixed(2)} A ${Math.abs(rx).toFixed(2)} ${Math.abs(ry).toFixed(2)} 0 1 0 ${(cx).toFixed(2)} ${(cy - ry).toFixed(2)} Z`;
}

function polygonPath(
  sides: number,
  rx: number,
  ry: number,
  rotationDeg: number,
  jitter = 0,
  rand: () => number = () => 0.5,
): string {
  const pts: string[] = [];
  const rot = (rotationDeg * Math.PI) / 180 - Math.PI / 2;
  for (let i = 0; i < sides; i++) {
    const angle = rot + (i / sides) * Math.PI * 2;
    const dx = (rand() - 0.5) * jitter;
    const dy = (rand() - 0.5) * jitter;
    pts.push(`${(Math.cos(angle) * rx + dx).toFixed(2)},${(Math.sin(angle) * ry + dy).toFixed(2)}`);
  }
  return `M ${pts.join(' L ')} Z`;
}

function starPath(
  points: number,
  rx: number,
  ry: number,
  innerRatio: number,
  rotationDeg: number,
  jitter = 0,
  rand: () => number = () => 0.5,
): string {
  const pts: string[] = [];
  const rot = (rotationDeg * Math.PI) / 180 - Math.PI / 2;
  const inner = Math.max(0.08, Math.min(0.9, innerRatio));
  for (let i = 0; i < points * 2; i++) {
    const angle = rot + (i / (points * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? 1 : inner;
    const dx = (rand() - 0.5) * jitter;
    const dy = (rand() - 0.5) * jitter;
    pts.push(
      `${(Math.cos(angle) * rx * r + dx).toFixed(2)},${(Math.sin(angle) * ry * r + dy).toFixed(2)}`,
    );
  }
  return `M ${pts.join(' L ')} Z`;
}

function gearPath(teeth: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const markers: Array<[number, number]> = [
      [a, innerR],
      [a + step * 0.18, outerR],
      [a + step * 0.54, outerR],
      [a + step * 0.72, innerR],
    ];
    for (const [angle, radius] of markers) {
      pts.push(`${(Math.cos(angle) * radius).toFixed(2)},${(Math.sin(angle) * radius).toFixed(2)}`);
    }
  }
  return `M ${pts.join(' L ')} Z`;
}

function archPath(width: number, height: number, springRatio: number, riseRatio: number): string {
  const rx = width / 2;
  const bottom = height / 2;
  const top = -height / 2;
  const spring = top + height * Math.max(0.15, Math.min(0.85, springRatio));
  const rise = height * Math.max(0.08, Math.min(0.8, riseRatio));
  return `M ${(-rx).toFixed(2)} ${bottom.toFixed(2)} L ${(-rx).toFixed(2)} ${spring.toFixed(2)} A ${rx.toFixed(2)} ${rise.toFixed(2)} 0 0 1 ${rx.toFixed(2)} ${spring.toFixed(2)} L ${rx.toFixed(2)} ${bottom.toFixed(2)} Z`;
}

function wavyBandPath(width: number, height: number, phase: number): string {
  const x = width / 2;
  const y = height / 2;
  return [
    `M ${-x} ${(y * 0.3).toFixed(2)}`,
    `Q ${(-x * 0.5).toFixed(2)} ${(-y + phase).toFixed(2)} ${0} ${(y * 0.1).toFixed(2)}`,
    `T ${x} ${(y * 0.3 - phase * 0.4).toFixed(2)}`,
    `L ${x} ${(y * 0.58).toFixed(2)}`,
    `Q ${(x * 0.5).toFixed(2)} ${(-y * 0.4 + phase).toFixed(2)} ${0} ${(y * 0.42).toFixed(2)}`,
    `T ${-x} ${(y * 0.58 - phase * 0.4).toFixed(2)} Z`,
  ].join(' ');
}

type Archetype =
  | 'roof'
  | 'beacon'
  | 'arcade'
  | 'blades'
  | 'clock'
  | 'windows'
  | 'rings'
  | 'wheels'
  | 'lines'
  | 'wave'
  | 'flora'
  | 'doc'
  | 'gearwork'
  | 'scatter'
  | 'steps'
  | 'arrow'
  | 'flame'
  | 'detail';

const ARCHETYPE_GROUPS: Array<[Archetype, string[]]> = [
  ['roof', ['roof', 'gable', 'eaves', 'cupola', 'dome', 'canvas', 'awning', 'stripes', 'chair', 'bellows', 'iron', 'base', 'bell']],
  ['beacon', ['beam', 'glow', 'lamp', 'bulbs', 'smoke', 'flame']],
  ['arcade', ['arcade', 'crenellation', 'columns', 'lattice', 'weave', 'pins', 'tiles', 'arc', 'lancet']],
  ['blades', ['blades', 'sails', 'petals', 'fronds', 'fan', 'puff', 'branch']],
  ['clock', ['clock', 'watch', 'gauge', 'scale', 'number', 'crest']],
  ['windows', ['windows', 'ruled', 'columns', 'lines', 'grid', 'key', 'keys', 'beads', 'teeth', 'staves', 'crate', 'frame']],
  ['rings', ['ripple', 'compass', 'hub', 'lens', 'mirror', 'crescent', 'rings', 'seal', 'pump', 'needle']],
  ['wheels', ['wheel', 'train', 'carriage', 'bicycle', 'cart', 'axle', 'pulley', 'capstan', 'rollers', 'engine', 'piston', 'grind'],
  ],
  ['lines', ['cables', 'planks', 'hatch', 'speed', 'crease', 'post', 'quill', 'tube', 'fork', 'wrench', 'key', 'crossing', 'arrow'],
  ],
  ['wave', ['wave', 'cascade', 'meander', 'dune', 'spiral', 'hull', 'dirigible', 'sub', 'boat', 'ship'],
  ],
  ['flora', ['foliage', 'conifer', 'droop', 'grain', 'bloom', 'arms', 'crystal', 'snow', 'lava', 'crevasse', 'cap', 'puff', 'fronds'],
  ],
  ['doc', ['flap', 'tear', 'map', 'stamp', 'frame', 'columns', 'ruled', 'lines'],
  ],
  ['gearwork', ['mesh', 'coils', 'press', 'bolt', 'hammer', 'blade', 'grind', 'piston', 'needle', 'teeth'],
  ],
  ['scatter', ['rays', 'dots', 'halftone', 'sparks', 'burst', 'star', 'spark', 'twinkle'],
  ],
  ['steps', ['steps', 'silo', 'tank', 'crate', 'staves', 'stripes', 'tiles', 'layers'],
  ],
  ['arrow', ['arrow', 'direction', 'growth', 'up', 'signal'],
  ],
  ['flame', ['flame', 'candle', 'fire', 'light'],
  ],
];

const ARCHETYPE_BY_VARIANT = new Map<string, Archetype>();
for (const [archetype, variants] of ARCHETYPE_GROUPS) {
  for (const variant of variants) ARCHETYPE_BY_VARIANT.set(variant, archetype);
}
function archetypeOf(variant: string): Archetype {
  return ARCHETYPE_BY_VARIANT.get(variant) ?? 'detail';
}

interface FeatureArgs {
  p: PaperObjectParams;
  w: number;
  h: number;
  primary: string;
  accent: string;
  seed: number;
  rand: () => number;
  pulse: number;
}

function renderFeatures(archetype: Archetype, args: FeatureArgs): React.ReactNode {
  const { p, w, h, primary, accent, seed, rand, pulse } = args;
  const detail = count(p, 'detail', 6);
  const layers = count(p, 'layers', 3);
  const spokes = count(p, 'spokes', 8);
  const teeth = count(p, 'teeth', 10);
  const ratio = Math.max(0.15, Math.min(0.95, num(p, 'ratio', 0.55)));

  switch (archetype) {
    case 'roof': {
      const apex = -h / 2 - h * 0.2;
      return (
        <g>
          <Cut
            d={`M ${(-w * 0.58).toFixed(2)} ${(-h * 0.42).toFixed(2)} L 0 ${apex.toFixed(2)} L ${(w * 0.58).toFixed(2)} ${(-h * 0.42).toFixed(2)} Z`}
            color={accent}
            seed={seed + 1}
          />
          <path d={`M 0 ${apex.toFixed(2)} L 0 ${(-h * 0.42).toFixed(2)}`} stroke={primary} strokeWidth={2} opacity={0.6} />
          {Array.from({ length: Math.min(detail, 10) }, (_, i) => {
            const x = -w * 0.34 + (i / Math.max(1, Math.min(detail, 10) - 1)) * w * 0.68;
            return <rect key={i} x={x - 5} y={h * 0.02} width={10} height={16} rx={2} fill={accent} opacity={0.85} />;
          })}
        </g>
      );
    }
    case 'beacon': {
      const spikes = count(p, 'spikes', 10);
      const cy = -h * 0.3;
      return (
        <g>
          <circle cx={0} cy={cy} r={Math.min(w, h) * 0.3} fill={accent} opacity={pulse} />
          {Array.from({ length: spikes }, (_, i) => {
            const a = (i / spikes) * Math.PI * 2;
            const long = i % 2 === 0;
            const r1 = Math.min(w, h) * (long ? 0.32 : 0.22);
            const r2 = Math.min(w, h) * (long ? 0.58 : 0.42);
            return (
              <line
                key={i}
                x1={(Math.cos(a) * r1).toFixed(2)}
                y1={(cy + Math.sin(a) * r1).toFixed(2)}
                x2={(Math.cos(a) * r2).toFixed(2)}
                y2={(cy + Math.sin(a) * r2).toFixed(2)}
                stroke={accent}
                strokeWidth={long ? 3 : 2}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx={0} cy={cy} r={Math.min(w, h) * 0.14} fill={primary} />
        </g>
      );
    }
    case 'arcade': {
      const bays = Math.min(detail, 12);
      const bayW = w / bays;
      return (
        <g>
          {Array.from({ length: bays }, (_, i) => {
            const x = -w / 2 + bayW * (i + 0.5);
            const bw = bayW * 0.68;
            const bh = h * 0.4;
            return (
              <path
                key={i}
                d={`M ${(x - bw / 2).toFixed(2)} ${(h * 0.42).toFixed(2)} L ${(x - bw / 2).toFixed(2)} ${(h * 0.1).toFixed(2)} A ${(bw / 2).toFixed(2)} ${(bh * 0.45).toFixed(2)} 0 0 1 ${(x + bw / 2).toFixed(2)} ${(h * 0.1).toFixed(2)} L ${(x + bw / 2).toFixed(2)} ${(h * 0.42).toFixed(2)} Z`}
                fill={accent}
                opacity={0.82}
              />
            );
          })}
          <line x1={-w * 0.5} y1={h * 0.46} x2={w * 0.5} y2={h * 0.46} stroke={primary} strokeWidth={3} />
        </g>
      );
    }
    case 'blades': {
      const blades = count(p, 'blades', Math.max(4, Math.min(10, detail)));
      const cy = -h * 0.22;
      const reach = Math.min(w, h) * 0.43;
      return (
        <g transform={`translate(0, ${cy.toFixed(2)})`}>
          {Array.from({ length: blades }, (_, i) => (
            <g key={i} transform={`rotate(${((360 / blades) * i).toFixed(2)})`}>
              <path d={`M 0 0 L ${(reach * 0.22).toFixed(2)} ${(-reach * 0.82).toFixed(2)} L ${(-reach * 0.12).toFixed(2)} ${(-reach).toFixed(2)} Z`} fill={accent} stroke={primary} strokeWidth={1} />
            </g>
          ))}
          <circle cx={0} cy={0} r={Math.min(w, h) * 0.09} fill={primary} stroke={accent} strokeWidth={2} />
        </g>
      );
    }
    case 'clock': {
      const r = Math.min(w, h) * 0.28;
      const cy = -h * 0.12;
      return (
        <g transform={`translate(0, ${cy.toFixed(2)})`}>
          <circle cx={0} cy={0} r={r} fill={primary} stroke={accent} strokeWidth={4} />
          {Array.from({ length: count(p, 'detail', 12) }, (_, i) => {
            const a = (i / count(p, 'detail', 12)) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={(Math.cos(a) * r * 0.78).toFixed(2)}
                y1={(Math.sin(a) * r * 0.78).toFixed(2)}
                x2={(Math.cos(a) * r * 0.9).toFixed(2)}
                y2={(Math.sin(a) * r * 0.9).toFixed(2)}
                stroke={accent}
                strokeWidth={2}
              />
            );
          })}
          <line x1={0} y1={0} x2={(r * 0.52).toFixed(2)} y2={(-r * 0.38).toFixed(2)} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <line x1={0} y1={0} x2={(-r * 0.18).toFixed(2)} y2={(r * 0.6).toFixed(2)} stroke={accent} strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    }
    case 'windows': {
      const cols = Math.min(detail, 12);
      const rows = layers > 2 ? 2 : 1;
      return (
        <g>
          {Array.from({ length: rows }, (_, row) =>
            Array.from({ length: cols }, (_, i) => {
              const x = -w * 0.38 + (i / Math.max(1, cols - 1)) * w * 0.76;
              const y = -h * 0.12 + row * h * 0.22;
              return <rect key={`${row}-${i}`} x={x - w * 0.025} y={y} width={w * 0.05} height={h * 0.11} rx={2} fill={accent} opacity={0.86} />;
            }),
          )}
        </g>
      );
    }
    case 'rings': {
      const rings = count(p, 'rings', 4);
      return (
        <g>
          {Array.from({ length: rings }, (_, i) => {
            const scale = ratio * (0.25 + (i / rings) * 0.75);
            return (
              <ellipse
                key={i}
                cx={0}
                cy={0}
                rx={(w * 0.5 * scale).toFixed(2)}
                ry={(h * 0.5 * scale).toFixed(2)}
                fill="none"
                stroke={i % 2 === 0 ? accent : primary}
                strokeWidth={i === rings - 1 ? 3 : 2}
                opacity={0.85}
              />
            );
          })}
          <circle cx={0} cy={0} r={Math.min(w, h) * 0.06} fill={accent} />
          {text(p, 'variant', '') === 'compass' && (
            <path d={`M 0 ${(-h * 0.4).toFixed(2)} L ${(w * 0.09).toFixed(2)} 0 L 0 ${(h * 0.4).toFixed(2)} L ${(-w * 0.09).toFixed(2)} 0 Z`} fill={accent} />
          )}
        </g>
      );
    }
    case 'wheels': {
      const wheels = Math.min(count(p, 'wheels', 2), 6);
      const r = Math.min(w / (wheels * 2.4), h * 0.3);
      const cy = h * 0.3;
      return (
        <g>
          {Array.from({ length: wheels }, (_, i) => {
            const x = wheels === 1 ? 0 : -w * 0.36 + (i / (wheels - 1)) * w * 0.72;
            return (
              <g key={i} transform={`translate(${x.toFixed(2)}, ${cy.toFixed(2)})`}>
                <circle cx={0} cy={0} r={r} fill={primary} stroke={accent} strokeWidth={3} />
                {Array.from({ length: spokes }, (_, s) => {
                  const a = (s / spokes) * Math.PI * 2;
                  return (
                    <line key={s} x1={0} y1={0} x2={(Math.cos(a) * r * 0.88).toFixed(2)} y2={(Math.sin(a) * r * 0.88).toFixed(2)} stroke={accent} strokeWidth={1.4} />
                  );
                })}
                <circle cx={0} cy={0} r={Math.max(2, r * 0.16)} fill={accent} />
              </g>
            );
          })}
        </g>
      );
    }
    case 'lines': {
      const lines = Math.min(detail, 16);
      return (
        <g>
          {Array.from({ length: lines }, (_, i) => {
            const y = -h * 0.4 + (i / Math.max(1, lines - 1)) * h * 0.8;
            const inset = w * 0.06 * rand();
            return (
              <g key={i}>
                <path
                  d={`M ${(-w / 2 + inset).toFixed(2)} ${y.toFixed(2)} Q 0 ${(y + h * 0.08 * (i % 2 === 0 ? 1 : -1)).toFixed(2)} ${(w / 2 - inset).toFixed(2)} ${y.toFixed(2)}`}
                  fill="none"
                  stroke={i % 2 === 0 ? primary : accent}
                  strokeWidth={i % 3 === 0 ? 3 : 2}
                />
                <circle cx={(-w / 2 + inset).toFixed(2)} cy={y.toFixed(2)} r={2.5} fill={accent} />
              </g>
            );
          })}
        </g>
      );
    }
    case 'wave': {
      const bands = Math.min(detail, 8);
      return (
        <g>
          {Array.from({ length: bands }, (_, i) => (
            <path
              key={i}
              d={wavyBandPath(w * (1 - i * 0.06), h, (i - bands / 2) * h * 0.08)}
              transform={`translate(0, ${((i - bands / 2) * h * 0.12).toFixed(2)})`}
              fill={i % 2 === 0 ? accent : primary}
              opacity={0.5 + (i / bands) * 0.4}
            />
          ))}
        </g>
      );
    }
    case 'flora': {
      const leaves = Math.min(detail, 14);
      return (
        <g>
          <line x1={0} y1={h * 0.5} x2={0} y2={-h * 0.36} stroke={primary} strokeWidth={Math.max(3, w * 0.045)} strokeLinecap="round" />
          {Array.from({ length: leaves }, (_, i) => {
            const t = i / Math.max(1, leaves - 1);
            const y = -h * 0.34 + t * h * 0.7;
            const side = i % 2 === 0 ? 1 : -1;
            const len = w * (0.28 + rand() * 0.16);
            return (
              <path
                key={i}
                d={`M 0 ${y.toFixed(2)} Q ${(side * len * 0.6).toFixed(2)} ${(y - h * 0.13).toFixed(2)} ${(side * len).toFixed(2)} ${(y - h * 0.05).toFixed(2)} Q ${(side * len * 0.5).toFixed(2)} ${(y + h * 0.09).toFixed(2)} 0 ${y.toFixed(2)} Z`}
                fill={accent}
                opacity={0.9}
              />
            );
          })}
        </g>
      );
    }
    case 'doc': {
      const fold = Math.min(w, h) * 0.2;
      const lines = Math.min(detail, 14);
      const folds = Math.min(count(p, 'folds', 2), 4);
      return (
        <g>
          <path d={`M ${(w / 2 - fold).toFixed(2)} ${(-h / 2).toFixed(2)} L ${(w / 2).toFixed(2)} ${(-h / 2 + fold).toFixed(2)} L ${(w / 2).toFixed(2)} ${(-h / 2).toFixed(2)} Z`} fill={accent} opacity={0.9} />
          {Array.from({ length: folds }, (_, i) => (
            <line key={`f${i}`} x1={(-w / 2).toFixed(2)} y1={(-h / 2 + ((i + 1) * h) / (folds + 1)).toFixed(2)} x2={(w / 2).toFixed(2)} y2={(-h / 2 + ((i + 1) * h) / (folds + 1)).toFixed(2)} stroke={accent} strokeWidth={1.4} strokeDasharray="5 4" opacity={0.7} />
          ))}
          {Array.from({ length: lines }, (_, i) => (
            <line key={`l${i}`} x1={(-w * 0.36).toFixed(2)} y1={(-h * 0.34 + (i / lines) * h * 0.5).toFixed(2)} x2={(w * (0.12 + rand() * 0.24)).toFixed(2)} y2={(-h * 0.34 + (i / lines) * h * 0.5).toFixed(2)} stroke={accent} strokeWidth={2} opacity={0.72} />
          ))}
          <circle cx={w * 0.3} cy={h * 0.32} r={Math.min(w, h) * 0.09} fill={accent} opacity={0.8} />
        </g>
      );
    }
    case 'gearwork': {
      const r = Math.min(w, h) * 0.24;
      return (
        <g>
          <g transform={`translate(${(w * 0.2).toFixed(2)}, ${(-h * 0.16).toFixed(2)})`}>
            <path d={gearPath(teeth, r, r * 0.72)} fill={accent} />
            <circle cx={0} cy={0} r={r * 0.24} fill={primary} />
          </g>
          {Array.from({ length: Math.min(detail, 10) }, (_, i) => (
            <rect key={i} x={-w * 0.36} y={h * 0.08 + i * (h * 0.045)} width={w * (0.3 + rand() * 0.4)} height={3} rx={1} fill={accent} opacity={0.8} />
          ))}
        </g>
      );
    }
    case 'scatter': {
      const marks = Math.min(detail, 28);
      return (
        <g>
          {Array.from({ length: marks }, (_, i) => {
            const x = (rand() - 0.5) * w * 0.86;
            const y = (rand() - 0.5) * h * 0.86;
            const r = 1.5 + rand() * Math.min(w, h) * 0.035;
            return i % 3 === 0 ? (
              <path key={i} transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`} d={`M 0 ${(-r * 2).toFixed(2)} L ${(r * 0.5).toFixed(2)} ${(-r * 0.5).toFixed(2)} L ${(r * 2).toFixed(2)} 0 L ${(r * 0.5).toFixed(2)} ${(r * 0.5).toFixed(2)} L 0 ${(r * 2).toFixed(2)} L ${(-r * 0.5).toFixed(2)} ${(r * 0.5).toFixed(2)} L ${(-r * 2).toFixed(2)} 0 L ${(-r * 0.5).toFixed(2)} ${(-r * 0.5).toFixed(2)} Z`} fill={accent} opacity={0.85} />
            ) : (
              <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r={r.toFixed(2)} fill={i % 2 === 0 ? accent : primary} opacity={0.78} />
            );
          })}
        </g>
      );
    }
    case 'steps': {
      const floors = Math.min(layers, 8);
      return (
        <g>
          {Array.from({ length: floors }, (_, i) => (
            <rect
              key={i}
              x={(-w * 0.44 + (i % 2) * w * 0.04).toFixed(2)}
              y={(-h * 0.38 + (i / floors) * h * 0.76).toFixed(2)}
              width={(w * (0.88 - (i % 2) * 0.06)).toFixed(2)}
              height={(h / floors * 0.7).toFixed(2)}
              fill={i % 2 === 0 ? accent : primary}
              opacity={i % 2 === 0 ? 0.5 : 0.85}
            />
          ))}
        </g>
      );
    }
    case 'arrow': {
      const chevrons = Math.min(layers, 6);
      return (
        <g>
          {Array.from({ length: chevrons }, (_, i) => {
            const y = h * 0.3 - (i / chevrons) * h * 0.65;
            const half = w * 0.3 * (1 - i * 0.08);
            return <path key={i} d={`M ${(-half).toFixed(2)} ${(y + h * 0.12).toFixed(2)} L 0 ${y.toFixed(2)} L ${half.toFixed(2)} ${(y + h * 0.12).toFixed(2)} L ${half.toFixed(2)} ${(y + h * 0.18).toFixed(2)} L 0 ${(y + h * 0.06).toFixed(2)} L ${(-half).toFixed(2)} ${(y + h * 0.18).toFixed(2)} Z`} fill={i % 2 === 0 ? accent : primary} opacity={0.9} />;
          })}
        </g>
      );
    }
    case 'flame': {
      return (
        <g>
          <path d={`M 0 ${(-h * 0.52).toFixed(2)} Q ${(w * 0.3).toFixed(2)} ${(-h * 0.1).toFixed(2)} ${(w * 0.14).toFixed(2)} ${(h * 0.14).toFixed(2)} Q 0 ${(h * 0.3).toFixed(2)} ${(-w * 0.14).toFixed(2)} ${(h * 0.14).toFixed(2)} Q ${(-w * 0.3).toFixed(2)} ${(-h * 0.1).toFixed(2)} 0 ${(-h * 0.52).toFixed(2)} Z`} fill={accent} opacity={0.85 + pulse * 0.15} />
          <path d={`M 0 ${(-h * 0.28).toFixed(2)} Q ${(w * 0.1).toFixed(2)} ${(-h * 0.02).toFixed(2)} 0 ${(h * 0.14).toFixed(2)} Q ${(-w * 0.1).toFixed(2)} ${(-h * 0.02).toFixed(2)} 0 ${(-h * 0.28).toFixed(2)} Z`} fill={primary} opacity={0.75} />
        </g>
      );
    }
    case 'detail':
    default: {
      const marks = Math.min(detail, 12);
      return (
        <g>
          {Array.from({ length: marks }, (_, i) => (
            <rect
              key={i}
              x={(-w * 0.38 + (i / Math.max(1, marks - 1)) * w * 0.76).toFixed(2)}
              y={(h * 0.24 + (i % 2) * h * 0.06).toFixed(2)}
              width={(w * 0.05).toFixed(2)}
              height={(h * 0.07).toFixed(2)}
              rx={1}
              fill={accent}
              opacity={0.76}
            />
          ))}
        </g>
      );
    }
  }
}

function renderBody(
  def: PaperObjectDefinition,
  p: PaperObjectParams,
  w: number,
  h: number,
  primary: string,
  accent: string,
  seed: number,
  rand: () => number,
): React.ReactNode {
  const tilt = num(p, 'tilt', 0);
  const points = count(p, 'points', 6);
  const spikes = count(p, 'spikes', points * 2);
  const teeth = count(p, 'teeth', 10);
  const layers = count(p, 'layers', 3);
  const rings = count(p, 'rings', 3);
  const ratio = Math.max(0.1, Math.min(0.95, num(p, 'ratio', 0.55)));
  const jitter = Math.min(w, h) * 0.035;
  const variant = text(p, 'variant', '');
  const archetype = archetypeOf(variant);

  switch (def.shape) {
    case 'star':
      return (
        <g>
          <Cut d={starPath(spikes, w / 2, h / 2, ratio, tilt, jitter, rand)} color={primary} seed={seed} />
          <Cut d={starPath(points, w * 0.28, h * 0.28, ratio * 0.7, tilt + 12, 0)} color={accent} seed={seed + 2} thickness={2} />
        </g>
      );
    case 'gear':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          <Cut d={gearPath(teeth, w / 2, (w / 2) * ratio)} color={primary} seed={seed} />
          <circle cx={0} cy={0} r={(w / 2) * 0.2} fill={accent} stroke={primary} strokeWidth={2} />
          {Array.from({ length: Math.min(count(p, 'detail', 6), 10) }, (_, i) => (
            <circle key={i} cx={0} cy={0} r={(w / 2) * (0.3 + i * 0.05)} fill="none" stroke={accent} strokeWidth={1} opacity={0.4} />
          ))}
        </g>
      );
    case 'circle':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          <Cut d={ellipsePath(w / 2, h / 2)} color={primary} seed={seed} />
          {Array.from({ length: Math.min(rings, 6) }, (_, i) => (
            <ellipse key={i} cx={0} cy={0} rx={(w / 2) * (1 - i * 0.14)} ry={(h / 2) * (1 - i * 0.14)} fill="none" stroke={accent} strokeWidth={1.5} opacity={0.35} />
          ))}
        </g>
      );
    case 'rect':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          <Cut d={generateDeckledRectPath(-w / 2, -h / 2, w, h, 0.1, seed)} color={primary} seed={seed} />
          <path d={`M ${(-w / 2 + w * 0.12).toFixed(2)} ${(-h / 2).toFixed(2)} L ${(w / 2).toFixed(2)} ${(-h / 2).toFixed(2)}`} stroke={accent} strokeWidth={2.5} opacity={0.55} />
        </g>
      );
    case 'polygon':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          <Cut d={polygonPath(points, w / 2, h / 2, 0, jitter, rand)} color={primary} seed={seed} />
          <path d={polygonPath(Math.max(3, points - 1), w * 0.3, h * 0.3, 8, 0)} fill="none" stroke={accent} strokeWidth={2} opacity={0.6} />
        </g>
      );
    case 'arch':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          <Cut d={archPath(w, h, ratio, 0.36)} color={primary} seed={seed} />
          <path d={archPath(w * 0.62, h * 0.62, ratio * 0.75, 0.4)} transform={`translate(0, ${(h * 0.09).toFixed(2)})`} fill={accent} opacity={0.45} />
          <line x1={(-w * 0.48).toFixed(2)} y1={(h * 0.44).toFixed(2)} x2={(w * 0.48).toFixed(2)} y2={(h * 0.44).toFixed(2)} stroke={accent} strokeWidth={3} />
        </g>
      );
    case 'stack':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          {Array.from({ length: Math.min(layers, 9) }, (_, i) => {
            const t = i / Math.max(1, layers - 1);
            const bandH = h / layers;
            const inset = w * (1 - ratio) * t * 0.22;
            return (
              <Cut
                key={i}
                d={generateDeckledRectPath(
                  -w / 2 + inset,
                  -h / 2 + i * bandH,
                  w - inset * 2,
                  bandH * 1.04,
                  0.08,
                  seed + i * 7,
                )}
                color={i % 2 === 0 ? primary : accent}
                seed={seed + i}
                thickness={3}
                elevation={1}
              />
            );
          })}
        </g>
      );
    case 'path':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          <Cut d={wavyBandPath(w, h, h * 0.16 * (rand() > 0.5 ? 1 : -1))} color={primary} seed={seed} />
          <path d={wavyBandPath(w * 0.7, h * 0.55, -h * 0.08)} fill={accent} opacity={0.42} />
        </g>
      );
    case 'linework':
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          <path d={`M ${-w / 2} 0 L ${w / 2} 0`} stroke={primary} strokeWidth={Math.max(3, w * 0.035)} strokeLinecap="round" />
          <circle cx={-w / 2} cy={0} r={Math.max(4, w * 0.045)} fill={accent} />
          <circle cx={w / 2} cy={0} r={Math.max(4, w * 0.045)} fill={accent} />
        </g>
      );
    case 'composite':
    default: {
      const round = archetype === 'beacon' || archetype === 'rings' || archetype === 'flame' || archetype === 'clock' || variant === 'balloon' || variant === 'cap';
      return (
        <g transform={`rotate(${tilt.toFixed(2)})`}>
          {round ? (
            <Cut d={ellipsePath(w / 2, h / 2 * (variant === 'balloon' ? 0.82 : 1))} color={primary} seed={seed} />
          ) : (
            <Cut d={generateDeckledRectPath(-w / 2, -h / 2, w, h, 0.12, seed)} color={primary} seed={seed} />
          )}
          {archetype === 'roof' && (
            <path d={`M ${(-w * 0.56).toFixed(2)} ${(-h * 0.45).toFixed(2)} L 0 ${(-h * 0.68).toFixed(2)} L ${(w * 0.56).toFixed(2)} ${(-h * 0.45).toFixed(2)} Z`} fill={accent} opacity={0.3} />
          )}
          <line x1={(-w * 0.42).toFixed(2)} y1={(h * 0.44).toFixed(2)} x2={(w * 0.42).toFixed(2)} y2={(h * 0.44).toFixed(2)} stroke={accent} strokeWidth={2} opacity={0.5} />
        </g>
      );
    }
  }
}

/**
 * Generic deterministic cut-paper renderer for every entry in PAPER_OBJECT_CATALOG.
 * Geometry depends only on the definition plus `seed`; `frame`/`fps` may modulate
 * a soft glow's opacity but never change the underlying silhouette.
 */
export const PaperCatalogObject: React.FC<PaperCatalogObjectProps> = ({
  id,
  palette,
  frame = 0,
  fps = 30,
  seed,
  size = 160,
}) => {
  const def = getPaperObjectDefinition(id);

  // Bespoke, fully composed artwork (200x200 art box) takes priority.
  const DetailedArt = DETAILED_ART[def.id];
  if (DetailedArt) {
    const effectiveSeed = (seed ?? def.seed) + hashString(def.id);
    const tilt = (((effectiveSeed % 5) + 5) % 5 - 2) * 0.55;
    const drift = (((effectiveSeed % 7) + 7) % 7 - 3) * 0.45;
    return (
      <g
        transform={`rotate(${tilt.toFixed(2)}) translate(${drift.toFixed(2)} ${(-drift).toFixed(2)}) scale(${(size / 200).toFixed(5)})`}
        data-paper-object={def.id}
        data-detail="rich"
        data-seed={effectiveSeed}
      >
        <DetailedArt palette={palette} />
      </g>
    );
  }

  const p = def.params;
  const effectiveSeed = (seed ?? def.seed) + hashString(def.id);
  const rand = createSeededRandom(effectiveSeed);
  const w = Math.max(20, num(p, 'width', 150));
  const h = Math.max(20, num(p, 'height', 150));
  const primary = palette[def.primaryColorKey];
  const accent = palette[def.accentColorKey];
  const scale = size / Math.max(w, h);
  const t = frame / Math.max(1, fps);
  const pulse = 0.2 + 0.05 * Math.sin(t * 3 + (effectiveSeed % 17));
  const archetype = archetypeOf(text(p, 'variant', ''));

  return (
    <g transform={`scale(${scale.toFixed(5)})`} data-paper-object={def.id}>
      {renderBody(def, p, w, h, primary, accent, effectiveSeed, rand)}
      {renderFeatures(archetype, { p, w, h, primary, accent, seed: effectiveSeed, rand, pulse })}
    </g>
  );
};
