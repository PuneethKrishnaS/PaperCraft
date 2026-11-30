import {
  NEUTRAL_TRANSFORM,
  createFrameContext,
  evaluatePrimitive,
  type PrimitiveConfig,
  type TransformResult,
} from '@papercraft/animation-core';
import type { EmotionType, Fps, Project, SceneDefinition, TimelineCue } from '@papercraft/project-schema';

export interface SceneTimingRange {
  sceneId: string;
  index: number;
  startFrame: number;
  endFrame: number;
  durationInFrames: number;
  startSec: number;
  endSec: number;
  durationSec: number;
}

export function secToFrame(sec: number, fps: Fps | number): number {
  return Math.max(0, Math.round(sec * fps));
}

export function frameToSec(frame: number, fps: Fps | number): number {
  return frame / Math.max(1, fps);
}

export function computeSceneTimings(scenes: SceneDefinition[], fps: number): SceneTimingRange[] {
  let cursorFrame = 0;
  let cursorSec = 0;
  return scenes.map((scene, index) => {
    const durationInFrames = Math.max(1, Math.round(scene.durationSec * fps));
    const startFrame = cursorFrame;
    const endFrame = startFrame + durationInFrames;
    const startSec = cursorSec;
    const endSec = startSec + scene.durationSec;
    cursorFrame = endFrame;
    cursorSec = endSec;
    return {
      sceneId: scene.id,
      index,
      startFrame,
      endFrame,
      durationInFrames,
      startSec,
      endSec,
      durationSec: scene.durationSec,
    };
  });
}

export function computeTotalFrames(scenes: SceneDefinition[], fps: number): number {
  return computeSceneTimings(scenes, fps).reduce((sum, s) => sum + s.durationInFrames, 0);
}

export function emotionSpeedMultiplier(emotion: EmotionType): number {
  switch (emotion) {
    case 'mystery':
      return 0.78;
    case 'serious':
      return 0.88;
    case 'wonder':
      return 0.95;
    case 'inspirational':
      return 0.92;
    case 'excitement':
      return 1.18;
    default:
      return 1.0;
  }
}

export function evaluateTargetTimeline(
  targetId: string,
  cues: TimelineCue[],
  frame: number,
  fps: number,
  durationInFrames: number,
  seed = 1,
): TransformResult {
  const matching = cues.filter((c) => c.targetId === targetId);
  if (matching.length === 0) return { ...NEUTRAL_TRANSFORM };

  const result: TransformResult = { ...NEUTRAL_TRANSFORM };

  for (const cue of matching) {
    const startFrame = secToFrame(cue.startSec, fps);
    const cueDurationFrames = Math.max(1, secToFrame(cue.durationSec, fps));
    const ctx = createFrameContext(frame, fps, durationInFrames, seed);
    const cfg: PrimitiveConfig = {
      startFrame,
      durationFrames: cueDurationFrames,
      easing: cue.easing,
      distance: typeof cue.params.distance === 'number' ? cue.params.distance : undefined,
      direction:
        cue.params.direction === 'left' ||
        cue.params.direction === 'right' ||
        cue.params.direction === 'up' ||
        cue.params.direction === 'down'
          ? cue.params.direction
          : undefined,
      amplitude: typeof cue.params.amplitude === 'number' ? cue.params.amplitude : undefined,
      frequency: typeof cue.params.frequency === 'number' ? cue.params.frequency : undefined,
      angleDeg: typeof cue.params.angleDeg === 'number' ? cue.params.angleDeg : undefined,
    };

    const delta = evaluatePrimitive(cue.primitive, ctx, cfg);
    if (delta.opacity !== undefined) result.opacity *= delta.opacity;
    if (delta.translateX !== undefined) result.translateX += delta.translateX;
    if (delta.translateY !== undefined) result.translateY += delta.translateY;
    if (delta.scaleX !== undefined) result.scaleX *= delta.scaleX;
    if (delta.scaleY !== undefined) result.scaleY *= delta.scaleY;
    if (delta.rotateDeg !== undefined) result.rotateDeg += delta.rotateDeg;
    if (delta.rotateXDeg !== undefined) result.rotateXDeg += delta.rotateXDeg;
    if (delta.rotateYDeg !== undefined) result.rotateYDeg += delta.rotateYDeg;
    if (delta.clipProgress !== undefined) result.clipProgress = Math.min(result.clipProgress, delta.clipProgress);
    if (delta.pathProgress !== undefined) result.pathProgress = delta.pathProgress;
    if (delta.foldProgress !== undefined) result.foldProgress = delta.foldProgress;
    if (delta.tearOffset !== undefined) result.tearOffset += delta.tearOffset;
  }

  return result;
}

export function synchronizeProjectNarrationTimings(project: Project): Project {
  let cursor = 0;
  const updatedScenes = project.scenes.map((scene) => {
    const startSec = Number(cursor.toFixed(3));
    const endSec = Number((startSec + scene.durationSec).toFixed(3));
    cursor = endSec;
    return {
      ...scene,
      narrationSegment: {
        ...scene.narrationSegment,
        startSec,
        endSec,
      },
    };
  });

  return {
    ...project,
    narration: {
      ...project.narration,
      segments: updatedScenes.map((s) => s.narrationSegment),
    },
    scenes: updatedScenes,
  };
}
