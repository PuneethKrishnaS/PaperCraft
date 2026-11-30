import React from 'react';
import { Composition } from 'remotion';
import { buildTelegraphDemoProject } from '@papercraft/ai-planner';
import type { Project } from '@papercraft/project-schema';
import { computeTotalFrames } from '@papercraft/timeline';
import { PaperCraftVideo, type PaperCraftVideoProps } from './PaperCraftVideo';
import { SingleSceneComposition, type SingleSceneCompositionProps } from './SceneRenderer';

const defaultDemoProject: Project = buildTelegraphDemoProject();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PaperCraftProject"
        component={PaperCraftVideo}
        defaultProps={{
          project: defaultDemoProject,
        }}
        calculateMetadata={({ props }) => {
          const proj = props.project ?? defaultDemoProject;
          const fps = proj.renderSettings.fps;
          const durationInFrames = Math.max(1, computeTotalFrames(proj.scenes, fps));
          return {
            width: proj.renderSettings.width,
            height: proj.renderSettings.height,
            fps,
            durationInFrames,
          };
        }}
      />

      <Composition
        id="PaperCraftSingleScene"
        component={SingleSceneComposition}
        defaultProps={{
          project: defaultDemoProject,
          sceneId: defaultDemoProject.scenes[0].id,
        }}
        calculateMetadata={({ props }) => {
          const proj = props.project ?? defaultDemoProject;
          const scene = proj.scenes.find((s) => s.id === props.sceneId) ?? proj.scenes[0];
          const fps = proj.renderSettings.fps;
          return {
            width: proj.renderSettings.width,
            height: proj.renderSettings.height,
            fps,
            durationInFrames: Math.max(1, Math.round(scene.durationSec * fps)),
          };
        }}
      />
    </>
  );
};
