import React from 'react';
import {
  CameraRig,
  DepthLayer,
  evaluateCameraAtFrame,
  type CameraState,
} from '@papercraft/camera-system';
import { PaperCharacter } from '@papercraft/character-system';
import {
  PaperCloudsLayer,
  PaperMountainRange,
  PaperRiver,
  PaperRollingHills,
  PaperTown,
  PaperTree,
  SceneObjectRenderer,
  evaluateWirePathPoint,
  type WirePolePoint,
} from '@papercraft/object-system';
import { LightingOverlay, PaperSvgDefs } from '@papercraft/paper-materials';
import type {
  CharacterDefinition,
  ColorPalette,
  SceneDefinition,
} from '@papercraft/project-schema';

export interface SceneTemplateProps {
  scene: SceneDefinition;
  palette: ColorPalette;
  charactersCatalog: CharacterDefinition[];
  width: number;
  height: number;
  frame: number;
  fps: number;
  durationInFrames: number;
}

export interface StageProps extends SceneTemplateProps {
  targetOverrides?: Record<string, { x: number; y: number }>;
  children: (camera: CameraState) => React.ReactNode;
}

/**
 * Wraps any scene in the shared 2.5D paper-craft camera rig, SVG paper texture/shadow defs,
 * atmospheric sky paper backdrop, and studio lighting overlay.
 */
