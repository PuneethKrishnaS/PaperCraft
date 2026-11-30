import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { buildProjectAudioMix } from '@papercraft/audio-engine';
import {
  ProjectSchema,
  type Project,
  type SceneDefinition,
} from '@papercraft/project-schema';
import { runFullQualityControl, validateProjectIntegrity, type QcReport } from '@papercraft/qc-engine';
import { buildSubtitleCues, generateAss, generateSrt } from '@papercraft/subtitle-engine';
import { synchronizeProjectNarrationTimings } from '@papercraft/timeline';

const execFileAsync = promisify(execFile);

export function loadProject(projectPath: string): Project {
  const raw = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
  return ProjectSchema.parse(raw);
}

export function saveProject(projectPath: string, project: Project): Project {
  const validated = ProjectSchema.parse(project);
  fs.mkdirSync(path.dirname(projectPath), { recursive: true });
  fs.writeFileSync(projectPath, JSON.stringify(validated, null, 2), 'utf8');
  return validated;
}

export const RENDER_FORMATS = {
  vertical: { width: 1080, height: 1920 },
  landscape: { width: 1920, height: 1080 },
  square: { width: 1080, height: 1080 },
} as const;
export type RenderFormatName = keyof typeof RENDER_FORMATS;

/** Applies an aspect preset to a project and drops cached scene renders (hash includes dimensions). */
export function applyRenderFormat(projectPath: string, format: RenderFormatName): Project {
  const preset = RENDER_FORMATS[format];
  if (!preset) throw new Error(`Unknown render format "${format}". Use vertical, landscape, or square.`);
  const project = loadProject(projectPath);
  const updated = saveProject(projectPath, {
    ...project,
    renderSettings: { ...project.renderSettings, ...preset },
    renderState: { ...project.renderState, sceneCache: {} },
  });
  return updated;
}

export function duplicateProject(sourceProjectPath: string, targetDir: string, newId: string, newTitle?: string): string {
  const proj = loadProject(sourceProjectPath);
  const copy: Project = {
    ...proj,
    id: newId,
    title: newTitle ?? `${proj.title} (Copy)`,
    renderState: {
      status: 'idle',
      sceneCache: {},
    },
  };
  const outPath = path.join(targetDir, 'project.json');
  saveProject(outPath, copy);
  return outPath;
}

export function updateSceneInProject(
  projectPath: string,
  sceneId: string,
  updater: (scene: SceneDefinition) => SceneDefinition,
): Project {
  const proj = loadProject(projectPath);
  const idx = proj.scenes.findIndex((s) => s.id === sceneId);
  if (idx === -1) throw new Error(`Scene "${sceneId}" not found in project "${proj.id}".`);

  const updatedScenes = [...proj.scenes];
  updatedScenes[idx] = updater(updatedScenes[idx]);

  // Invalidate cache for edited scene so it regenerates cleanly
  const nextCache = { ...proj.renderState.sceneCache };
  delete nextCache[sceneId];

  const nextProj = synchronizeProjectNarrationTimings({
    ...proj,
    scenes: updatedScenes,
    renderState: {
      ...proj.renderState,
      sceneCache: nextCache,
    },
  });
  return saveProject(projectPath, nextProj);
}

export function computeSceneHash(project: Project, scene: SceneDefinition): string {
  const payload = JSON.stringify({
    scene,
    paletteId: project.paletteId,
    theme: project.theme,
    renderSettings: project.renderSettings,
    subtitleStyle: project.subtitleStyle,
    characters: project.characters,
  });
  return crypto.createHash('sha256').update(payload).digest('hex').slice(0, 16);
}

function getWorkspaceRoot(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, '../../..');
}

function createWebpackAliases(rootDir: string): Record<string, string> {
  return {
    '@papercraft/project-schema': path.join(rootDir, 'packages/project-schema/src/index.ts'),
    '@papercraft/animation-core': path.join(rootDir, 'packages/animation-core/src/index.ts'),
    '@papercraft/paper-materials': path.join(rootDir, 'packages/paper-materials/src/index.ts'),
    '@papercraft/camera-system': path.join(rootDir, 'packages/camera-system/src/index.tsx'),
    '@papercraft/object-system': path.join(rootDir, 'packages/object-system/src/index.tsx'),
    '@papercraft/character-system': path.join(rootDir, 'packages/character-system/src/index.tsx'),
    '@papercraft/timeline': path.join(rootDir, 'packages/timeline/src/index.ts'),
    '@papercraft/scene-templates': path.join(rootDir, 'packages/scene-templates/src/index.ts'),
    '@papercraft/audio-engine': path.join(rootDir, 'packages/audio-engine/src/index.ts'),
    '@papercraft/subtitle-engine': path.join(rootDir, 'packages/subtitle-engine/src/index.ts'),
    '@papercraft/asset-manager': path.join(rootDir, 'packages/asset-manager/src/index.ts'),
    '@papercraft/ai-planner': path.join(rootDir, 'packages/ai-planner/src/index.ts'),
    '@papercraft/theme-paper-craft': path.join(rootDir, 'themes/paper-craft/src/index.ts'),
  };
}

