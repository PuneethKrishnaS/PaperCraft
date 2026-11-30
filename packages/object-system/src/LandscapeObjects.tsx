import React from 'react';
import { clamp, createSeededRandom } from '@papercraft/animation-core';
import {
  PaperCutShape,
  generateCutPolygonPath,
  generateDeckledRectPath,
  generateHillPath,
  generateMountainPath,
  generateRiverPath,
} from '@papercraft/paper-materials';
import type { ColorPalette, PaperMaterialSpec } from '@papercraft/project-schema';

function mat(color: string, thickness = 4, elevation = 2, roughness = 0.35): PaperMaterialSpec {
  return {
    id: `inline-${color}`,
    name: color,
    baseColor: color,
    grainIntensity: 0.3,
    fibreDensity: 0.25,
    roughness,
    thicknessPx: thickness,
    shadowElevation: elevation,
    edgeHighlight: 'rgba(255,250,240,0.45)',
    foldCreaseOpacity: 0.22,
  };
}

export const PaperCloudsLayer: React.FC<{
  width: number;
  frame: number;
  fps: number;
  color?: string;
  seed?: number;
}> = ({ width, frame, fps, color = '#FAF4E6', seed = 12 }) => {
  const t = frame / Math.max(1, fps);
  const rand = createSeededRandom(seed);
  const clouds = Array.from({ length: 5 }, (_, i) => {
    const baseX = (i / 5) * (width + 240) - 80;
    const y = 130 + (i % 3) * 115 + rand() * 45;
    const speed = 10 + (i % 3) * 6;
    const scale = 0.78 + (i % 3) * 0.24;
    const x = ((baseX + t * speed) % (width + 320)) - 160;
    return { x, y, scale, id: i };
  });

  const cloudMat = mat(color, 3, 1, 0.25);

  return (
    <g>
      {clouds.map((c) => (
        <g key={c.id} transform={`translate(${c.x.toFixed(1)}, ${c.y.toFixed(1)}) scale(${c.scale})`}>
          <PaperCutShape
            d="M -90 20 Q -95 -10 -60 -15 Q -45 -48 -5 -42 Q 30 -55 55 -22 Q 92 -18 88 18 Z"
            material={cloudMat}
            textured={false}
          />
        </g>
      ))}
    </g>
  );
};

export const PaperMountainRange: React.FC<{
  width: number;
  baseY: number;
  peakHeight: number;
  peaks?: number;
  color: string;
  snowColor?: string;
  seed?: number;
  bottomY?: number;
}> = ({
  width,
  baseY,
  peakHeight,
  peaks = 5,
  color,
  snowColor = '#F5EFE0',
  seed = 33,
  bottomY = 2100,
}) => {
  const { ridgePath, peakCoords } = generateMountainPath(
    width + 300,
    baseY,
    peakHeight,
    peaks,
    seed,
    bottomY,
  );
  const mMat = mat(color, 5, 2, 0.4);

  return (
    <g transform="translate(-150, 0)">
      <PaperCutShape d={ridgePath} material={mMat} />
      {peakCoords.map((p, idx) => (
        <path
          key={idx}
          d={`M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${(p.x - 38).toFixed(1)} ${(p.y + 52).toFixed(1)} L ${(p.x - 10).toFixed(1)} ${(p.y + 42).toFixed(1)} L ${(p.x + 8).toFixed(1)} ${(p.y + 56).toFixed(1)} L ${(p.x + 36).toFixed(1)} ${(p.y + 46).toFixed(1)} Z`}
          fill={snowColor}
          opacity={0.82}
        />
      ))}
    </g>
  );
};

export const PaperRollingHills: React.FC<{
  width: number;
  baseY: number;
  amplitude: number;
  color: string;
  seed?: number;
  bottomY?: number;
}> = ({ width, baseY, amplitude, color, seed = 21, bottomY = 2100 }) => {
  const hillPath = generateHillPath(width + 300, baseY, amplitude, 2.3, seed, bottomY);
  return (
    <g transform="translate(-150, 0)">
      <PaperCutShape d={hillPath} material={mat(color, 4, 2, 0.35)} />
    </g>
  );
};

export const PaperRiver: React.FC<{
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startWidth?: number;
  endWidth?: number;
  color: string;
  frame: number;
  fps: number;
}> = ({
  startX,
  startY,
  endX,
  endY,
  startWidth = 36,
  endWidth = 175,
  color,
  frame,
  fps,
}) => {
  const { fillPath, centerPath } = generateRiverPath(
    startX,
    startY,
    endX,
    endY,
    startWidth,
    endWidth,
    58,
  );
  const t = frame / Math.max(1, fps);
  const dashOffset = -(t * 28);

  return (
    <g>
      <PaperCutShape d={fillPath} material={mat(color, 2, 1, 0.28)} />
      <path
        d={centerPath}
        fill="none"
        stroke="rgba(255,250,240,0.45)"
        strokeWidth={3}
        strokeDasharray="18 26"
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
    </g>
  );
};

