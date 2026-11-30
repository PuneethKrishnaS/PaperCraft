import React from 'react';
import { applyEasing, clamp, lerp } from '@papercraft/animation-core';
import { DepthLayer } from '@papercraft/camera-system';
import { PaperCharacter } from '@papercraft/character-system';
import {
  PaperGear,
  PaperMapSheet,
  PaperTelegraphMachine,
  SceneObjectRenderer,
} from '@papercraft/object-system';
import { PaperCutShape, generateDeckledRectPath } from '@papercraft/paper-materials';
import type { PaperMaterialSpec } from '@papercraft/project-schema';
import { DioramaWorldLayers, PaperStage, type SceneTemplateProps } from './SharedStage';

function cardMat(color: string, elevation = 3): PaperMaterialSpec {
  return {
    id: `tmpl-${color}`,
    name: color,
    baseColor: color,
    grainIntensity: 0.34,
    fibreDensity: 0.28,
    roughness: 0.32,
    thicknessPx: 5,
    shadowElevation: elevation,
    edgeHighlight: 'rgba(255,250,240,0.52)',
    foldCreaseOpacity: 0.22,
  };
}

export const HistoricalPortraitScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, fps, durationInFrames } = props;
  const p = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  const frameReveal = applyEasing(clamp(p * 2.4, 0, 1), 'overshoot');
  const subjectName = typeof scene.templateParams.subjectName === 'string' ? scene.templateParams.subjectName : 'The Inventor';
  const years = typeof scene.templateParams.years === 'string' ? scene.templateParams.years : '1791 – 1872';

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers {...props} camera={camera} litTowns={false} />
          <DepthLayer zDepth={7} camera={camera}>
            <svg width={width} height={height}>
              <g transform={`translate(${width / 2}, ${height * 0.45}) scale(${frameReveal.toFixed(3)})`}>
                <PaperCutShape
                  d={generateDeckledRectPath(-240, -300, 480, 560, 0.32, 501)}
                  material={cardMat(palette.paperDark, 4)}
                />
                <PaperCutShape
                  d={generateDeckledRectPath(-205, -265, 410, 430, 0.25, 502)}
                  material={cardMat(palette.paperBase, 2)}
                />
                {/* Cut-paper cameo silhouette */}
                <circle cx={0} cy={-65} r={120} fill={palette.paperWarm} stroke={palette.accentPrimary} strokeWidth={4} />
                <g transform="translate(0, 65)">
                  <PaperCharacter
                    definition={{
                      id: 'portrait-char',
                      name: subjectName,
                      role: 'inventor',
                      coatColor: palette.accentSecondary,
                      trouserColor: palette.inkPrimary,
                      skinColor: palette.paperBase,
                      hairColor: palette.paperDark,
                      hatStyle: 'top-hat',
                      accessory: 'none',
                      heightPx: 210,
                    }}
                    spec={{
                      characterId: 'portrait-char',
                      fromX: 0,
                      fromY: 0,
                      scale: 1,
                      zDepth: 7,
                      facing: 'front',
                      action: 'idle',
                      expression: 'thoughtful',
                      lookAt: 'camera',
                      startSec: 0,
                    }}
                    frame={frame}
                    fps={fps}
                    durationInFrames={durationInFrames}
                  />
                </g>
                <text x={0} y={208} textAnchor="middle" fill={palette.paperBase} fontFamily="Georgia, serif" fontSize={34} fontWeight="bold">
                  {subjectName}
                </text>
                <text x={0} y={242} textAnchor="middle" fill={palette.goldHighlight} fontFamily="Georgia, serif" fontSize={22}>
                  {years}
                </text>
              </g>
            </svg>
          </DepthLayer>
        </>
      )}
    </PaperStage>
  );
};

export const MachineRevealScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, fps, durationInFrames } = props;
  const p = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers {...props} camera={camera} showWire wireUnfoldProgress={p} />
          <DepthLayer zDepth={7} camera={camera}>
            <svg width={width} height={height}>
              <PaperGear x={width * 0.22} y={height * 0.62} radius={74} rotationDeg={frame * 1.1} color={palette.paperWarm} />
              <PaperGear x={width * 0.78} y={height * 0.62} radius={64} rotationDeg={-frame * 1.4} color={palette.goldHighlight} />
              <PaperTelegraphMachine
                x={width * 0.5}
                y={height * 0.65}
                scale={1.45}
                assemblyProgress={clamp(p * 1.45, 0, 1)}
                tapPhase={frame / Math.max(1, fps)}
                palette={palette}
                frame={frame}
              />
              {scene.objects.map((obj) => (
                <SceneObjectRenderer key={obj.id} spec={obj} palette={palette} frame={frame} fps={fps} durationInFrames={durationInFrames} width={width} />
              ))}
            </svg>
          </DepthLayer>
        </>
      )}
    </PaperStage>
  );
};