async function bundlePreviewApp(): Promise<string> {
  const rootDir = getWorkspaceRoot();
  const entryPoint = path.join(rootDir, 'apps/preview/src/index.ts');
  const aliases = createWebpackAliases(rootDir);

  return bundle({
    entryPoint,
    webpackOverride: (cfg) => ({
      ...cfg,
      resolve: {
        ...cfg.resolve,
        alias: {
          ...cfg.resolve?.alias,
          ...aliases,
        },
      },
    }),
  });
}

export interface RenderProjectOptions {
  projectPath: string;
  forceAll?: boolean;
  onlySceneId?: string;
  browserExecutable?: string;
  onProgress?: (msg: string) => void;
}

export interface RenderPipelineResult {
  project: Project;
  outputVideoPath: string;
  srtPath: string;
  assPath: string;
  audioMixPath: string;
  qc: QcReport;
}

export async function renderSingleScene(
  projectPath: string,
  sceneId: string,
  options?: { force?: boolean; browserExecutable?: string; onProgress?: (msg: string) => void },
): Promise<{ sceneMp4Path: string; cacheHit: boolean; project: Project }> {
  let project = loadProject(projectPath);
  const projectDir = path.dirname(path.resolve(projectPath));
  const cacheDir = path.join(projectDir, 'cache', 'scenes');
  fs.mkdirSync(cacheDir, { recursive: true });

  const scene = project.scenes.find((s) => s.id === sceneId);
  if (!scene) throw new Error(`Scene "${sceneId}" not found.`);

  const hash = computeSceneHash(project, scene);
  const existing = project.renderState.sceneCache[scene.id];
  const sceneMp4Path = path.join(cacheDir, `${scene.id}-${hash}.mp4`);

  if (!options?.force && existing && existing.hash === hash && fs.existsSync(existing.renderedPath)) {
    options?.onProgress?.(`[cache-hit] ${scene.id}`);
    return { sceneMp4Path: existing.renderedPath, cacheHit: true, project };
  }

  options?.onProgress?.(`[bundling] Remotion preview app for ${scene.id}...`);
  const serveUrl = await bundlePreviewApp();
  const inputProps = { project, sceneId: scene.id };

  const composition = await selectComposition({
    serveUrl,
    id: 'PaperCraftSingleScene',
    inputProps,
    browserExecutable: options?.browserExecutable ?? null,
  });

  options?.onProgress?.(`[rendering] ${scene.id} (${composition.durationInFrames} frames @ ${composition.fps}fps)...`);
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    crf: project.renderSettings.crf,
    pixelFormat: 'yuv420p',
    outputLocation: sceneMp4Path,
    inputProps,
    browserExecutable: options?.browserExecutable ?? null,
  });

  project = {
    ...project,
    renderState: {
      ...project.renderState,
      sceneCache: {
        ...project.renderState.sceneCache,
        [scene.id]: {
          hash,
          renderedPath: sceneMp4Path,
          durationSec: scene.durationSec,
          renderedAt: new Date().toISOString(),
        },
      },
    },
  };
  saveProject(projectPath, project);

  return { sceneMp4Path, cacheHit: false, project };
}