export const PaperTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  foliageColor?: string;
  trunkColor?: string;
  frame: number;
  fps: number;
  seed?: number;
}> = ({
  x,
  y,
  scale = 1,
  foliageColor = '#5E6B47',
  trunkColor = '#6E4B3A',
  frame,
  fps,
  seed = 7,
}) => {
  const sway = Math.sin((frame / Math.max(1, fps)) * 1.4 + seed) * 2.2;
  const treeMat = mat(foliageColor, 3, 2, 0.36);
  const crownTop = generateCutPolygonPath(
    [
      { x: 0, y: -96 },
      { x: 26, y: -48 },
      { x: -26, y: -48 },
    ],
    0.25,
    seed,
  );
  const crownBot = generateCutPolygonPath(
    [
      { x: 0, y: -70 },
      { x: 36, y: -18 },
      { x: -36, y: -18 },
    ],
    0.25,
    seed + 3,
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${sway.toFixed(2)})`}>
      <rect x={-5} y={-24} width={10} height={28} fill={trunkColor} />
      <PaperCutShape d={crownBot} material={treeMat} />
      <PaperCutShape d={crownTop} material={treeMat} />
    </g>
  );
};

export const PaperTown: React.FC<{
  x: number;
  y: number;
  scale?: number;
  label?: string;
  palette: ColorPalette;
  litWindows?: boolean;
  frame: number;
  fps: number;
  seed?: number;
}> = ({
  x,
  y,
  scale = 1,
  label,
  palette,
  litWindows = true,
  frame,
  fps,
  seed = 44,
}) => {
  const t = frame / Math.max(1, fps);
  const wallMat = mat(palette.paperBase, 4, 3, 0.3);
  const wallWarmMat = mat(palette.paperWarm, 4, 3, 0.3);
  const roofMat = mat(palette.accentPrimary, 4, 3, 0.32);
  const towerMat = mat(palette.accentSecondary, 4, 3, 0.3);

  const windowColor = litWindows ? palette.goldHighlight : palette.paperDark;
  const smokeY = (t * 22) % 38;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground plinth */}
      <PaperCutShape
        d={generateDeckledRectPath(-145, -8, 290, 26, 0.35, seed)}
        material={mat(palette.paperDark, 4, 2, 0.4)}
      />

      {/* Left cottage */}
      <g transform="translate(-85, 0)">
        <PaperCutShape d={generateDeckledRectPath(-34, -76, 68, 70, 0.25, seed + 1)} material={wallWarmMat} />
        <PaperCutShape
          d={generateCutPolygonPath(
            [
              { x: -42, y: -74 },
              { x: 0, y: -116 },
              { x: 42, y: -74 },
            ],
            0.25,
            seed + 2,
          )}
          material={roofMat}
        />
        <rect x={-18} y={-56} width={14} height={18} fill={windowColor} rx={1} />
        <rect x={6} y={-56} width={14} height={18} fill={windowColor} rx={1} />
        <rect x={-7} y={-28} width={14} height={22} fill={palette.paperDark} />
      </g>

      {/* Center Clock Tower / Town Hall */}
      <g transform="translate(0, 0)">
        {/* Chimney smoke */}
        <circle cx={26} cy={-152 - smokeY} r={6} fill="#FAF4E6" opacity={clamp(1 - smokeY / 38, 0, 0.65)} />
        <circle cx={32} cy={-168 - smokeY * 0.7} r={8} fill="#FAF4E6" opacity={clamp(0.8 - smokeY / 45, 0, 0.5)} />
        <PaperCutShape d={generateDeckledRectPath(-28, -142, 56, 136, 0.25, seed + 4)} material={wallMat} />
        <PaperCutShape
          d={generateCutPolygonPath(
            [
              { x: -34, y: -140 },
              { x: 0, y: -194 },
              { x: 34, y: -140 },
            ],
            0.2,
            seed + 5,
          )}
          material={towerMat}
        />
        <circle cx={0} cy={-110} r={14} fill={palette.paperWarm} stroke={palette.inkPrimary} strokeWidth={2} />
        <line x1={0} y1={-110} x2={0} y2={-118} stroke={palette.inkPrimary} strokeWidth={2} />
        <line x1={0} y1={-110} x2={7} y2={-110} stroke={palette.inkPrimary} strokeWidth={2} />
        <rect x={-10} y={-40} width={20} height={34} rx={8} fill={palette.paperDark} />
      </g>

      {/* Right workshop building */}
      <g transform="translate(86, 0)">
        <PaperCutShape d={generateDeckledRectPath(-38, -84, 76, 78, 0.25, seed + 6)} material={wallMat} />
        <PaperCutShape
          d={generateCutPolygonPath(
            [
              { x: -45, y: -82 },
              { x: 0, y: -120 },
              { x: 45, y: -82 },
            ],
            0.25,
            seed + 7,
          )}
          material={roofMat}
        />
        <rect x={-22} y={-60} width={16} height={20} fill={windowColor} />
        <rect x={6} y={-60} width={16} height={20} fill={windowColor} />
      </g>

      {label && (
        <g transform="translate(0, 38)">
          <rect x={-78} y={-16} width={156} height={30} rx={4} fill={palette.paperBase} stroke={palette.paperDark} strokeWidth={1.5} />
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fill={palette.inkPrimary}
            fontFamily="Georgia, serif"
            fontSize={16}
            fontWeight="bold"
            letterSpacing={1.5}
          >
            {label.toUpperCase()}
          </text>
        </g>
      )}
    </g>
  );
};
