import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { ProjectSchema, type Project } from '@papercraft/project-schema';
import { defaultSceneRegistry } from '@papercraft/scene-templates';
import { buildSubtitleCues } from '@papercraft/subtitle-engine';

const execFileAsync = promisify(execFile);

export interface QcIssue {
  severity: 'error' | 'warning';
  code: string;
  message: string;
  sceneId?: string;
}

export interface VideoProbeSummary {
  exists: boolean;
  sizeBytes: number;
  width: number;
  height: number;
  fps: number;
  videoCodec: string;
  audioCodec?: string;
  durationSec: number;
  blackFrameIntervals: { start: number; end: number; duration: number }[];
  maxAudioDb?: number;
  meanAudioDb?: number;
}

export interface VisualRegressionResult {
  framePath: string;
  baselinePath: string;
  psnrDb: number;
  ssim: number;
  passed: boolean;
}

export interface QcReport {
  passed: boolean;
  issues: QcIssue[];
  videoSummary?: VideoProbeSummary;
  inspectedFrames: string[];
  visualRegression?: VisualRegressionResult[];
}

export interface VisualRegressionOptions {
  minPsnrDb?: number;
  minSsim?: number;
}

/** Compares rendered inspection frames against golden baselines using ffmpeg PSNR/SSIM. */
export async function compareFramesWithBaseline(
  frames: string[],
  baselineDir: string,
  options: VisualRegressionOptions = {},
): Promise<{ passed: boolean; issues: QcIssue[]; results: VisualRegressionResult[] }> {
  const minPsnr = options.minPsnrDb ?? 28;
  const minSsim = options.minSsim ?? 0.9;
  const issues: QcIssue[] = [];
  const results: VisualRegressionResult[] = [];

  for (const framePath of frames) {
    const name = path.basename(framePath);
    const baselinePath = path.join(baselineDir, name);
    if (!fs.existsSync(baselinePath)) {
      issues.push({ severity: 'error', code: 'BASELINE_MISSING', message: `Missing baseline frame: ${baselinePath}` });
      continue;
    }

    const { stderr } = await execFileAsync('ffmpeg', [
      '-i', framePath,
      '-i', baselinePath,
      '-lavfi', '[0:v][1:v]psnr;[0:v][1:v]ssim',
      '-f', 'null', '-',
    ]);
    // ffmpeg reports "inf" for identical frames; use a finite sentinel so the
    // report stays valid JSON.
    const parseMetric = (raw: string | undefined): number =>
      raw === 'inf' ? 999 : Number(raw ?? 0);
    const psnrDb = parseMetric(stderr.match(/PSNR[^\n]*average:([0-9.]+|inf)/)?.[1]);
    const ssim = parseMetric(stderr.match(/SSIM[^\n]*All:([0-9.]+|inf)/)?.[1]);
    const passed = psnrDb >= minPsnr && ssim >= minSsim;
    results.push({ framePath, baselinePath, psnrDb, ssim, passed });
    if (!passed) {
      issues.push({
        severity: 'error',
        code: 'VISUAL_REGRESSION',
        message: `${name}: PSNR ${psnrDb.toFixed(2)} dB (< ${minPsnr}) or SSIM ${ssim.toFixed(4)} (< ${minSsim})`,
      });
    }
  }

  return { passed: issues.length === 0, issues, results };
}

export function validateProjectIntegrity(rawProject: unknown): {
  project?: Project;
  issues: QcIssue[];
} {
  const issues: QcIssue[] = [];
  const parsed = ProjectSchema.safeParse(rawProject);
  if (!parsed.success) {
    for (const err of parsed.error.issues) {
      issues.push({
        severity: 'error',
        code: 'SCHEMA_INVALID',
        message: `${err.path.join('.')}: ${err.message}`,
      });
    }
    return { issues };
  }

  const project = parsed.data;
  const charIds = new Set(project.characters.map((c) => c.id));

  for (const scene of project.scenes) {
    if (!defaultSceneRegistry.has(scene.template)) {
      issues.push({
        severity: 'error',
        code: 'UNKNOWN_TEMPLATE',
        sceneId: scene.id,
        message: `Template "${scene.template}" is not registered.`,
      });
    }
    if (scene.durationSec < 0.5) {
      issues.push({
        severity: 'error',
        code: 'DURATION_TOO_SHORT',
        sceneId: scene.id,
        message: `Scene duration ${scene.durationSec}s is under 0.5s.`,
      });
    }
    for (const c of scene.characters) {
      if (charIds.size > 0 && !charIds.has(c.characterId)) {
        issues.push({
          severity: 'warning',
          code: 'MISSING_CHARACTER_DEF',
          sceneId: scene.id,
          message: `Character "${c.characterId}" is not in project.characters catalog (fallback will be used).`,
        });
      }
    }
    if (scene.camera.movementType === 'static' && scene.characters.length === 0 && scene.objects.length === 0) {
      issues.push({
        severity: 'warning',
        code: 'POTENTIALLY_STATIC_SCENE',
        sceneId: scene.id,
        message: 'Scene has static camera and no objects/characters.',
      });
    }
  }

  const subCues = buildSubtitleCues(project);
  for (let i = 1; i < subCues.length; i++) {
    if (subCues[i].startSec < subCues[i - 1].endSec - 0.01) {
      issues.push({
        severity: 'error',
        code: 'SUBTITLE_OVERLAP',
        message: `Subtitle ${i + 1} starts (${subCues[i].startSec}s) before previous ends (${subCues[i - 1].endSec}s).`,
      });
    }
  }

  if (project.narration.audioPath && !fs.existsSync(project.narration.audioPath)) {
    issues.push({
      severity: 'error',
      code: 'MISSING_NARRATION_FILE',
      message: `Narration audio file does not exist: ${project.narration.audioPath}`,
    });
  }

  return { project, issues };
}