export async function renderFullProject(
  opts: RenderProjectOptions,
): Promise<RenderPipelineResult> {
  const { projectPath, forceAll = false, browserExecutable, onProgress } = opts;
  const projectDir = path.dirname(path.resolve(projectPath));
  const outDir = path.join(projectDir, 'output');
  const cacheDir = path.join(projectDir, 'cache');
  const sceneCacheDir = path.join(cacheDir, 'scenes');
  const assetsDir = path.join(cacheDir, 'assets');
  const inspectionDir = path.join(outDir, 'inspection');

  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(sceneCacheDir, { recursive: true });
  fs.mkdirSync(assetsDir, { recursive: true });

  let project = loadProject(projectPath);

  // 1. Validate project
  onProgress?.('[1/8] Validating project schema & integrity...');
  const integrity = validateProjectIntegrity(project);
  const fatalErrors = integrity.issues.filter((i) => i.severity === 'error');
  if (fatalErrors.length > 0) {
    throw new Error(`Project validation failed: ${fatalErrors.map((e) => e.message).join('; ')}`);
  }

  project = saveProject(projectPath, {
    ...project,
    renderState: { ...project.renderState, status: 'rendering', lastError: undefined },
  });

  try {
    // 2. Generate Subtitles (.srt + .ass)
    onProgress?.('[2/8] Generating Unicode subtitles (.srt & .ass)...');
    const cues = buildSubtitleCues(project);
    const srtPath = path.join(outDir, `${project.id}.srt`);
    const assPath = path.join(outDir, `${project.id}.ass`);
    fs.writeFileSync(srtPath, generateSrt(cues), 'utf8');
    fs.writeFileSync(
      assPath,
      generateAss(cues, project.subtitleStyle, project.renderSettings.width, project.renderSettings.height),
      'utf8',
    );

    // 3. Prepare & Mix Audio (Narration + Ducked Music + Synced Foley SFX)
    onProgress?.('[3/8] Synthesizing Foley SFX, ambient score & mixing audio...');
    const audioMixPath = path.join(cacheDir, `${project.id}-mix.wav`);
    await buildProjectAudioMix({
      project,
      assetsDir,
      outMixWavPath: audioMixPath,
    });

    // 4. Bundle Remotion once & render un-cached scenes (resume-friendly)
    onProgress?.('[4/8] Checking scene cache & bundling Remotion...');
    let serveUrl: string | null = null;
    const sceneVideoPaths: string[] = [];

    for (const scene of project.scenes) {
      const hash = computeSceneHash(project, scene);
      const cached = project.renderState.sceneCache[scene.id];
      const targetMp4 = path.join(sceneCacheDir, `${scene.id}-${hash}.mp4`);

      if (!forceAll && cached && cached.hash === hash && fs.existsSync(cached.renderedPath)) {
        onProgress?.(`  -> [cache-hit] ${scene.id}`);
        sceneVideoPaths.push(cached.renderedPath);
        continue;
      }

      if (!serveUrl) {
        onProgress?.('  -> Bundling Remotion composition...');
        serveUrl = await bundlePreviewApp();
      }

      onProgress?.(`  -> [render] ${scene.id} (${scene.durationSec}s)...`);
      const inputProps = { project, sceneId: scene.id };
      const composition = await selectComposition({
        serveUrl,
        id: 'PaperCraftSingleScene',
        inputProps,
        browserExecutable: browserExecutable ?? null,
      });

      await renderMedia({
        composition,
        serveUrl,
        codec: 'h264',
        crf: project.renderSettings.crf,
        pixelFormat: 'yuv420p',
        outputLocation: targetMp4,
        inputProps,
        browserExecutable: browserExecutable ?? null,
      });

      project = saveProject(projectPath, {
        ...project,
        renderState: {
          ...project.renderState,
          sceneCache: {
            ...project.renderState.sceneCache,
            [scene.id]: {
              hash,
              renderedPath: targetMp4,
              durationSec: scene.durationSec,
              renderedAt: new Date().toISOString(),
            },
          },
        },
      });
      sceneVideoPaths.push(targetMp4);
    }

    // 5. Concatenate rendered scenes
    onProgress?.('[5/8] Concatenating rendered scenes...');
    const concatListPath = path.join(cacheDir, 'concat.txt');
    const concatBody = sceneVideoPaths.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n');
    fs.writeFileSync(concatListPath, concatBody, 'utf8');

    const silentVideoPath = path.join(cacheDir, `${project.id}-video.mp4`);
    await execFileAsync('ffmpeg', [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      concatListPath,
      '-c',
      'copy',
      silentVideoPath,
    ]);

    // 6. Mux video + mixed audio + soft subtitles (plus burn-in if requested)
    onProgress?.('[6/8] Encoding final H.264 MP4 with mixed audio & subtitles...');
    const outputVideoPath = path.join(outDir, `${project.id}.mp4`);

    const ffmpegArgs: string[] = [
      '-y',
      '-i',
      silentVideoPath,
      '-i',
      audioMixPath,
      '-i',
      srtPath,
    ];

    if (project.renderSettings.subtitleMode === 'burn-in') {
      ffmpegArgs.push(
        '-vf',
        `ass=${assPath.replace(/:/g, '\\:')}`,
        '-c:v',
        'libx264',
        '-crf',
        String(project.renderSettings.crf),
        '-pix_fmt',
        'yuv420p',
      );
    } else {
      ffmpegArgs.push('-c:v', 'copy');
    }

    ffmpegArgs.push(
      '-map',
      '0:v:0',
      '-map',
      '1:a:0',
      '-map',
      '2:s:0',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-c:s',
      'mov_text',
      '-movflags',
      '+faststart',
      '-shortest',
      outputVideoPath,
    );

    await execFileAsync('ffmpeg', ffmpegArgs);

    // 7. Run automated Quality Control & extract inspection keyframes
    onProgress?.('[7/8] Running Quality Control checks & extracting inspection frames...');
    const qc = await runFullQualityControl(project, outputVideoPath, inspectionDir);

    // 8. Persist final project status
    onProgress?.('[8/8] Saving project state...');
    project = saveProject(projectPath, {
      ...project,
      renderState: {
        ...project.renderState,
        status: qc.passed ? 'completed' : 'failed',
        finalOutputPath: outputVideoPath,
        lastError: qc.passed
          ? undefined
          : qc.issues
              .filter((i) => i.severity === 'error')
              .map((i) => i.message)
              .join('; '),
      },
    });

    if (!qc.passed) {
      throw new Error(
        `Quality Control failed: ${qc.issues
          .filter((i) => i.severity === 'error')
          .map((i) => i.message)
          .join('; ')}`,
      );
    }

    return {
      project,
      outputVideoPath,
      srtPath,
      assPath,
      audioMixPath,
      qc,
    };
  } catch (err) {
    saveProject(projectPath, {
      ...project,
      renderState: {
        ...project.renderState,
        status: 'failed',
        lastError: err instanceof Error ? err.message : String(err),
      },
    });
    throw err;
  }
}