export const PaperStage: React.FC<StageProps> = ({
  scene,
  palette,
  width,
  height,
  frame,
  durationInFrames,
  targetOverrides,
  children,
}) => {
  const camera = evaluateCameraAtFrame(
    scene.camera,
    frame,
    durationInFrames,
    targetOverrides,
  );
  const [skyTop, skyBottom] = scene.background.skyGradient;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        background: `linear-gradient(180deg, ${skyTop || palette.skyTop} 0%, ${skyBottom || palette.skyBottom} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Shared SVG filter & pattern definitions */}
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <PaperSvgDefs shadowColor={palette.shadowColor} />
      </svg>

      <CameraRig camera={camera} width={width} height={height}>
        {children(camera)}
      </CameraRig>

      <LightingOverlay
        width={width}
        height={height}
        lighting={scene.lighting}
        palette={palette}
      />
    </div>
  );
};

export const DioramaWorldLayers: React.FC<{
  camera: CameraState;
  scene: SceneDefinition;
  palette: ColorPalette;
  charactersCatalog: CharacterDefinition[];
  width: number;
  height: number;
  frame: number;
  fps: number;
  durationInFrames: number;
  showWire?: boolean;
  wireUnfoldProgress?: number;
  signalProgress?: number;
  showSignal?: boolean;
  litTowns?: boolean;
}> = ({
  camera,
  scene,
  palette,
  charactersCatalog,
  width,
  height,
  frame,
  fps,
  durationInFrames,
  showWire = false,
  wireUnfoldProgress = 1,
  signalProgress = 0,
  showSignal = false,
  litTowns = true,
}) => {
  const pStrength = scene.camera.parallaxStrength;
  const dof = scene.camera.depthOfField;

  const leftTownName =
    typeof scene.templateParams.leftTown === 'string' ? scene.templateParams.leftTown : 'Portvale';
  const rightTownName =
    typeof scene.templateParams.rightTown === 'string' ? scene.templateParams.rightTown : 'Oakridge';

  // World spans wider than 1080 so panning reveals continuous handcrafted scenery
  const worldSpan = Math.max(width * 1.8, 1920);
  const baseHorizonY = height * 0.54;

  const defaultPoles: WirePolePoint[] = [
    { x: width * 0.16, y: baseHorizonY + 135 },
    { x: width * 0.38, y: baseHorizonY + 95 },
    { x: width * 0.62, y: baseHorizonY + 85 },
    { x: width * 0.88, y: baseHorizonY + 115 },
    { x: width * 1.16, y: baseHorizonY + 130 },
  ];

  const poles = (Array.isArray(scene.templateParams.poles)
    ? scene.templateParams.poles
    : defaultPoles) as WirePolePoint[];

  const sagPx = 38;
  const sigPos = showSignal ? evaluateWirePathPoint(poles, signalProgress, sagPx) : null;

  return (
    <>
      {/* Z=1: Distant Paper Clouds */}
      <DepthLayer zDepth={1.2} camera={camera} parallaxStrength={pStrength} depthOfField={dof}>
        <svg width={worldSpan} height={height} style={{ overflow: 'visible' }}>
          <PaperCloudsLayer width={worldSpan} frame={frame} fps={fps} color={palette.paperBase} seed={14} />
        </svg>
      </DepthLayer>

      {/* Z=2.5: Far Paper Mountains */}
      <DepthLayer zDepth={2.5} camera={camera} parallaxStrength={pStrength} depthOfField={dof}>
        <svg width={worldSpan} height={height} style={{ overflow: 'visible' }}>
          <PaperMountainRange
            width={worldSpan}
            baseY={baseHorizonY - 20}
            peakHeight={310}
            peaks={6}
            color={palette.accentSecondary}
            snowColor={palette.paperBase}
            seed={37}
            bottomY={height + 300}
          />
        </svg>
      </DepthLayer>

      {/* Z=4: Midground Rolling Olive Hills */}
      <DepthLayer zDepth={4.0} camera={camera} parallaxStrength={pStrength} depthOfField={dof}>
        <svg width={worldSpan} height={height} style={{ overflow: 'visible' }}>
          <PaperRollingHills
            width={worldSpan}
            baseY={baseHorizonY + 85}
            amplitude={68}
            color={palette.foliage}
            seed={22}
            bottomY={height + 300}
          />
        </svg>
      </DepthLayer>

      {/* Z=5: Valley River & Foreground Terracotta Meadow */}
      <DepthLayer zDepth={5.0} camera={camera} parallaxStrength={pStrength} depthOfField={dof}>
        <svg width={worldSpan} height={height} style={{ overflow: 'visible' }}>
          <PaperRollingHills
            width={worldSpan}
            baseY={baseHorizonY + 215}
            amplitude={42}
            color={palette.paperWarm}
            seed={51}
            bottomY={height + 300}
          />
          <PaperRiver
            startX={width * 0.64}
            startY={baseHorizonY + 45}
            endX={width * 0.56}
            endY={height + 160}
            startWidth={34}
            endWidth={190}
            color={palette.water}
            frame={frame}
            fps={fps}
          />
          {/* Paper trees along valley */}
          <PaperTree x={width * 0.08} y={baseHorizonY + 210} scale={0.95} foliageColor={palette.foliage} trunkColor={palette.paperDark} frame={frame} fps={fps} seed={1} />
          <PaperTree x={width * 0.44} y={baseHorizonY + 175} scale={0.82} foliageColor={palette.foliage} trunkColor={palette.paperDark} frame={frame} fps={fps} seed={2} />
          <PaperTree x={width * 0.78} y={baseHorizonY + 195} scale={0.88} foliageColor={palette.foliage} trunkColor={palette.paperDark} frame={frame} fps={fps} seed={3} />
          <PaperTree x={width * 1.28} y={baseHorizonY + 200} scale={0.95} foliageColor={palette.foliage} trunkColor={palette.paperDark} frame={frame} fps={fps} seed={4} />
        </svg>
      </DepthLayer>

      {/* Z=6: Towns, Telegraph Poles, Wires & Characters */}
      <DepthLayer zDepth={6.0} camera={camera} parallaxStrength={pStrength} depthOfField={dof}>
        <svg width={worldSpan} height={height} style={{ overflow: 'visible' }}>
          <PaperTown
            x={width * 0.22}
            y={baseHorizonY + 255}
            scale={0.95}
            label={leftTownName}
            palette={palette}
            litWindows={litTowns}
            frame={frame}
            fps={fps}
            seed={44}
          />
          <PaperTown
            x={width * 1.12}
            y={baseHorizonY + 245}
            scale={0.95}
            label={rightTownName}
            palette={palette}
            litWindows={litTowns && (!showSignal || signalProgress > 0.85)}
            frame={frame}
            fps={fps}
            seed={88}
          />

          {/* Optional telegraph pole & wire network */}
          {showWire && (
            <g>
              {poles.map((pole, idx) => {
                const thresh = idx / Math.max(1, poles.length);
                const pScale = Math.max(0, Math.min(1, (wireUnfoldProgress - thresh * 0.45) / 0.35));
                if (pScale <= 0.02) return null;
                return (
                  <g
                    key={idx}
                    transform={`translate(${pole.x}, ${pole.y}) scale(1, ${pScale.toFixed(3)})`}
                  >
                    <rect x={-5} y={0} width={10} height={140} fill={palette.paperDark} />
                    <rect x={-26} y={6} width={52} height={8} rx={2} fill="#875C44" />
                    <circle cx={-18} cy={4} r={4} fill={palette.paperBase} />
                    <circle cx={18} cy={4} r={4} fill={palette.paperBase} />
                  </g>
                );
              })}
              {wireUnfoldProgress > 0.15 && (
                <path
                  d={poles
                    .slice(0, -1)
                    .map((a, i) => {
                      const b = poles[i + 1];
                      const cx = (a.x + b.x) / 2;
                      const cy = (a.y + b.y) / 2 + sagPx;
                      return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke={palette.inkPrimary}
                  strokeWidth={4}
                  strokeDasharray={2400}
                  strokeDashoffset={2400 * (1 - Math.min(1, (wireUnfoldProgress - 0.15) / 0.85))}
                  strokeLinecap="round"
                />
              )}
              {sigPos && (
                <g filter="url(#signal-glow)">
                  {[0.06, 0.03, 0].map((lag, i) => {
                    const p = evaluateWirePathPoint(poles, Math.max(0, signalProgress - lag), sagPx);
                    return (
                      <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r={i === 2 ? 20 : i === 1 ? 12 : 7}
                        fill={i === 2 ? '#FFF6D1' : palette.goldHighlight}
                        opacity={i === 2 ? 1 : i === 1 ? 0.7 : 0.4}
                      />
                    );
                  })}
                  <circle cx={sigPos.x} cy={sigPos.y} r={34} fill="none" stroke={palette.goldHighlight} strokeWidth={3} opacity={0.75} />
                </g>
              )}
            </g>
          )}

          {/* Authored scene objects (including 166-entry catalog props) */}
          {scene.objects.map((obj) => (
            <SceneObjectRenderer
              key={obj.id}
              spec={obj}
              palette={palette}
              frame={frame}
              fps={fps}
              durationInFrames={durationInFrames}
              width={width}
            />
          ))}
        </svg>
      </DepthLayer>

      <DepthLayer zDepth={6.6} camera={camera} parallaxStrength={pStrength} depthOfField={dof}>
        <svg width={worldSpan} height={height} style={{ overflow: 'visible' }}>
          {/* Scene Characters */}
          {scene.characters.map((cSpec, idx) => {
            const def =
              charactersCatalog.find((c) => c.id === cSpec.characterId) ??
              charactersCatalog[0] ?? {
                id: cSpec.characterId,
                name: 'Courier',
                role: 'traveller',
                coatColor: palette.accentSecondary,
                trouserColor: palette.inkPrimary,
                skinColor: palette.paperBase,
                hairColor: palette.paperDark,
                hatStyle: 'bowler' as const,
                accessory: 'satchel' as const,
                heightPx: 220,
              };
            return (
              <PaperCharacter
                key={`${cSpec.characterId}-${idx}`}
                definition={def}
                spec={cSpec}
                frame={frame}
                fps={fps}
                durationInFrames={durationInFrames}
                shadowColor={palette.shadowColor}
              />
            );
          })}
        </svg>
      </DepthLayer>

      {/* Z=8.2: Foreground Cut-Paper Framing Foliage */}
      <DepthLayer zDepth={8.2} camera={camera} parallaxStrength={pStrength} depthOfField={dof}>
        <svg width={worldSpan} height={height} style={{ overflow: 'visible' }}>
          <PaperTree x={width * 0.03} y={height - 110} scale={1.7} foliageColor={palette.paperDark} trunkColor={palette.inkPrimary} frame={frame} fps={fps} seed={91} />
          <PaperTree x={width * 1.42} y={height - 105} scale={1.65} foliageColor={palette.paperDark} trunkColor={palette.inkPrimary} frame={frame} fps={fps} seed={92} />
        </svg>
      </DepthLayer>
    </>
  );
};