export const PaperMapScene: React.FC<SceneTemplateProps> = (props) => {
  const { palette, width, height, frame, durationInFrames } = props;
  const p = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  return (
    <PaperStage {...props}>
      {(camera) => (
        <DepthLayer zDepth={5.5} camera={camera}>
          <svg width={width} height={height}>
            <PaperCutShape
              d={generateDeckledRectPath(40, 160, width - 80, height - 400, 0.35, 611)}
              material={cardMat(palette.paperDark, 4)}
            />
            <PaperMapSheet
              x={width * 0.5}
              y={height * 0.48}
              width={width * 0.82}
              height={height * 0.52}
              unfoldProgress={clamp(p * 1.8, 0, 1)}
              palette={palette}
            />
          </svg>
        </DepthLayer>
      )}
    </PaperStage>
  );
};

export const TimelineScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, durationInFrames } = props;
  const p = applyEasing(clamp(frame / Math.max(1, durationInFrames - 1), 0, 1), 'cubicOut');
  const milestones = Array.isArray(scene.templateParams.milestones)
    ? (scene.templateParams.milestones as { year: string; label: string }[])
    : [
        { year: '1837', label: 'First Patent' },
        { year: '1844', label: 'Washington to Baltimore' },
        { year: '1866', label: 'Transatlantic Cable' },
      ];

  return (
    <PaperStage {...props}>
      {(camera) => (
        <DepthLayer zDepth={5.5} camera={camera}>
          <svg width={width} height={height}>
            <line
              x1={width * 0.24}
              y1={height * 0.24}
              x2={width * 0.24}
              y2={lerp(height * 0.24, height * 0.76, p)}
              stroke={palette.accentPrimary}
              strokeWidth={8}
              strokeLinecap="round"
            />
            {milestones.map((m, idx) => {
              const show = applyEasing(clamp((p - idx * 0.22) * 2.5, 0, 1), 'overshoot');
              const y = height * (0.28 + idx * 0.21);
              return (
                <g key={idx} transform={`translate(${width * 0.24}, ${y}) scale(${show.toFixed(3)})`} opacity={show}>
                  <circle cx={0} cy={0} r={20} fill={palette.goldHighlight} stroke={palette.paperDark} strokeWidth={4} />
                  <PaperCutShape
                    d={generateDeckledRectPath(44, -52, width * 0.56, 104, 0.28, 700 + idx)}
                    material={cardMat(palette.paperBase, 3)}
                  />
                  <text x={72} y={-8} fill={palette.accentPrimary} fontFamily="Georgia, serif" fontSize={30} fontWeight="bold">
                    {m.year}
                  </text>
                  <text x={72} y={32} fill={palette.inkPrimary} fontFamily="Georgia, serif" fontSize={26}>
                    {m.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </DepthLayer>
      )}
    </PaperStage>
  );
};

export const QuoteScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, durationInFrames } = props;
  const p = applyEasing(clamp(frame / Math.max(1, durationInFrames - 1), 0, 1), 'cubicOut');
  const quoteText =
    typeof scene.templateParams.quote === 'string'
      ? scene.templateParams.quote
      : scene.narrationSegment.text;
  const attribution =
    typeof scene.templateParams.attribution === 'string'
      ? scene.templateParams.attribution
      : 'Samuel Morse, 1844';

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers {...props} camera={camera} litTowns />
          <DepthLayer zDepth={7.5} camera={camera}>
            <svg width={width} height={height}>
              <g transform={`translate(${width / 2}, ${height * 0.44}) scale(${lerp(0.88, 1, p).toFixed(3)})`} opacity={clamp(p * 2.5, 0, 1)}>
                <PaperCutShape
                  d={generateDeckledRectPath(-width * 0.38, -210, width * 0.76, 420, 0.32, 801)}
                  material={cardMat(palette.paperBase, 4)}
                  foldCreasePath={`M ${-width * 0.36} 0 L ${width * 0.36} 0`}
                />
                <text x={0} y={-80} textAnchor="middle" fill={palette.accentPrimary} fontFamily="Georgia, serif" fontSize={92}>
                  “
                </text>
                <foreignObject x={-width * 0.32} y={-65} width={width * 0.64} height={210}>
                  <div
                    style={{
                      color: palette.inkPrimary,
                      fontFamily: 'Georgia, serif',
                      fontSize: 34,
                      lineHeight: 1.38,
                      textAlign: 'center',
                      fontStyle: 'italic',
                    }}
                  >
                    {quoteText}
                  </div>
                </foreignObject>
                <text x={0} y={160} textAnchor="middle" fill={palette.inkSecondary} fontFamily="Georgia, serif" fontSize={24}>
                  — {attribution}
                </text>
              </g>
            </svg>
          </DepthLayer>
        </>
      )}
    </PaperStage>
  );
};