function parseFps(rateStr: string): number {
  const [n, d] = rateStr.split('/').map(Number);
  if (!d) return Number(rateStr) || 0;
  return Number((n / d).toFixed(2));
}

export async function inspectRenderedVideo(
  videoPath: string,
  expectedWidth: number,
  expectedHeight: number,
  expectedFps: number,
  expectedDurationSec: number,
): Promise<{ summary: VideoProbeSummary; issues: QcIssue[] }> {
  const issues: QcIssue[] = [];
  if (!fs.existsSync(videoPath)) {
    return {
      summary: {
        exists: false,
        sizeBytes: 0,
        width: 0,
        height: 0,
        fps: 0,
        videoCodec: '',
        durationSec: 0,
        blackFrameIntervals: [],
      },
      issues: [
        {
          severity: 'error',
          code: 'OUTPUT_MISSING',
          message: `Rendered video file not found: ${videoPath}`,
        },
      ],
    };
  }

  const stat = fs.statSync(videoPath);
  if (stat.size < 10_000) {
    issues.push({
      severity: 'error',
      code: 'OUTPUT_TOO_SMALL',
      message: `Rendered MP4 is unexpectedly small (${stat.size} bytes).`,
    });
  }

  const { stdout: probeRaw } = await execFileAsync('ffprobe', [
    '-v',
    'error',
    '-print_format',
    'json',
    '-show_format',
    '-show_streams',
    videoPath,
  ]);
  const probe = JSON.parse(probeRaw) as {
    format?: { duration?: string };
    streams?: Array<{
      codec_type?: string;
      codec_name?: string;
      width?: number;
      height?: number;
      r_frame_rate?: string;
    }>;
  };

  const vStream = probe.streams?.find((s) => s.codec_type === 'video');
  const aStream = probe.streams?.find((s) => s.codec_type === 'audio');
  const durationSec = parseFloat(probe.format?.duration ?? '0') || 0;
  const width = vStream?.width ?? 0;
  const height = vStream?.height ?? 0;
  const fps = parseFps(vStream?.r_frame_rate ?? '0');

  if (!vStream) {
    issues.push({ severity: 'error', code: 'NO_VIDEO_STREAM', message: 'MP4 contains no video stream.' });
  } else {
    if (width !== expectedWidth || height !== expectedHeight) {
      issues.push({
        severity: 'error',
        code: 'RESOLUTION_MISMATCH',
        message: `Expected ${expectedWidth}x${expectedHeight}, got ${width}x${height}.`,
      });
    }
    if (Math.abs(fps - expectedFps) > 0.5) {
      issues.push({
        severity: 'error',
        code: 'FPS_MISMATCH',
        message: `Expected ${expectedFps} fps, got ${fps} fps.`,
      });
    }
    if (vStream.codec_name !== 'h264') {
      issues.push({
        severity: 'warning',
        code: 'CODEC_MISMATCH',
        message: `Expected h264 video codec, got ${vStream.codec_name}.`,
      });
    }
  }

  if (!aStream) {
    issues.push({ severity: 'error', code: 'NO_AUDIO_STREAM', message: 'MP4 contains no audio stream.' });
  }

  if (Math.abs(durationSec - expectedDurationSec) > 0.6) {
    issues.push({
      severity: 'warning',
      code: 'DURATION_DRIFT',
      message: `Expected ~${expectedDurationSec.toFixed(2)}s, got ${durationSec.toFixed(2)}s.`,
    });
  }

  // Black frame detection
  const { stderr: blackErr } = await execFileAsync('ffmpeg', [
    '-i',
    videoPath,
    '-vf',
    'blackdetect=d=0.1:pix_th=0.08',
    '-an',
    '-f',
    'null',
    '-',
  ]);
  const blackFrameIntervals: { start: number; end: number; duration: number }[] = [];
  const blackRe = /black_start:([0-9.]+)\s+black_end:([0-9.]+)\s+black_duration:([0-9.]+)/g;
  let bm: RegExpExecArray | null;
  while ((bm = blackRe.exec(blackErr)) !== null) {
    blackFrameIntervals.push({
      start: parseFloat(bm[1]),
      end: parseFloat(bm[2]),
      duration: parseFloat(bm[3]),
    });
  }
  if (blackFrameIntervals.length > 0) {
    issues.push({
      severity: 'error',
      code: 'BLACK_FRAMES_DETECTED',
      message: `Detected ${blackFrameIntervals.length} black frame interval(s).`,
    });
  }

  // Audio volume / clipping check
  let maxAudioDb: number | undefined;
  let meanAudioDb: number | undefined;
  if (aStream) {
    const { stderr: volErr } = await execFileAsync('ffmpeg', [
      '-i',
      videoPath,
      '-vn',
      '-af',
      'volumedetect',
      '-f',
      'null',
      '-',
    ]);
    const maxMatch = /max_volume:\s*(-?[0-9.]+)\s*dB/.exec(volErr);
    const meanMatch = /mean_volume:\s*(-?[0-9.]+)\s*dB/.exec(volErr);
    if (maxMatch) maxAudioDb = parseFloat(maxMatch[1]);
    if (meanMatch) meanAudioDb = parseFloat(meanMatch[1]);

    if (maxAudioDb !== undefined && maxAudioDb >= 0) {
      issues.push({
        severity: 'warning',
        code: 'AUDIO_CLIPPING',
        message: `Audio peak reached ${maxAudioDb} dB (possible clipping).`,
      });
    }
    if (maxAudioDb !== undefined && maxAudioDb < -60) {
      issues.push({
        severity: 'warning',
        code: 'AUDIO_SILENT',
        message: `Audio peak is very low (${maxAudioDb} dB).`,
      });
    }
  }

  return {
    summary: {
      exists: true,
      sizeBytes: stat.size,
      width,
      height,
      fps,
      videoCodec: vStream?.codec_name ?? '',
      audioCodec: aStream?.codec_name,
      durationSec,
      blackFrameIntervals,
      maxAudioDb,
      meanAudioDb,
    },
    issues,
  };
}

