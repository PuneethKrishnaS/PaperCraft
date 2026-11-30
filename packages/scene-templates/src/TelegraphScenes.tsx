import React from 'react';
import { applyEasing, clamp, lerp } from '@papercraft/animation-core';
import { DepthLayer } from '@papercraft/camera-system';
import {
  PaperLetterAndEnvelope,
  PaperRollingHills,
  PaperTelegraphMachine,
  evaluateWirePathPoint,
  type WirePolePoint,
} from '@papercraft/object-system';
import { PaperCutShape, generateDeckledRectPath } from '@papercraft/paper-materials';
import {
  DioramaWorldLayers,
  PaperStage,
  type SceneTemplateProps,
} from './SharedStage';

const ChapterBanner: React.FC<{
  kicker?: string;
  title?: string;
  palette: SceneTemplateProps['palette'];
  width: number;
  opacity: number;
}> = ({ kicker, title, palette, width, opacity }) => {
  if (!title && !kicker) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top: 86,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity,
        pointerEvents: 'none',
      }}
    >
      {kicker && (
        <div
          style={{
            background: palette.accentPrimary,
            color: palette.paperBase,
            padding: '6px 18px',
            borderRadius: 3,
            fontFamily: 'Georgia, serif',
            fontSize: Math.round(width * 0.022),
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 10,
            boxShadow: `0 6px 14px ${palette.shadowColor}44`,
          }}
        >
          {kicker}
        </div>
      )}
      {title && (
        <div
          style={{
            background: palette.paperBase,
            color: palette.inkPrimary,
            border: `2px solid ${palette.paperDark}`,
            padding: '12px 28px',
            borderRadius: 4,
            fontFamily: 'Georgia, serif',
            fontSize: Math.round(width * 0.036),
            fontWeight: 'bold',
            boxShadow: `0 10px 22px ${palette.shadowColor}44`,
          }}
        >
          {title}
        </div>
      )}
    </div>
  );
};

/**
 * Scene 1 Template: EnvironmentRevealScene
 * Miniature layered paper world with mountains, river, distant towns, and cinematic pan.
 */
export const EnvironmentRevealScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, frame, durationInFrames } = props;
  const progress = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  const bannerOpacity =
    clamp(progress * 5, 0, 1) * clamp((1 - progress) * 4.5, 0, 1);

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers
            {...props}
            camera={camera}
            showWire={Boolean(scene.templateParams.showWire)}
            litTowns
          />
          <ChapterBanner
            kicker={typeof scene.templateParams.kicker === 'string' ? scene.templateParams.kicker : 'Before 1844'}
            title={typeof scene.templateParams.headline === 'string' ? scene.templateParams.headline : undefined}
            palette={palette}
            width={width}
            opacity={bannerOpacity}
          />
        </>
      )}
    </PaperStage>
  );
};

/**
 * Scene 2 Template: DocumentScene
 * Paper letter is written by quill, folds into a wax-sealed envelope,
 * while a courier character carries the message across the hills below.
 */
export const DocumentScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, durationInFrames } = props;
  const progress = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);

  const writeProgress = clamp(progress / 0.45, 0, 1);
  const foldProgress = clamp((progress - 0.44) / 0.28, 0, 1);
  const cardLiftY = progress > 0.72 ? lerp(0, -height * 0.14, applyEasing((progress - 0.72) / 0.28, 'cubicInOut')) : 0;
  const cardScale = progress > 0.72 ? lerp(1.15, 0.78, applyEasing((progress - 0.72) / 0.28, 'cubicInOut')) : 1.15;

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          {/* Lower miniature paper landscape + walking courier */}
          <DioramaWorldLayers
            {...props}
            camera={camera}
            showWire={false}
            litTowns
          />

          {/* Warm desk card stage framing the letter writing & folding in upper focal zone */}
          <DepthLayer zDepth={7.2} camera={camera} parallaxStrength={scene.camera.parallaxStrength}>
            <svg width={width} height={height} style={{ overflow: 'visible' }}>
              <g transform={`translate(0, ${cardLiftY.toFixed(1)})`}>
                {/* Desk mat */}
                <PaperCutShape
                  d={generateDeckledRectPath(width * 0.1, height * 0.14, width * 0.8, height * 0.34, 0.35, 311)}
                  material={{
                    id: 'desk-mat',
                    name: 'Desk Mat',
                    baseColor: palette.paperDark,
                    grainIntensity: 0.4,
                    fibreDensity: 0.3,
                    roughness: 0.35,
                    thicknessPx: 6,
                    shadowElevation: 4,
                    edgeHighlight: 'rgba(255,240,210,0.3)',
                    foldCreaseOpacity: 0.2,
                  }}
                />
                <PaperLetterAndEnvelope
                  x={width * 0.5}
                  y={height * 0.31}
                  scale={cardScale}
                  writeProgress={writeProgress}
                  foldProgress={foldProgress}
                  palette={palette}
                />
              </g>
            </svg>
          </DepthLayer>
        </>
      )}
    </PaperStage>
  );
};

