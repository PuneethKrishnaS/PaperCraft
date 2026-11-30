import React from 'react';
import { clamp, lerp } from '@papercraft/animation-core';
import { PaperCutShape, generateDeckledRectPath } from '@papercraft/paper-materials';
import type {
  CharacterDefinition,
  PaperMaterialSpec,
  SceneCharacterSpec,
} from '@papercraft/project-schema';

export * from './catalog';
export * from './detail';
export * from './FamousCharacters';

export interface PaperCharacterProps {
  definition: CharacterDefinition;
  spec: SceneCharacterSpec;
  frame: number;
  fps: number;
  durationInFrames: number;
  shadowColor?: string;
}

function makeMat(id: string, color: string, elevation = 3): PaperMaterialSpec {
  return {
    id,
    name: id,
    baseColor: color,
    grainIntensity: 0.3,
    fibreDensity: 0.25,
    roughness: 0.3,
    thicknessPx: 3,
    shadowElevation: elevation,
    edgeHighlight: 'rgba(255,250,240,0.45)',
    foldCreaseOpacity: 0.2,
  };
}

/**
 * Articulated cut-paper puppet character with brass-brad pivot joints,
 * consistent identity proportions, and expressive facial animation.
 */
export const PaperCharacter: React.FC<PaperCharacterProps> = ({
  definition,
  spec,
  frame,
  fps,
  durationInFrames,
  shadowColor = '#241B14',
}) => {
  const startFrame = Math.round(spec.startSec * fps);
  const actFrames = spec.durationSec
    ? Math.max(1, Math.round(spec.durationSec * fps))
    : Math.max(1, durationInFrames - startFrame);

  const localFrame = Math.max(0, frame - startFrame);
  const tSec = localFrame / Math.max(1, fps);
  const moveProgress = clamp(localFrame / actFrames, 0, 1);

  const curX = spec.toX !== undefined ? lerp(spec.fromX, spec.toX, moveProgress) : spec.fromX;
  const curY = spec.toY !== undefined ? lerp(spec.fromY, spec.toY, moveProgress) : spec.fromY;

  const isWalking = spec.action === 'walk' || (spec.action === 'carry-letter' && spec.toX !== undefined && Math.abs(spec.toX - spec.fromX) > 4);
  const walkCycle = tSec * 5.6;
  const walkBob = isWalking ? Math.abs(Math.sin(walkCycle)) * 7 : Math.sin(tSec * 1.8) * 1.6;
  const legSwing = isWalking ? Math.sin(walkCycle) * 26 : 0;
  const armSwing = isWalking ? -Math.sin(walkCycle) * 22 : 0;

  const dirFlip = spec.facing === 'left' ? -1 : 1;

  // Natural blinking every ~3.1 seconds for ~0.13 seconds
  const blinkMod = (tSec + 0.7) % 3.1;
  const isBlinking = blinkMod > 2.95;

  // Eye look offset
  const lookOffset =
    spec.lookAt === 'right'
      ? 3
      : spec.lookAt === 'left'
        ? -3
        : spec.lookAt === 'up'
          ? 0
          : 0;
  const lookOffsetY = spec.lookAt === 'up' ? -2.2 : spec.lookAt === 'down' ? 2.2 : 0;

  // Head tilt by expression
  const headTilt =
    spec.expression === 'curious'
      ? -6 + Math.sin(tSec * 2) * 2
      : spec.expression === 'thoughtful'
        ? 5
        : spec.expression === 'amazed'
          ? -4
          : Math.sin(tSec * 1.4) * 1.5;

  // Action-specific arm angles
  let frontArmDeg = armSwing;
  let backArmDeg = -armSwing;
  if (spec.action === 'point') {
    frontArmDeg = -78;
    backArmDeg = 12;
  } else if (spec.action === 'carry-letter') {
    frontArmDeg = -48 + Math.sin(walkCycle) * 4;
    backArmDeg = -34;
  } else if (spec.action === 'operate-key') {
    frontArmDeg = -44 + Math.sin(tSec * 15) * 11;
    backArmDeg = 16;
  } else if (spec.action === 'wave') {
    frontArmDeg = -115 + Math.sin(tSec * 7) * 18;
  }

  const coatMat = makeMat('char-coat', definition.coatColor, 3);
  const trouserMat = makeMat('char-trouser', definition.trouserColor, 2);
  const skinMat = makeMat('char-skin', definition.skinColor, 3);
  const hatMat = makeMat('char-hat', '#2A2826', 3);

  const torsoPath = generateDeckledRectPath(-24, -98, 48, 76, 0.25, 17, 14);
  const legPath = generateDeckledRectPath(-9, 0, 18, 68, 0.2, 23, 14);
  const armPath = generateDeckledRectPath(-8, 0, 16, 56, 0.2, 31, 14);

  const scaleFactor = (definition.heightPx / 210) * spec.scale;

  return (
    <g
      transform={`translate(${curX.toFixed(2)}, ${(curY - walkBob).toFixed(2)}) scale(${(dirFlip * scaleFactor).toFixed(3)}, ${scaleFactor.toFixed(3)})`}
      style={{ filter: `drop-shadow(4px 10px 8px ${shadowColor}55)` }}
    >
      {/* Back leg */}
      <g transform={`translate(-8, -26) rotate(${(-legSwing).toFixed(2)})`}>
        <PaperCutShape d={legPath} material={trouserMat} castShadow={false} />
        <ellipse cx={2} cy={70} rx={13} ry={6} fill="#231D19" />
      </g>

      {/* Back arm */}
      <g transform={`translate(-14, -90) rotate(${backArmDeg.toFixed(2)})`}>
        <PaperCutShape d={armPath} material={coatMat} castShadow={false} />
        <circle cx={0} cy={58} r={7} fill={definition.skinColor} />
      </g>

      {/* Front leg */}
      <g transform={`translate(8, -26) rotate(${legSwing.toFixed(2)})`}>
        <PaperCutShape d={legPath} material={trouserMat} castShadow={false} />
        <ellipse cx={3} cy={70} rx={14} ry={6} fill="#1E1814" />
        {/* Brass brad joint */}
        <circle cx={0} cy={4} r={3.5} fill="#D4A853" stroke="#7A5A20" strokeWidth={1} />
      </g>

      {/* Torso / Coat */}
      <PaperCutShape d={torsoPath} material={coatMat} castShadow={false} />
      {/* Lapel & buttons */}
      <path d="M -8 -96 L 0 -64 L 10 -96" fill="none" stroke="rgba(255,248,230,0.35)" strokeWidth={2} />
      <circle cx={3} cy={-56} r={2.4} fill="#D4A853" />
      <circle cx={3} cy={-42} r={2.4} fill="#D4A853" />

      {/* Optional leather satchel */}
      {definition.accessory === 'satchel' && (
        <g transform="translate(-14, -52)">
          <line x1={6} y1={-40} x2={-2} y2={2} stroke="#5B3B28" strokeWidth={4} />
          <rect x={-16} y={0} width={28} height={24} rx={3} fill="#7B4F35" stroke="#472C1C" strokeWidth={1.5} />
          <path d="M -16 0 L -2 12 L 12 0" fill="#8C5C3F" />
          <circle cx={-2} cy={12} r={2.2} fill="#D4A853" />
        </g>
      )}

      {/* Head */}
      <g transform={`translate(0, -124) rotate(${headTilt.toFixed(2)})`}>
        {/* Neck */}
        <rect x={-7} y={14} width={14} height={14} fill={definition.skinColor} />
        {/* Cut-paper head */}
        <circle cx={0} cy={0} r={24} fill={skinMat.baseColor} stroke={skinMat.edgeHighlight} strokeWidth={1.5} />
        {/* Hair */}
        <path
          d="M -23 -4 C -24 -22, 10 -28, 22 -12 C 12 -15, -6 -16, -18 -2 Z"
          fill={definition.hairColor}
        />
        {/* Eyes */}
        {isBlinking ? (
          <>
            <line x1={2 + lookOffset} y1={-2} x2={9 + lookOffset} y2={-2} stroke="#2A2826" strokeWidth={2.2} />
            <line x1={13 + lookOffset} y1={-2} x2={19 + lookOffset} y2={-2} stroke="#2A2826" strokeWidth={2.2} />
          </>
        ) : (
          <>
            <circle cx={5 + lookOffset} cy={-2 + lookOffsetY} r={2.6} fill="#2A2826" />
            <circle cx={16 + lookOffset} cy={-2 + lookOffsetY} r={2.6} fill="#2A2826" />
          </>
        )}
        {/* Nose & subtle brow */}
        <path d="M 12 -6 L 17 -7" stroke="#4A3728" strokeWidth={1.5} strokeLinecap="round" />
        <path d="M 13 0 L 17 5 L 13 6" fill="none" stroke="#8C6C53" strokeWidth={1.6} strokeLinecap="round" />
        {/* Mouth expression */}
        {spec.expression === 'amazed' ? (
          <circle cx={11} cy={12} r={3} fill="#6E4B3A" />
        ) : (
          <path d="M 6 11 Q 11 14 16 11" fill="none" stroke="#6E4B3A" strokeWidth={1.8} strokeLinecap="round" />
        )}

        {/* Hat */}
        {definition.hatStyle === 'bowler' && (
          <g transform="translate(0, -18)">
            <path d="M -20 4 Q 0 -22 20 4 Z" fill={hatMat.baseColor} />
            <rect x={-26} y={2} width={52} height={6} rx={3} fill="#1F1D1B" />
            <rect x={-19} y={-2} width={38} height={4} fill="#8B5A3C" />
          </g>
        )}
        {definition.hatStyle === 'top-hat' && (
          <g transform="translate(0, -20)">
            <rect x={-16} y={-22} width={32} height={24} rx={2} fill={hatMat.baseColor} />
            <rect x={-26} y={0} width={52} height={6} rx={3} fill="#1F1D1B" />
            <rect x={-16} y={-5} width={32} height={5} fill="#B85A3A" />
          </g>
        )}
        {definition.hatStyle === 'cap' && (
          <g transform="translate(2, -16)">
            <path d="M -20 4 Q -2 -14 20 2 Z" fill="#4A6572" />
            <path d="M 10 2 L 29 5 L 12 7 Z" fill="#2C3E4A" />
          </g>
        )}
      </g>

      {/* Front arm */}
      <g transform={`translate(8, -88) rotate(${frontArmDeg.toFixed(2)})`}>
        <PaperCutShape d={armPath} material={coatMat} castShadow={false} />
        <circle cx={0} cy={58} r={7.5} fill={definition.skinColor} />
        <circle cx={0} cy={5} r={3.5} fill="#D4A853" stroke="#7A5A20" strokeWidth={1} />

        {/* Carried paper envelope when carrying letter */}
        {spec.action === 'carry-letter' && (
          <g transform="translate(6, 50) rotate(22)">
            <rect x={-18} y={-12} width={36} height={24} fill="#F4ECD8" stroke="#6E4B3A" strokeWidth={1.6} />
            <path d="M -18 -12 L 0 2 L 18 -12" fill="#E5D5B7" stroke="#6E4B3A" strokeWidth={1.3} />
            <circle cx={0} cy={2} r={3.5} fill="#B85A3A" />
          </g>
        )}
      </g>
    </g>
  );
};
