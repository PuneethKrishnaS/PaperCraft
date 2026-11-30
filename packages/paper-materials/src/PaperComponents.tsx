import React from 'react';
import type { ColorPalette, LightingConfig, PaperMaterialSpec } from '@papercraft/project-schema';
import { generateDeckledRectPath } from './pathGenerators';

export const PaperSvgDefs: React.FC<{ shadowColor?: string }> = ({
  shadowColor = '#241B14',
}) => {
  return (
    <defs>
      {/* Subtle organic cotton-rag paper grain (avoiding noisy grit) */}
      <filter id="paper-grain-soft" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves={3}
          seed={11}
          result="noise"
        />
        <feDiffuseLighting
          in="noise"
          lightingColor="#FFFDF8"
          surfaceScale={1.15}
          diffuseConstant={0.96}
          result="light"
        >
          <feDistantLight azimuth={42} elevation={62} />
        </feDiffuseLighting>
        <feBlend in="SourceGraphic" in2="light" mode="multiply" result="textured" />
        <feComposite in="textured" in2="SourceAlpha" operator="in" />
      </filter>

      {/* Finer textured cardstock filter for foreground props */}
      <filter id="paper-grain-card" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.065"
          numOctaves={2}
          seed={29}
          result="noise"
        />
        <feDiffuseLighting
          in="noise"
          lightingColor="#FFF9EC"
          surfaceScale={0.85}
          diffuseConstant={0.98}
          result="light"
        >
          <feDistantLight azimuth={38} elevation={66} />
        </feDiffuseLighting>
        <feBlend in="SourceGraphic" in2="light" mode="multiply" result="textured" />
        <feComposite in="textured" in2="SourceAlpha" operator="in" />
      </filter>

      {/* Soft cast shadows at 4 elevation levels */}
      <filter id="paper-shadow-1" x="-20%" y="-20%" width="145%" height="145%">
        <feDropShadow dx={3} dy={5} stdDeviation={4} floodColor={shadowColor} floodOpacity={0.22} />
      </filter>
      <filter id="paper-shadow-2" x="-20%" y="-20%" width="150%" height="150%">
        <feDropShadow dx={6} dy={10} stdDeviation={8} floodColor={shadowColor} floodOpacity={0.28} />
      </filter>
      <filter id="paper-shadow-3" x="-25%" y="-25%" width="160%" height="160%">
        <feDropShadow dx={10} dy={16} stdDeviation={13} floodColor={shadowColor} floodOpacity={0.34} />
      </filter>
      <filter id="paper-shadow-4" x="-30%" y="-30%" width="170%" height="170%">
        <feDropShadow dx={14} dy={24} stdDeviation={18} floodColor={shadowColor} floodOpacity={0.42} />
      </filter>

      {/* Warm amber glow for telegraph electric signal pulses and lit town windows */}
      <filter id="signal-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Subtle horizontal paper fibre pattern */}
      <pattern id="paper-fibres" width="120" height="120" patternUnits="userSpaceOnUse">
        <path
          d="M 8 18 Q 28 15 44 19 M 65 42 Q 86 45 108 39 M 18 78 Q 42 74 58 80 M 72 102 Q 95 98 114 104"
          stroke="rgba(90, 70, 50, 0.06)"
          strokeWidth="0.9"
          fill="none"
        />
      </pattern>
    </defs>
  );
};

export interface PaperShapeProps {
  d: string;
  material: PaperMaterialSpec;
  castShadow?: boolean;
  textured?: boolean;
  foldCreasePath?: string;
  bevelColor?: string;
}

/**
 * Renders a layered physical paper cutout with:
 * - Soft directional cast shadow
 * - Cut-edge thickness bevel
 * - Textured base paper fill + subtle fibre overlay + inner edge highlight
 * - Optional scored fold line
 */