/**
 * Scene 3 Template: ObjectAssemblyScene
 * A paper telegraph machine assembles piece by piece on a focal workbench
 * while telegraph poles and wires unfold across the distant miniature landscape.
 */
export const ObjectAssemblyScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, fps, durationInFrames } = props;
  const progress = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);

  const assemblyProgress = clamp(progress / 0.65, 0, 1);
  const wireUnfoldProgress = clamp((progress - 0.38) / 0.58, 0, 1);
  const tapPhase = frame / Math.max(1, fps);

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers
            {...props}
            camera={camera}
            showWire
            wireUnfoldProgress={wireUnfoldProgress}
            litTowns
          />

          {/* Focal foreground paper workbench & assembling telegraph */}
          <DepthLayer zDepth={6.8} camera={camera} parallaxStrength={scene.camera.parallaxStrength}>
            <svg width={width} height={height} style={{ overflow: 'visible' }}>
              {/* Subtle workbench plinth in lower-center foreground */}
              <PaperRollingHills
                width={width + 200}
                baseY={height * 0.8}
                amplitude={18}
                color={palette.paperDark}
                seed={77}
                bottomY={height + 300}
              />
              <PaperTelegraphMachine
                x={width * 0.5}
                y={height * 0.72}
                scale={1.45}
                assemblyProgress={assemblyProgress}
                tapPhase={tapPhase}
                palette={palette}
                frame={frame}
              />
            </svg>
          </DepthLayer>

          <ChapterBanner
            kicker={typeof scene.templateParams.kicker === 'string' ? scene.templateParams.kicker : '1844 • The Invention'}
            title={typeof scene.templateParams.headline === 'string' ? scene.templateParams.headline : undefined}
            palette={palette}
            width={width}
            opacity={clamp(progress * 4, 0, 1) * clamp((1 - progress) * 4, 0, 1)}
          />
        </>
      )}
    </PaperStage>
  );
};

/**
 * Scene 4 Template: DiagramScene
 * Connects the two distant towns via paper telegraph poles & wire.
 * A golden electric signal travels along the catenary wire and the camera tracks it!
 */
export const DiagramScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, durationInFrames } = props;
  const progress = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  const baseHorizonY = height * 0.54;

  const poles = (Array.isArray(scene.templateParams.poles)
    ? scene.templateParams.poles
    : [
        { x: width * 0.16, y: baseHorizonY + 135 },
        { x: width * 0.38, y: baseHorizonY + 95 },
        { x: width * 0.62, y: baseHorizonY + 85 },
        { x: width * 0.88, y: baseHorizonY + 115 },
        { x: width * 1.16, y: baseHorizonY + 130 },
      ]) as WirePolePoint[];

  const signalProgress = applyEasing(clamp((progress - 0.1) / 0.8, 0, 1), 'easeInOut');
  const sigPt = evaluateWirePathPoint(poles, signalProgress, 38);

  // Override camera track target so the camera smoothly centers the traveling spark
  const targetOverrides = {
    'signal-pulse': {
      x: sigPt.x - width * 0.5,
      y: sigPt.y - height * 0.54,
    },
  };

  return (
    <PaperStage {...props} targetOverrides={targetOverrides}>
      {(camera) => (
        <>
          <DioramaWorldLayers
            {...props}
            camera={camera}
            showWire
            wireUnfoldProgress={1}
            signalProgress={signalProgress}
            showSignal
            litTowns
          />

          <ChapterBanner
            kicker={typeof scene.templateParams.kicker === 'string' ? scene.templateParams.kicker : 'Instant Transmission'}
            title={typeof scene.templateParams.headline === 'string' ? scene.templateParams.headline : undefined}
            palette={palette}
            width={width}
            opacity={clamp(progress * 5, 0, 1) * clamp((1 - progress) * 4, 0, 1)}
          />
        </>
      )}
    </PaperStage>
  );
};

/**
 * Scene 5 Template: CinematicEndingScene
 * Slow camera pull-out revealing the entire connected miniature paper-craft world.
 */
export const CinematicEndingScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, frame, durationInFrames } = props;
  const progress = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);

  // Repeating gentle telegraph pulse across the whole connected world
  const pulseLoop = (progress * 1.6) % 1;
  const titleOpacity = applyEasing(clamp((progress - 0.18) / 0.35, 0, 1), 'cubicOut');

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers
            {...props}
            camera={camera}
            showWire
            wireUnfoldProgress={1}
            signalProgress={pulseLoop}
            showSignal
            litTowns
          />

          <ChapterBanner
            kicker={typeof scene.templateParams.kicker === 'string' ? scene.templateParams.kicker : 'A Connected World'}
            title={
              typeof scene.templateParams.headline === 'string'
                ? scene.templateParams.headline
                : 'Distance Was Conquered'
            }
            palette={palette}
            width={width}
            opacity={titleOpacity}
          />
        </>
      )}
    </PaperStage>
  );
};
