import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import type { Project, SfxCue, SfxType } from '@papercraft/project-schema';
import { synthesizeSfxById } from './sfxCatalog';

const execFileAsync = promisify(execFile);

export interface NarrationAnalysisResult {
  durationSec: number;
  speechSegments: { startSec: number; endSec: number }[];
  silences: { startSec: number; endSec: number }[];
}

function writeWav16Mono(filePath: string, samples: Float32Array, sampleRate = 44100): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const numSamples = samples.length;
  const dataSize = numSamples * 2;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); // PCM
  buf.writeUInt16LE(1, 20); // linear PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-0.98, Math.min(0.98, samples[i]));
    buf.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buf);
}

function seededNoise(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 4294967296) * 2 - 1;
  };
}

/**
 * Generates clean, tactile procedural Foley WAV assets for paper-craft SFX
 * and a warm documentary ambient acoustic music bed when external files are not provided.
 */
export function synthesizeProceduralSfx(sfxType: SfxType, outPath: string, durationSec = 1.0): string {
  const sr = 44100;
  const n = Math.max(2205, Math.round(durationSec * sr));
  const out = new Float32Array(n);
  const rand = seededNoise(sfxType.length * 997 + 13);

  let lp = 0;
  let hpPrev = 0;

  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const p = i / n;
    const raw = rand();
    lp = lp * 0.85 + raw * 0.15;
    const bp = raw - lp * 0.7;

    if (sfxType === 'paper-rustle' || sfxType === 'quill-write') {
      const env = Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(t * 28));
      out[i] = (bp - hpPrev * 0.5) * env * 0.24;
      hpPrev = bp;
    } else if (sfxType === 'paper-fold') {
      const env = Math.exp(-t * 6.5) * Math.sin(Math.min(1, t * 40) * Math.PI * 0.5);
      out[i] = (bp * 0.8 + Math.sin(t * 2 * Math.PI * 320) * 0.12) * env * 0.32;
    } else if (sfxType === 'paper-tear') {
      const pulses = 0.5 + 0.5 * Math.sin(t * 65);
      const env = Math.sin(Math.PI * p);
      out[i] = bp * pulses * env * 0.34;
    } else if (sfxType === 'telegraph-tick' || sfxType === 'mechanical-click') {
      // Rhythmic Morse clicks at t=0.05, 0.22, 0.42, 0.70
      const hits = [0.04, 0.2, 0.38, 0.65];
      let v = 0;
      for (const h of hits) {
        const dt = t - h;
        if (dt >= 0 && dt < 0.08) {
          v +=
            (Math.sin(dt * 2 * Math.PI * 1650) * 0.5 +
              Math.sin(dt * 2 * Math.PI * 840) * 0.35 +
              raw * 0.25) *
            Math.exp(-dt * 85);
        }
      }
      out[i] = v * 0.42;
    } else if (sfxType === 'gear-turn') {
      const tick = Math.max(0, Math.sin(t * 2 * Math.PI * 9));
      out[i] = (Math.sin(t * 2 * Math.PI * 260) * 0.3 + bp * 0.4) * Math.pow(tick, 6) * 0.28;
    } else if (sfxType === 'electric-spark') {
      const env = Math.sin(Math.PI * p);
      const shimmer =
        Math.sin(t * 2 * Math.PI * 523.25) * 0.22 +
        Math.sin(t * 2 * Math.PI * 783.99) * 0.16 +
        Math.sin(t * 2 * Math.PI * 1046.5) * 0.1;
      out[i] = (shimmer + bp * 0.08) * env * 0.42;
    } else if (sfxType === 'footsteps') {
      const step = (t % 0.42);
      const env = step < 0.09 ? Math.exp(-step * 42) : 0;
      out[i] = (Math.sin(step * 2 * Math.PI * 115) * 0.5 + lp * 0.5) * env * 0.38;
    } else if (sfxType === 'whoosh') {
      const env = Math.sin(Math.PI * p);
      out[i] = lp * env * 0.35;
    } else {
      const env = Math.exp(-t * 8);
      out[i] = (Math.sin(t * 2 * Math.PI * 180) * 0.3 + lp * 0.4) * env * 0.3;
    }
  }

  writeWav16Mono(outPath, out, sr);
  return outPath;
}