export const PaperCutShape: React.FC<PaperShapeProps> = ({
  d,
  material,
  castShadow = true,
  textured = true,
  foldCreasePath,
  bevelColor = 'rgba(30, 22, 16, 0.24)',
}) => {
  const shadowFilter = castShadow
    ? `url(#paper-shadow-${Math.max(1, Math.min(4, Math.round(material.shadowElevation || 2)))})`
    : undefined;
  const thickness = material.thicknessPx;

  return (
    <g filter={shadowFilter}>
      {thickness > 0 && (
        <path
          d={d}
          transform={`translate(${(thickness * 0.45).toFixed(1)}, ${thickness.toFixed(1)})`}
          fill={bevelColor}
        />
      )}
      <path
        d={d}
        fill={material.baseColor}
        filter={textured ? 'url(#paper-grain-soft)' : undefined}
      />
      {material.fibreDensity > 0.15 && (
        <path d={d} fill="url(#paper-fibres)" opacity={material.fibreDensity} />
      )}
      <path
        d={d}
        fill="none"
        stroke={material.edgeHighlight}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {foldCreasePath && (
        <path
          d={foldCreasePath}
          fill="none"
          stroke={`rgba(40, 28, 18, ${material.foldCreaseOpacity})`}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
      )}
    </g>
  );
};

export interface PaperCardProps {
  x: number;
  y: number;
  width: number;
  height: number;
  material: PaperMaterialSpec;
  seed?: number;
  showFoldLine?: boolean;
  children?: React.ReactNode;
}

export const PaperCard: React.FC<PaperCardProps> = ({
  x,
  y,
  width,
  height,
  material,
  seed = 101,
  showFoldLine = false,
  children,
}) => {
  const path = generateDeckledRectPath(x, y, width, height, material.roughness, seed);
  const foldPath = showFoldLine
    ? `M ${x + 12} ${y + height * 0.5} L ${x + width - 12} ${y + height * 0.5}`
    : undefined;
  return (
    <g>
      <PaperCutShape d={path} material={material} foldCreasePath={foldPath} />
      {children}
    </g>
  );
};

export interface LightingOverlayProps {
  width: number;
  height: number;
  lighting: LightingConfig;
  palette: ColorPalette;
}

/**
 * Applies studio directional light falloff, atmospheric warmth, and subtle paper-theatre vignette.
 */
export const LightingOverlay: React.FC<LightingOverlayProps> = ({
  width,
  height,
  lighting,
  palette,
}) => {
  const warmthTint =
    lighting.warmth >= 0
      ? `rgba(255, 214, 150, ${(lighting.warmth * 0.16).toFixed(3)})`
      : `rgba(110, 155, 195, ${(Math.abs(lighting.warmth) * 0.18).toFixed(3)})`;

  const angleRad = (lighting.lightAngleDeg * Math.PI) / 180;
  const x1 = 50 + Math.cos(angleRad) * 50;
  const y1 = 50 + Math.sin(angleRad) * 50;
  const x2 = 50 - Math.cos(angleRad) * 50;
  const y2 = 50 - Math.sin(angleRad) * 50;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      <defs>
        <linearGradient id="dir-light-grad" x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`}>
          <stop offset="0%" stopColor="rgba(255, 246, 224, 0.18)" />
          <stop offset="55%" stopColor="rgba(255, 246, 224, 0.0)" />
          <stop offset="100%" stopColor={palette.shadowColor} stopOpacity={lighting.shadowStrength * 0.38} />
        </linearGradient>
        <radialGradient id="studio-vignette" cx="50%" cy="46%" r="72%">
          <stop offset="55%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor={palette.shadowColor} stopOpacity={lighting.vignette * 0.72} />
        </radialGradient>
      </defs>
      <rect width={width} height={height} fill={warmthTint} />
      <rect width={width} height={height} fill="url(#dir-light-grad)" />
      <rect width={width} height={height} fill="url(#studio-vignette)" />
    </svg>
  );
};
