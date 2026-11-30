import React from 'react';
import { applyEasing, clamp, lerp } from '@papercraft/animation-core';
import {
  PaperCutShape,
  generateCutPolygonPath,
  generateDeckledRectPath,
} from '@papercraft/paper-materials';
import type { ColorPalette, PaperMaterialSpec } from '@papercraft/project-schema';

function mat(color: string, thickness = 4, elevation = 3, roughness = 0.3): PaperMaterialSpec {
  return {
    id: `story-${color}`,
    name: color,
    baseColor: color,
    grainIntensity: 0.32,
    fibreDensity: 0.28,
    roughness,
    thicknessPx: thickness,
    shadowElevation: elevation,
    edgeHighlight: 'rgba(255,250,240,0.52)',
    foldCreaseOpacity: 0.26,
  };
}

/**
 * Animated paper letter where handwritten ink strokes appear,
 * then the sheet folds horizontally into a wax-sealed envelope.
 */
export const PaperLetterAndEnvelope: React.FC<{
  x: number;
  y: number;
  scale?: number;
  writeProgress: number; // 0..1
  foldProgress: number; // 0..1 (0 = open letter, 1 = sealed envelope)
  palette: ColorPalette;
}> = ({ x, y, scale = 1, writeProgress, foldProgress, palette }) => {
  const f = clamp(foldProgress, 0, 1);
  const w = clamp(writeProgress, 0, 1);
  const sheetMat = mat(palette.paperBase, 4, 3, 0.32);
  const flapMat = mat(palette.paperWarm, 3, 2, 0.3);

  const lines = [
    'M -125 -115 Q -70 -122 -15 -114 T 95 -116',
    'M -125 -80 Q -55 -88 15 -78 T 118 -82',
    'M -125 -45 Q -60 -52 25 -43 T 105 -46',
    'M -125 -10 Q -50 -16 30 -8 T 82 -12',
    'M 25 32 Q 65 22 108 34',
  ];

  // Fold transitions from tall sheet (height 340) into compact envelope (height 180)
  const sheetHeight = lerp(340, 180, applyEasing(f, 'cubicInOut'));
  const topFlapProgress = clamp((f - 0.35) / 0.65, 0, 1);
  const sealScale = clamp((f - 0.72) / 0.28, 0, 1);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Main parchment sheet / envelope body */}
      <PaperCutShape
        d={generateDeckledRectPath(-165, -sheetHeight / 2, 330, sheetHeight, 0.32, 81)}
        material={sheetMat}
        foldCreasePath={f > 0.1 ? `M -158 0 L 158 0` : undefined}
      />

      {/* Handwritten ink lines fading out as letter folds inside */}
      <g opacity={clamp(1 - f * 1.8, 0, 1)}>
        {lines.map((d, idx) => {
          const lineStart = idx / lines.length;
          const lineP = clamp((w - lineStart) * lines.length, 0, 1);
          const pathLen = 260;
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={palette.inkPrimary}
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeDasharray={pathLen}
              strokeDashoffset={pathLen * (1 - lineP)}
            />
          );
        })}
        {/* Quill nib following active writing tip */}
        {w > 0.02 && w < 0.98 && (
          <g
            transform={`translate(${lerp(-120, 110, (w * lines.length) % 1).toFixed(1)}, ${(
              -115 +
              Math.floor(w * lines.length) * 35
            ).toFixed(1)}) rotate(-28)`}
          >
            <path d="M 0 0 L 14 -65 L 26 -58 L 6 0 Z" fill={palette.paperBase} stroke={palette.inkPrimary} strokeWidth={1.5} />
            <path d="M 0 0 L 5 -12 L 8 -10 Z" fill={palette.goldHighlight} />
          </g>
        )}
      </g>

      {/* Envelope triangular top flap folding down */}
      {topFlapProgress > 0.01 && (
        <g opacity={clamp(topFlapProgress * 2, 0, 1)}>
          <PaperCutShape
            d={generateCutPolygonPath(
              [
                { x: -165, y: -sheetHeight / 2 },
                { x: 165, y: -sheetHeight / 2 },
                { x: 0, y: lerp(-sheetHeight / 2 - 80, 18, applyEasing(topFlapProgress, 'cubicOut')) },
              ],
              0.25,
              93,
            )}
            material={flapMat}
          />
        </g>
      )}

      {/* Red-terracotta wax seal stamping onto the envelope */}
      {sealScale > 0.01 && (
        <g transform={`translate(0, 16) scale(${applyEasing(sealScale, 'overshoot').toFixed(3)})`}>
          <circle cx={0} cy={0} r={24} fill={palette.accentPrimary} stroke="#7A321D" strokeWidth={2.5} />
          <circle cx={0} cy={0} r={16} fill="none" stroke="rgba(255,235,210,0.45)" strokeWidth={1.6} />
          <path d="M -6 -5 L 0 -10 L 6 -5 L 6 6 L -6 6 Z" fill={palette.goldHighlight} opacity={0.85} />
        </g>
      )}
    </g>
  );
};