/**
 * Generates a warm, gentle documentary underscore WAV (D major -> A -> Bm -> G progression)
 * with soft bell/pad harmonics so the final video has cohesive cinematic atmosphere.
 */
export function synthesizeDocumentaryMusic(outPath: string, durationSec: number): string {
  const sr = 44100;
  const totalSec = Math.max(5, durationSec);
  const n = Math.round(totalSec * sr);
  const out = new Float32Array(n);

  const chords = [
    [146.83, 220.0, 293.66, 369.99], // D major
    [110.0, 220.0, 277.18, 329.63], // A major
    [123.47, 246.94, 293.66, 369.99], // B minor
    [98.0, 196.0, 246.94, 293.66], // G major
  ];
  const barSec = 4.0;

  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const chordIdx = Math.floor(t / barSec) % chords.length;
    const localT = t % barSec;
    const chord = chords[chordIdx];

    // Smooth crossfaded bar envelope
    const barEnv = Math.sin(Math.min(1, localT / 0.55) * (Math.PI / 2)) *
      (localT > barSec - 0.55 ? Math.sin(((barSec - localT) / 0.55) * (Math.PI / 2)) : 1);

    let sum = 0;
    for (let c = 0; c < chord.length; c++) {
      const f = chord[c];
      sum += Math.sin(2 * Math.PI * f * t) * (c === 0 ? 0.34 : 0.2);
      sum += Math.sin(2 * Math.PI * f * 2 * t) * 0.05;
    }

    // Subtle plucked celesta arpeggio note every 0.8s
    const arpPhase = t % 0.8;
    const arpNote = chord[Math.floor(t / 0.8) % chord.length] * 2;
    const arpEnv = Math.exp(-arpPhase * 4.5);
    const arp = Math.sin(2 * Math.PI * arpNote * t) * arpEnv * 0.14;

    const masterFadeIn = Math.min(1, t / 1.2);
    const masterFadeOut = Math.min(1, Math.max(0, (totalSec - t) / 1.8));
    out[i] = (sum * barEnv + arp) * 0.24 * masterFadeIn * masterFadeOut;
  }

  writeWav16Mono(outPath, out, sr);
  return outPath;
}

export async function analyzeNarrationAudio(audioPath: string): Promise<NarrationAnalysisResult> {
  if (!fs.existsSync(audioPath)) {
    throw new Error(`Narration audio file not found: ${audioPath}`);
  }

  const { stdout: probeOut } = await execFileAsync('ffprobe', [
    '-v',
    'error',
    '-show_entries',
    'format=duration',
    '-of',
    'default=noprint_wrappers=1:nokey=1',
    audioPath,
  ]);
  const durationSec = Math.max(0.5, parseFloat(probeOut.trim()) || 0);

  const { stderr } = await execFileAsync('ffmpeg', [
    '-i',
    audioPath,
    '-af',
    'silencedetect=noise=-34dB:d=0.28',
    '-f',
    'null',
    '-',
  ]);

  const silences: { startSec: number; endSec: number }[] = [];
  const startRegex = /silence_start:\s*([0-9.]+)/g;
  const endRegex = /silence_end:\s*([0-9.]+)/g;

  const starts: number[] = [];
  const ends: number[] = [];
  let m: RegExpExecArray | null;
  while ((m = startRegex.exec(stderr)) !== null) starts.push(parseFloat(m[1]));
  while ((m = endRegex.exec(stderr)) !== null) ends.push(parseFloat(m[1]));

  for (let i = 0; i < starts.length; i++) {
    silences.push({
      startSec: starts[i],
      endSec: ends[i] ?? durationSec,
    });
  }

  const speechSegments: { startSec: number; endSec: number }[] = [];
  let cursor = 0;
  for (const s of silences) {
    if (s.startSec > cursor + 0.08) {
      speechSegments.push({ startSec: cursor, endSec: s.startSec });
    }
    cursor = Math.max(cursor, s.endSec);
  }
  if (durationSec > cursor + 0.08) {
    speechSegments.push({ startSec: cursor, endSec: durationSec });
  }

  return { durationSec, speechSegments, silences };
}

export interface AudioMixOptions {
  project: Project;
  assetsDir: string;
  outMixWavPath: string;
}

