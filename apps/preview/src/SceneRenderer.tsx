import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { applyEasing, clamp } from '@papercraft/animation-core';
import type { CharacterDefinition, Project, SceneDefinition } from '@papercraft/project-schema';
import { computeAspectFit, defaultSceneRegistry, DESIGN_HEIGHT, DESIGN_WIDTH } from '@papercraft/scene-templates';
import { SubtitleOverlay, buildWordTimings, wrapUnicodeLines, type SubtitleCue } from '@papercraft/subtitle-engine';
import { resolvePalette } from '@papercraft/theme-paper-craft';

export interface SceneRendererProps {
  scene: SceneDefinition;
  paletteId: string;
  charactersCatalog: CharacterDefinition[];
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
  paletteId,
  charactersCatalog,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const durationInFrames = Math.max(1, Math.round(scene.durationSec * fps));
  const palette = resolvePalette(paletteId);
  const TemplateComponent = defaultSceneRegistry.get(scene.template);

  // Compute paper-craft transition in/out overlays
  const inFrames = Math.round((scene.transitionIn?.durationSec ?? 0) * fps);
  const outFrames = Math.round((scene.transitionOut?.durationSec ?? 0) * fps);

  const inP = inFrames > 0 ? applyEasing(clamp(frame / inFrames, 0, 1), 'cubicOut') : 1;
  const outP =
    outFrames > 0
      ? applyEasing(clamp((durationInFrames - 1 - frame) / outFrames, 0, 1), 'cubicIn')
      : 1;

  const isFoldIn = scene.transitionIn?.type === 'paper-fold' && inP < 1;
  const isFoldOut = scene.transitionOut?.type === 'paper-fold' && outP < 1;
  const isWipeIn = scene.transitionIn?.type === 'pan-wipe' && inP < 1;
  const fit = computeAspectFit(width, height);

  return (
    <AbsoluteFill>
      {/* Paper matte fills non-native aspect ratios instead of distorting the diorama. */}
      {!fit.isNative && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 42%, ${palette.paperWarm} 0%, ${palette.paperDark} 130%)`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: fit.offsetX,
          top: fit.offsetY,
          width: fit.isNative ? width : DESIGN_WIDTH,
          height: fit.isNative ? height : DESIGN_HEIGHT,
          transformOrigin: 'top left',
          transform: fit.isNative ? undefined : `scale(${fit.scale})`,
          overflow: 'hidden',
          boxShadow: fit.isNative ? undefined : `0 0 60px 12px ${palette.shadowColor}66`,
        }}
      >
        <TemplateComponent
          scene={scene}
          palette={palette}
          charactersCatalog={charactersCatalog}
          width={fit.isNative ? width : DESIGN_WIDTH}
          height={fit.isNative ? height : DESIGN_HEIGHT}
          frame={frame}
          fps={fps}
          durationInFrames={durationInFrames}
        />
      </div>

      {/* Smooth paper-fold transition shutter */}
      {isFoldIn && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: palette.paperWarm,
            transformOrigin: 'left center',
            transform: `perspective(1800px) rotateY(${(-90 * inP).toFixed(2)}deg)`,
            opacity: 1 - inP,
            boxShadow: `18px 0 40px ${palette.shadowColor}66`,
            pointerEvents: 'none',
          }}
        />
      )}

      {isFoldOut && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: palette.paperWarm,
            transformOrigin: 'right center',
            transform: `translateX(${(width * outP).toFixed(1)}px)`,
            opacity: (1 - outP) * 0.92,
            boxShadow: `-18px 0 40px ${palette.shadowColor}66`,
            pointerEvents: 'none',
          }}
        />
      )}

      {isWipeIn && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: palette.paperBase,
            transform: `translateX(${(-width * inP).toFixed(1)}px)`,
            boxShadow: `12px 0 28px ${palette.shadowColor}55`,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Subtle cross-fade warmth */}
      {scene.transitionIn?.type === 'cross-fade' && inP < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: palette.paperBase,
            opacity: (1 - inP) * 0.65,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export type SingleSceneCompositionProps = {
  project: Project;
  sceneId: string;
} & Record<string, unknown>;

export const SingleSceneComposition: React.FC<SingleSceneCompositionProps> = ({
  project,
  sceneId,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const scene = project.scenes.find((s) => s.id === sceneId) ?? project.scenes[0];
  const currentSec = frame / Math.max(1, fps);

  const localCues: SubtitleCue[] = React.useMemo(() => {
    if (!scene.subtitle.enabled) return [];
    const text = (scene.subtitle.overrideText ?? scene.narrationSegment.text).trim();
    if (!text) return [];
    const startSec = 0.12;
    const endSec = Math.max(startSec + 0.3, scene.durationSec - 0.12);
    return [
      {
        index: 1,
        startSec,
        endSec,
        text,
        lines: wrapUnicodeLines(text, project.subtitleStyle.maxCharsPerLine),
        words: buildWordTimings({
          ...scene.narrationSegment,
          text,
          startSec,
          endSec,
        }),
      },
    ];
  }, [scene, project.subtitleStyle.maxCharsPerLine]);

  return (
    <AbsoluteFill>
      <SceneRenderer
        scene={scene}
        paletteId={project.paletteId}
        charactersCatalog={project.characters}
      />
      {project.renderSettings.subtitleMode === 'overlay' && (
        <SubtitleOverlay
          cues={localCues}
          style={project.subtitleStyle}
          currentSec={currentSec}
          width={width}
        />
      )}
    </AbsoluteFill>
  );
};