/**
 * Multi-piece cut-paper Morse telegraph machine that can assemble piece by piece
 * and animate its key lever & paper ticker tape.
 */
export const PaperTelegraphMachine: React.FC<{
  x: number;
  y: number;
  scale?: number;
  assemblyProgress: number; // 0..1
  tapPhase: number; // radians/time for Morse tapping
  palette: ColorPalette;
  frame: number;
}> = ({ x, y, scale = 1, assemblyProgress, tapPhase, palette, frame }) => {
  const a = clamp(assemblyProgress, 0, 1);

  const partProgress = (start: number, span = 0.25) =>
    applyEasing(clamp((a - start) / span, 0, 1), 'overshoot');

  const baseP = partProgress(0.0, 0.25);
  const coilP = partProgress(0.2, 0.25);
  const armP = partProgress(0.4, 0.25);
  const keyP = partProgress(0.6, 0.25);
  const tapeP = partProgress(0.75, 0.25);

  // Morse tap motion once assembled
  const keyDown = a > 0.85 ? Math.max(0, Math.sin(tapPhase * 9) * Math.cos(tapPhase * 3.7)) : 0;
  const leverTilt = keyDown * 9;
  const tapeScroll = (frame * 2.2) % 90;

  const woodMat = mat(palette.paperDark, 6, 4, 0.35);
  const brassMat = mat(palette.goldHighlight, 4, 3, 0.2);
  const copperMat = mat(palette.accentPrimary, 4, 3, 0.25);
  const steelMat = mat(palette.accentSecondary, 3, 2, 0.22);
  const tapeMat = mat(palette.paperBase, 2, 1, 0.28);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 1. Wooden Mahogany Base */}
      <g
        opacity={clamp(baseP * 1.8, 0, 1)}
        transform={`translate(0, ${((1 - baseP) * 90).toFixed(1)})`}
      >
        <PaperCutShape
          d={generateDeckledRectPath(-240, 35, 480, 54, 0.3, 121)}
          material={woodMat}
        />
        <PaperCutShape
          d={generateDeckledRectPath(-215, 20, 430, 22, 0.25, 122)}
          material={mat('#875C44', 4, 2, 0.3)}
        />
        {/* Brass corner bolts */}
        <circle cx={-190} cy={52} r={5} fill={palette.goldHighlight} />
        <circle cx={190} cy={52} r={5} fill={palette.goldHighlight} />
      </g>

      {/* 2. Twin Electromagnet Coils */}
      <g
        opacity={clamp(coilP * 1.8, 0, 1)}
        transform={`translate(0, ${((1 - coilP) * -140).toFixed(1)})`}
      >
        <PaperCutShape d={generateDeckledRectPath(-115, -72, 48, 92, 0.22, 123)} material={copperMat} />
        <PaperCutShape d={generateDeckledRectPath(-52, -72, 48, 92, 0.22, 124)} material={copperMat} />
        {/* Wire coil windings */}
        {[-55, -40, -25, -10, 5].map((cy, idx) => (
          <g key={idx}>
            <line x1={-114} y1={cy} x2={-68} y2={cy} stroke={palette.goldHighlight} strokeWidth={2.2} opacity={0.75} />
            <line x1={-51} y1={cy} x2={-5} y2={cy} stroke={palette.goldHighlight} strokeWidth={2.2} opacity={0.75} />
          </g>
        ))}
        {/* Brass coil caps */}
        <rect x={-120} y={-80} width={58} height={10} rx={2} fill={palette.goldHighlight} />
        <rect x={-57} y={-80} width={58} height={10} rx={2} fill={palette.goldHighlight} />
      </g>

      {/* 3. Sounder Lever Arm & Pivot Post */}
      <g
        opacity={clamp(armP * 1.8, 0, 1)}
        transform={`translate(0, ${((1 - armP) * -110).toFixed(1)})`}
      >
        <PaperCutShape d={generateDeckledRectPath(22, -102, 22, 122, 0.2, 125)} material={brassMat} />
        <g transform={`translate(33, -92) rotate(${leverTilt.toFixed(2)})`}>
          <PaperCutShape d={generateDeckledRectPath(-155, -10, 235, 18, 0.2, 126)} material={steelMat} />
          <circle cx={0} cy={0} r={8} fill={palette.goldHighlight} stroke={palette.inkPrimary} strokeWidth={2} />
          {/* Spark contact flash when tapping */}
          {keyDown > 0.55 && (
            <circle cx={-125} cy={8} r={14} fill={palette.goldHighlight} opacity={0.8} filter="url(#signal-glow)" />
          )}
        </g>
      </g>

      {/* 4. Morse Key & Ebonite Knob */}
      <g
        opacity={clamp(keyP * 1.8, 0, 1)}
        transform={`translate(135, ${(20 + (1 - keyP) * -90).toFixed(1)})`}
      >
        <PaperCutShape d={generateDeckledRectPath(-38, -24, 76, 24, 0.2, 127)} material={brassMat} />
        <g transform={`translate(0, ${(keyDown * 8).toFixed(1)})`}>
          <rect x={-58} y={-36} width={110} height={12} rx={3} fill={palette.goldHighlight} />
          <ellipse cx={42} cy={-44} rx={22} ry={11} fill={palette.inkPrimary} />
          <ellipse cx={42} cy={-48} rx={16} ry={5} fill="#46423E" />
        </g>
      </g>

      {/* 5. Unrolling Paper Ticker Tape with Morse Code Dots & Dashes */}
      <g
        opacity={clamp(tapeP * 1.8, 0, 1)}
        transform={`translate(-185, -110) scale(${tapeP.toFixed(3)}, 1)`}
      >
        {/* Paper reel */}
        <circle cx={0} cy={0} r={34} fill={palette.paperWarm} stroke={palette.paperDark} strokeWidth={3} />
        <circle cx={0} cy={0} r={10} fill={palette.goldHighlight} />
        {/* Ticker strip */}
        <PaperCutShape d={generateDeckledRectPath(-40, 22, 230, 32, 0.25, 129)} material={tapeMat} />
        <g transform={`translate(${(-tapeScroll).toFixed(1)}, 38)`}>
          {[0, 45, 90, 135, 180, 225, 270].map((dx, i) => (
            <g key={i} transform={`translate(${dx}, 0)`}>
              <circle cx={0} cy={0} r={3.5} fill={palette.inkPrimary} />
              <rect x={12} y={-3} width={16} height={6} rx={2} fill={palette.inkPrimary} />
              <circle cx={36} cy={0} r={3.5} fill={palette.inkPrimary} />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

export interface WirePolePoint {
  x: number;
  y: number;
}

/**
 * Computes an exact point along a series of sagging catenary telegraph wires,
 * allowing both the Signal Pulse and the Camera Rig to track smoothly along the wire!
 */
export function evaluateWirePathPoint(
  poles: WirePolePoint[],
  progress: number,
  sagPx = 38,
): { x: number; y: number; angleDeg: number } {
  const t = clamp(progress, 0, 1);
  if (poles.length < 2) {
    const p = poles[0] ?? { x: 0, y: 0 };
    return { x: p.x, y: p.y, angleDeg: 0 };
  }
  const segCount = poles.length - 1;
  const scaled = t * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;
  const a = poles[idx];
  const b = poles[idx + 1];

  const cx = (a.x + b.x) / 2;
  const cy = (a.y + b.y) / 2 + sagPx;

  // Quadratic Bezier point
  const inv = 1 - localT;
  const x = inv * inv * a.x + 2 * inv * localT * cx + localT * localT * b.x;
  const y = inv * inv * a.y + 2 * inv * localT * cy + localT * localT * b.y;

  // Derivative for tangent angle
  const dx = 2 * inv * (cx - a.x) + 2 * localT * (b.x - cx);
  const dy = 2 * inv * (cy - a.y) + 2 * localT * (b.y - cy);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  return { x, y, angleDeg };
}

export const PaperTelegraphLine: React.FC<{
  poles: WirePolePoint[];
  unfoldProgress: number; // 0..1
  signalProgress?: number; // 0..1 when signal pulse is active
  showSignal?: boolean;
  palette: ColorPalette;
}> = ({ poles, unfoldProgress, signalProgress = 0, showSignal = false, palette }) => {
  const u = clamp(unfoldProgress, 0, 1);
  const sagPx = 36;

  // Build continuous quadratic Bezier wire path across poles
  const wireSegments = poles.slice(0, -1).map((a, idx) => {
    const b = poles[idx + 1];
    const cx = (a.x + b.x) / 2;
    const cy = (a.y + b.y) / 2 + sagPx;
    return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
  });
  const fullWireD = wireSegments.join(' ');
  const estimatedLength = poles.length * 420;

  const sigPos = showSignal ? evaluateWirePathPoint(poles, signalProgress, sagPx) : null;

  return (
    <g>
      {/* Telegraph poles rising */}
      {poles.map((pole, idx) => {
        const poleThreshold = idx / Math.max(1, poles.length);
        const poleP = applyEasing(clamp((u - poleThreshold * 0.45) / 0.35, 0, 1), 'overshoot');
        return (
          <g
            key={idx}
            opacity={clamp(poleP * 2, 0, 1)}
            transform={`translate(${pole.x}, ${pole.y}) scale(1, ${Math.max(0.05, poleP).toFixed(3)})`}
          >
            {/* Pole post */}
            <rect x={-5} y={0} width={10} height={150} fill={palette.paperDark} />
            {/* Crossarm */}
            <rect x={-26} y={6} width={52} height={8} rx={2} fill="#875C44" />
            {/* Ceramic insulators */}
            <circle cx={-18} cy={4} r={4} fill={palette.paperBase} />
            <circle cx={18} cy={4} r={4} fill={palette.paperBase} />
          </g>
        );
      })}

      {/* Unfolding paper/copper telegraph wire */}
      {u > 0.15 && (
        <path
          d={fullWireD}
          fill="none"
          stroke={palette.inkPrimary}
          strokeWidth={4}
          strokeDasharray={estimatedLength}
          strokeDashoffset={estimatedLength * (1 - clamp((u - 0.15) / 0.85, 0, 1))}
          strokeLinecap="round"
        />
      )}

      {/* Glowing electric signal pulse + trailing sparks */}
      {sigPos && (
        <g filter="url(#signal-glow)">
          {[0.06, 0.03, 0].map((lag, i) => {
            const p = evaluateWirePathPoint(poles, Math.max(0, signalProgress - lag), sagPx);
            const r = i === 2 ? 18 : i === 1 ? 11 : 7;
            const op = i === 2 ? 1 : i === 1 ? 0.65 : 0.35;
            return (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={r}
                fill={i === 2 ? '#FFF6D1' : palette.goldHighlight}
                opacity={op}
              />
            );
          })}
          {/* Outer electrical ring */}
          <circle
            cx={sigPos.x}
            cy={sigPos.y}
            r={30}
            fill="none"
            stroke={palette.goldHighlight}
            strokeWidth={3}
            opacity={0.7}
          />
        </g>
      )}
    </g>
  );
};

export const PaperGear: React.FC<{
  x: number;
  y: number;
  radius: number;
  teeth?: number;
  rotationDeg: number;
  color: string;
}> = ({ x, y, radius, teeth = 10, rotationDeg, color }) => {
  const pts: string[] = [];
  const innerR = radius * 0.78;
  const outerR = radius;
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (i / (teeth * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  const d = `${pts.join(' ')} Z`;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotationDeg.toFixed(2)})`}>
      <PaperCutShape d={d} material={mat(color, 4, 2, 0.2)} />
      <circle cx={0} cy={0} r={radius * 0.26} fill="#2A2826" />
      <circle cx={0} cy={0} r={radius * 0.14} fill="#D4A853" />
    </g>
  );
};

export const PaperMapSheet: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  unfoldProgress: number;
  palette: ColorPalette;
}> = ({ x, y, width, height, unfoldProgress, palette }) => {
  const u = applyEasing(clamp(unfoldProgress, 0, 1), 'cubicOut');
  const curW = lerp(width * 0.25, width, u);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <PaperCutShape
        d={generateDeckledRectPath(-curW / 2, -height / 2, curW, height, 0.35, 201)}
        material={mat(palette.paperBase, 5, 3, 0.35)}
        foldCreasePath={`M 0 ${-height / 2 + 12} L 0 ${height / 2 - 12} M ${-curW / 4} ${-height / 2 + 12} L ${-curW / 4} ${height / 2 - 12} M ${curW / 4} ${-height / 2 + 12} L ${curW / 4} ${height / 2 - 12}`}
      />
      <g opacity={clamp((u - 0.3) * 1.8, 0, 1)}>
        <path
          d={`M ${-curW * 0.34} ${-height * 0.2} Q ${-curW * 0.05} ${height * 0.1} ${curW * 0.32} ${-height * 0.14}`}
          fill="none"
          stroke={palette.accentPrimary}
          strokeWidth={4}
          strokeDasharray="10 8"
        />
        <circle cx={-curW * 0.34} cy={-height * 0.2} r={10} fill={palette.accentSecondary} />
        <circle cx={curW * 0.32} cy={-height * 0.14} r={10} fill={palette.accentPrimary} />
      </g>
    </g>
  );
};