export const ComparisonScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, durationInFrames } = props;
  const p = applyEasing(clamp(frame / Math.max(1, durationInFrames - 1), 0, 1), 'cubicOut');
  const leftLabel = typeof scene.templateParams.leftLabel === 'string' ? scene.templateParams.leftLabel : 'Weeks by Horse';
  const rightLabel = typeof scene.templateParams.rightLabel === 'string' ? scene.templateParams.rightLabel : 'Seconds by Wire';

  return (
    <PaperStage {...props}>
      {(camera) => (
        <DepthLayer zDepth={6} camera={camera}>
          <svg width={width} height={height}>
            <g transform={`translate(${lerp(-350, width * 0.28, p)}, ${height * 0.46})`}>
              <PaperCutShape d={generateDeckledRectPath(-190, -240, 380, 480, 0.3, 901)} material={cardMat(palette.paperWarm, 3)} />
              <text x={0} y={10} textAnchor="middle" fill={palette.inkPrimary} fontFamily="Georgia, serif" fontSize={32} fontWeight="bold">
                {leftLabel}
              </text>
            </g>
            <g transform={`translate(${lerp(width + 350, width * 0.72, p)}, ${height * 0.46})`}>
              <PaperCutShape d={generateDeckledRectPath(-190, -240, 380, 480, 0.3, 902)} material={cardMat(palette.accentSecondary, 3)} />
              <text x={0} y={10} textAnchor="middle" fill={palette.paperBase} fontFamily="Georgia, serif" fontSize={32} fontWeight="bold">
                {rightLabel}
              </text>
            </g>
          </svg>
        </DepthLayer>
      )}
    </PaperStage>
  );
};

export const CharacterInteractionScene: React.FC<SceneTemplateProps> = (props) => {
  return (
    <PaperStage {...props}>
      {(camera) => <DioramaWorldLayers {...props} camera={camera} showWire wireUnfoldProgress={1} litTowns />}
    </PaperStage>
  );
};

export const PaperTransitionScene: React.FC<SceneTemplateProps> = (props) => {
  const { palette, width, height, frame, durationInFrames } = props;
  const p = applyEasing(clamp(frame / Math.max(1, durationInFrames - 1), 0, 1), 'cubicInOut');
  const foldX = lerp(0, width * 0.52, p);

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers {...props} camera={camera} litTowns />
          <DepthLayer zDepth={9} camera={camera}>
            <svg width={width} height={height}>
              <PaperCutShape
                d={generateDeckledRectPath(-40, -20, foldX, height + 40, 0.35, 951)}
                material={cardMat(palette.paperWarm, 4)}
              />
              <PaperCutShape
                d={generateDeckledRectPath(width - foldX + 40, -20, foldX, height + 40, 0.35, 952)}
                material={cardMat(palette.paperWarm, 4)}
              />
            </svg>
          </DepthLayer>
        </>
      )}
    </PaperStage>
  );
};

export const QuestionScene: React.FC<SceneTemplateProps> = (props) => {
  const { scene, palette, width, height, frame, durationInFrames } = props;
  const p = applyEasing(clamp(frame / Math.max(1, durationInFrames - 1), 0, 1), 'overshoot');
  const question = typeof scene.templateParams.question === 'string' ? scene.templateParams.question : scene.narrationSegment.text;

  return (
    <PaperStage {...props}>
      {(camera) => (
        <>
          <DioramaWorldLayers {...props} camera={camera} litTowns={false} />
          <DepthLayer zDepth={7.5} camera={camera}>
            <svg width={width} height={height}>
              <g transform={`translate(${width / 2}, ${height * 0.42}) scale(${p.toFixed(3)})`}>
                <PaperCutShape
                  d={generateDeckledRectPath(-width * 0.36, -180, width * 0.72, 360, 0.32, 991)}
                  material={cardMat(palette.paperBase, 4)}
                />
                <text x={0} y={-85} textAnchor="middle" fill={palette.accentPrimary} fontFamily="Georgia, serif" fontSize={78} fontWeight="bold">
                  ?
                </text>
                <foreignObject x={-width * 0.3} y={-40} width={width * 0.6} height={180}>
                  <div style={{ color: palette.inkPrimary, fontFamily: 'Georgia, serif', fontSize: 34, textAlign: 'center', lineHeight: 1.35 }}>
                    {question}
                  </div>
                </foreignObject>
              </g>
            </svg>
          </DepthLayer>
        </>
      )}
    </PaperStage>
  );
};