export async function extractInspectionFrames(
  videoPath: string,
  project: Project,
  outDir: string,
): Promise<string[]> {
  fs.mkdirSync(outDir, { recursive: true });
  const frames: string[] = [];
  let cursor = 0;

  for (const scene of project.scenes) {
    const midSec = cursor + scene.durationSec * 0.55;
    cursor += scene.durationSec;
    const outPng = path.join(outDir, `${scene.id}-mid.png`);
    await execFileAsync('ffmpeg', [
      '-y',
      '-ss',
      midSec.toFixed(2),
      '-i',
      videoPath,
      '-frames:v',
      '1',
      '-q:v',
      '2',
      outPng,
    ]);
    if (fs.existsSync(outPng)) frames.push(outPng);
  }
  return frames;
}

export async function runFullQualityControl(
  project: Project,
  videoPath: string,
  inspectionDir: string,
  options: { baselineDir?: string } & VisualRegressionOptions = {},
): Promise<QcReport> {
  const { issues: structIssues } = validateProjectIntegrity(project);
  const totalSec = project.scenes.reduce((a, s) => a + s.durationSec, 0);

  const { summary, issues: mediaIssues } = await inspectRenderedVideo(
    videoPath,
    project.renderSettings.width,
    project.renderSettings.height,
    project.renderSettings.fps,
    totalSec,
  );

  const inspectedFrames = summary.exists
    ? await extractInspectionFrames(videoPath, project, inspectionDir)
    : [];

  let regression: VisualRegressionResult[] | undefined;
  if (options.baselineDir) {
    const diff = await compareFramesWithBaseline(inspectedFrames, options.baselineDir, options);
    regression = diff.results;
    mediaIssues.push(...diff.issues);
  }

  const allIssues = [...structIssues, ...mediaIssues];
  const hasErrors = allIssues.some((i) => i.severity === 'error');

  return {
    passed: !hasErrors,
    issues: allIssues,
    videoSummary: summary,
    inspectedFrames,
    visualRegression: regression,
  };
}
