import React from 'react';
import type { ColorPalette, SceneObjectSpec } from '@papercraft/project-schema';
import {
  PaperCloudsLayer,
  PaperMountainRange,
  PaperRiver,
  PaperRollingHills,
  PaperTown,
  PaperTree,
} from './LandscapeObjects';
import { PaperCatalogObject } from './CatalogObjects';
import {
  PaperGear,
  PaperLetterAndEnvelope,
  PaperMapSheet,
  PaperTelegraphLine,
  PaperTelegraphMachine,
  type WirePolePoint,
} from './StoryObjects';

export * from './catalog';
export * from './CatalogObjects';
export * from './LandscapeObjects';
export * from './StoryObjects';
export * from './catalog';
export * from './CatalogObjects';

export interface SceneObjectRendererProps {
  spec: SceneObjectSpec;
  palette: ColorPalette;
  frame: number;
  fps: number;
  durationInFrames: number;
  width: number;
}

export const SceneObjectRenderer: React.FC<SceneObjectRendererProps> = ({
  spec,
  palette,
  frame,
  fps,
  durationInFrames,
  width,
}) => {
  if (!spec.visible) return null;
  const progress = frame / Math.max(1, durationInFrames - 1);
  const catalogId = spec.catalogId;

  return (
    <g
      transform={`translate(${spec.x}, ${spec.y}) scale(${spec.scale}) rotate(${spec.rotation})`}
    >
      {catalogId && (
        <PaperCatalogObject
          id={catalogId}
          palette={palette}
          frame={frame}
          fps={fps}
          seed={spec.seed}
          size={typeof spec.props.size === 'number' ? spec.props.size : 180}
        />
      )}
      {spec.kind === 'town' && (
        <PaperTown
          x={0}
          y={0}
          label={typeof spec.props.label === 'string' ? spec.props.label : undefined}
          palette={palette}
          litWindows={spec.props.litWindows !== false}
          frame={frame}
          fps={fps}
          seed={spec.seed}
        />
      )}
      {spec.kind === 'tree' && (
        <PaperTree
          x={0}
          y={0}
          foliageColor={palette.foliage}
          trunkColor={palette.paperDark}
          frame={frame}
          fps={fps}
          seed={spec.seed}
        />
      )}
      {spec.kind === 'mountains' && (
        <PaperMountainRange
          width={width}
          baseY={0}
          peakHeight={typeof spec.props.peakHeight === 'number' ? spec.props.peakHeight : 280}
          color={typeof spec.props.color === 'string' ? spec.props.color : palette.accentSecondary}
          seed={spec.seed}
        />
      )}
      {spec.kind === 'river' && (
        <PaperRiver
          startX={0}
          startY={0}
          endX={typeof spec.props.endX === 'number' ? spec.props.endX : 40}
          endY={typeof spec.props.endY === 'number' ? spec.props.endY : 600}
          color={palette.water}
          frame={frame}
          fps={fps}
        />
      )}
      {spec.kind === 'letter' && (
        <PaperLetterAndEnvelope
          x={0}
          y={0}
          writeProgress={Math.min(1, progress * 1.9)}
          foldProgress={Math.max(0, (progress - 0.52) / 0.42)}
          palette={palette}
        />
      )}
      {spec.kind === 'telegraph' && (
        <PaperTelegraphMachine
          x={0}
          y={0}
          assemblyProgress={Math.min(1, progress * 1.4)}
          tapPhase={frame / Math.max(1, fps)}
          palette={palette}
          frame={frame}
        />
      )}
      {spec.kind === 'wire-network' && (
        <PaperTelegraphLine
          poles={(Array.isArray(spec.props.poles) ? spec.props.poles : []) as WirePolePoint[]}
          unfoldProgress={Math.min(1, progress * 1.3)}
          signalProgress={typeof spec.props.signalProgress === 'number' ? spec.props.signalProgress : 0}
          showSignal={Boolean(spec.props.showSignal)}
          palette={palette}
        />
      )}
      {spec.kind === 'gear' && (
        <PaperGear
          x={0}
          y={0}
          radius={typeof spec.props.radius === 'number' ? spec.props.radius : 48}
          rotationDeg={frame * 1.8}
          color={palette.goldHighlight}
        />
      )}
      {spec.kind === 'map' && (
        <PaperMapSheet
          x={0}
          y={0}
          width={typeof spec.props.width === 'number' ? spec.props.width : 560}
          height={typeof spec.props.height === 'number' ? spec.props.height : 360}
          unfoldProgress={Math.min(1, progress * 1.6)}
          palette={palette}
        />
      )}
    </g>
  );
};

export { PaperCloudsLayer, PaperRollingHills };