/**
 * Prepares all SFX & music files and mixes narration (if provided),
 * ducked music, and frame-synchronized SFX cues into a normalized stereo WAV.
 */
export async function buildProjectAudioMix(opts: AudioMixOptions): Promise<string> {
  const { project, assetsDir, outMixWavPath } = opts;
  const totalSec = project.scenes.reduce((acc, s) => acc + s.durationSec, 0);
  const sfxDir = path.join(assetsDir, 'sfx');
  fs.mkdirSync(sfxDir, { recursive: true });
  fs.mkdirSync(path.dirname(outMixWavPath), { recursive: true });

  // 1. Ensure background music track exists
  const musicPath =
    project.music.audioPath && fs.existsSync(project.music.audioPath)
      ? project.music.audioPath
      : synthesizeDocumentaryMusic(path.join(assetsDir, 'music-bed.wav'), totalSec);

  // 2. Collect all SFX cues across scenes with absolute start timestamps
  const resolvedCues: { filePath: string; atSec: number; volume: number }[] = [];
  let sceneOffsetSec = 0;
  for (const scene of project.scenes) {
    for (const cue of scene.sfx) {
      const cueKey = cue.sfxId ?? cue.sfxType;
      const cueFile =
        cue.audioPath && fs.existsSync(cue.audioPath)
          ? cue.audioPath
          : synthesizeSfxById(
              cueKey,
              path.join(sfxDir, `${scene.id}-${cue.id}-${cueKey}.wav`),
              cue.durationSec,
            );
      resolvedCues.push({
        filePath: cueFile,
        atSec: Math.max(0, sceneOffsetSec + cue.atSec),
        volume: cue.volume,
      });
    }
    sceneOffsetSec += scene.durationSec;
  }

  const hasNarration = Boolean(
    project.narration.audioPath && fs.existsSync(project.narration.audioPath),
  );

  // Build ffmpeg filter_complex
  const inputs: string[] = ['-i', musicPath];
  const filterParts: string[] = [];

  // Input 0: music padded/trimmed to totalSec with fade in/out
  const fadeOutStart = Math.max(0.2, totalSec - project.music.fadeOutSec);
  filterParts.push(
    `[0:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${totalSec.toFixed(3)},apad=whole_dur=${totalSec.toFixed(3)},volume=${project.music.volume.toFixed(3)},afade=t=in:st=0:d=${project.music.fadeInSec.toFixed(2)},afade=t=out:st=${fadeOutStart.toFixed(2)}:d=${project.music.fadeOutSec.toFixed(2)}[music]`,
  );

  let nextIdx = 1;
  const mixInputs: string[] = [];

  if (hasNarration && project.narration.audioPath) {
    const narrIdx = nextIdx++;
    inputs.push('-i', project.narration.audioPath);
    filterParts.push(
      `[${narrIdx}:a]aformat=sample_rates=44100:channel_layouts=stereo,apad=whole_dur=${totalSec.toFixed(3)},atrim=0:${totalSec.toFixed(3)},asplit=2[narr][narr_sc]`,
    );
    filterParts.push(
      `[music][narr_sc]sidechaincompress=threshold=0.03:ratio=4:attack=80:release=420[music_ducked]`,
    );
    mixInputs.push('[narr]', '[music_ducked]');
  } else {
    mixInputs.push('[music]');
  }

  for (const cue of resolvedCues) {
    const idx = nextIdx++;
    inputs.push('-i', cue.filePath);
    const delayMs = Math.round(cue.atSec * 1000);
    const label = `sfx_${idx}`;
    filterParts.push(
      `[${idx}:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=${cue.volume.toFixed(2)},adelay=${delayMs}|${delayMs}[${label}]`,
    );
    mixInputs.push(`[${label}]`);
  }

  filterParts.push(
    `${mixInputs.join('')}amix=inputs=${mixInputs.length}:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.92[mixout]`,
  );

  await execFileAsync('ffmpeg', [
    '-y',
    ...inputs,
    '-filter_complex',
    filterParts.join(';'),
    '-map',
    '[mixout]',
    '-t',
    totalSec.toFixed(3),
    '-c:a',
    'pcm_s16le',
    outMixWavPath,
  ]);

  return outMixWavPath;
}

// Reusable procedural SFX catalog (self-contained; existing synthesis above is unchanged).
export * from './sfxCatalog';
