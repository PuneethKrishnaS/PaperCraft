import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Project } from '@papercraft/project-schema';
import { SubtitleOverlay, buildSubtitleCues } from '@papercraft/subtitle-engine';
import { SceneRenderer } from './SceneRenderer';

export type PaperCraftVideoProps = {
  project: Project;
} & Record<string, unknown>;

export const PaperCraftVideo: React.FC<PaperCraftVideoProps> = ({ project }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const currentSec = frame / Math.max(1, fps);
  const cues = React.useMemo(() => buildSubtitleCues(project), [project]);

  return (
    <AbsoluteFill>
      <Series>
        {project.scenes.map((scene) => {
          const durationInFrames = Math.max(1, Math.round(scene.durationSec * fps));
          return (
            <Series.Sequence key={scene.id} durationInFrames={durationInFrames}>
              <SceneRenderer
                scene={scene}
                paletteId={project.paletteId}
                charactersCatalog={project.characters}
              />
            </Series.Sequence>
          );
        })}
      </Series>

      {project.renderSettings.subtitleMode === 'overlay' && (
        <SubtitleOverlay
          cues={cues}
          style={project.subtitleStyle}
          currentSec={currentSec}
          width={width}
        />
      )}
    </AbsoluteFill>
  );
};
