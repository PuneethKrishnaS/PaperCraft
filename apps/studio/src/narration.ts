import { analyzeNarrationAudio } from '@papercraft/audio-engine';
import {
  alignScriptToSpeech,
  classifySentenceBeat,
  compileStoryboardToProject,
} from '@papercraft/ai-planner';
import { StoryboardPlanSchema } from '@papercraft/project-schema';
import { synchronizeProjectNarrationTimings } from '@papercraft/timeline';
import type { Project, StoryboardBeat, StoryboardPlan } from '@papercraft/project-schema';

/**
 * Plans a fully synchronized project from a recorded narration track.
 * Lives in the CLI layer because audio analysis uses Node built-ins and must
 * not be pulled into the browser-side Remotion bundle.
 */
export async function planProjectFromNarrationAudio(input: {
  audioPath: string;
  topic: string;
  script?: string;
  paletteId?: string;
  title?: string;
  width?: number;
  height?: number;
  fps?: 24 | 25 | 30 | 60;
}): Promise<Project> {
  const analysis = await analyzeNarrationAudio(input.audioPath);
  const scriptSentences = (input.script ?? '')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const aligned = alignScriptToSpeech(scriptSentences, analysis.speechSegments, analysis.durationSec);

  const beats: StoryboardBeat[] = aligned.map((seg, idx) => ({
    sceneId: `scene-${idx + 1}`,
    narrationText: seg.text,
    ...classifySentenceBeat(seg.text, idx, aligned.length),
  }));
  const plan: StoryboardPlan = StoryboardPlanSchema.parse({
    topic: input.topic,
    paletteId: input.paletteId ?? 'historical-documentary',
    beats,
  });

  const project = compileStoryboardToProject(plan, {
    title: input.title ?? input.topic,
    width: input.width,
    height: input.height,
    fps: input.fps,
  });

  const scenes = project.scenes.map((scene, i) => ({
    ...scene,
    durationSec: aligned[i].durationSec,
    narrationSegment: {
      ...scene.narrationSegment,
      text: aligned[i].text,
      startSec: aligned[i].startSec,
      endSec: aligned[i].endSec,
    },
  }));

  return synchronizeProjectNarrationTimings({
    ...project,
    script: aligned.map((s) => s.text).join(' '),
    narration: {
      ...project.narration,
      audioPath: input.audioPath,
      segments: scenes.map((s) => s.narrationSegment),
    },
    scenes,
  });
}
