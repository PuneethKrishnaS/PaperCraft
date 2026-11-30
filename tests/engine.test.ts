import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  HeuristicDocumentaryPlanner,
  OpenAICompatiblePlanner,
  alignScriptToSpeech,
  buildTelegraphDemoProject,
  compileStoryboardToProject,
  createPlannerProvider,
} from '@papercraft/ai-planner';
import { planProjectFromNarrationAudio } from '../apps/studio/src/narration.js';
import {
  applyEasing,
  assemble,
  createFrameContext,
  createSeededRandom,
  fadeIn,
  fold,
  typewriter,
  withAnticipation,
} from '@papercraft/animation-core';
import { AssetManager } from '@papercraft/asset-manager';
import { synthesizeDocumentaryMusic, synthesizeProceduralSfx } from '@papercraft/audio-engine';
import { evaluateCameraAtFrame } from '@papercraft/camera-system';
import { evaluateWirePathPoint } from '@papercraft/object-system';
import {
  generateDeckledRectPath,
  generateMountainPath,
  generateRiverPath,
} from '@papercraft/paper-materials';
import { validateProject } from '@papercraft/project-schema';
import { compareFramesWithBaseline, validateProjectIntegrity } from '@papercraft/qc-engine';
import {
  applyRenderFormat,
  computeSceneHash,
  duplicateProject,
  loadProject,
  saveProject,
  updateSceneInProject,
} from '@papercraft/render-engine';
import { computeAspectFit, defaultSceneRegistry } from '@papercraft/scene-templates';
import {
  buildSubtitleCues,
  countGraphemes,
  generateAss,
  generateSrt,
  wrapUnicodeLines,
} from '@papercraft/subtitle-engine';
import { computeSceneTimings, computeTotalFrames, secToFrame } from '@papercraft/timeline';

describe('Paper-Craft Animation Video Engine Core', () => {
  it('validates the 5-scene Telegraph demonstration project schema & integrity', () => {
    const proj = buildTelegraphDemoProject();
    const validated = validateProject(proj);
    expect(validated.scenes).toHaveLength(5);
    expect(validated.renderSettings.width).toBe(1080);
    expect(validated.renderSettings.height).toBe(1920);
    expect(validated.renderSettings.fps).toBe(30);

    const integrity = validateProjectIntegrity(validated);
    expect(integrity.issues.filter((i) => i.severity === 'error')).toHaveLength(0);
  });

  it('registers all 14 required documentary scene templates', () => {
    const required = [
      'HistoricalPortraitScene',
      'MachineRevealScene',
      'PaperMapScene',
      'TimelineScene',
      'DocumentScene',
      'QuoteScene',
      'DiagramScene',
      'ComparisonScene',
      'EnvironmentRevealScene',
      'CharacterInteractionScene',
      'ObjectAssemblyScene',
      'PaperTransitionScene',
      'QuestionScene',
      'CinematicEndingScene',
    ] as const;

    for (const tmpl of required) {
      expect(defaultSceneRegistry.has(tmpl)).toBe(true);
    }
    expect(defaultSceneRegistry.list().length).toBeGreaterThanOrEqual(14);
  });

  it('evaluates deterministic animation primitives and easings', () => {
    const r1 = createSeededRandom(42);
    const r2 = createSeededRandom(42);
    expect([r1(), r1(), r1()]).toEqual([r2(), r2(), r2()]);

    expect(applyEasing(0, 'cubicInOut')).toBe(0);
    expect(applyEasing(1, 'cubicInOut')).toBe(1);
    expect(withAnticipation(0.09)).toBeLessThan(0);
    expect(withAnticipation(1)).toBeCloseTo(1, 5);

    const ctxStart = createFrameContext(0, 30, 60);
    const ctxEnd = createFrameContext(59, 30, 60);
    expect(fadeIn(ctxStart, { startFrame: 0, durationFrames: 20 }).opacity).toBe(0);
    expect(fadeIn(ctxEnd, { startFrame: 0, durationFrames: 20 }).opacity).toBe(1);
    expect(fold(ctxEnd, { startFrame: 0, durationFrames: 30 }).foldProgress).toBe(1);
    expect(assemble(ctxEnd, { startFrame: 0, durationFrames: 30 }).opacity).toBe(1);
    expect(typewriter('Telegraph', createFrameContext(22, 30, 60), { durationFrames: 45 })).toBe('Tele');
  });

  it('computes frame timings, camera keyframes, and wire signal tracking', () => {
    const proj = buildTelegraphDemoProject();
    const timings = computeSceneTimings(proj.scenes, 30);
    expect(timings[0].startFrame).toBe(0);
    expect(computeTotalFrames(proj.scenes, 30)).toBe(secToFrame(26, 30));

    const camMid = evaluateCameraAtFrame(proj.scenes[0].camera, 82, 165);
    expect(camMid.x).toBeGreaterThan(-60);
    expect(camMid.x).toBeLessThan(260);

    const tracked = evaluateCameraAtFrame(proj.scenes[3].camera, 75, 150, {
      'signal-pulse': { x: 140, y: -25 },
    });
    expect(tracked.x).toBeCloseTo(140, 2);

    const wirePt = evaluateWirePathPoint(
      [
        { x: 0, y: 100 },
        { x: 500, y: 100 },
      ],
      0.5,
      40,
    );
    expect(wirePt.x).toBeCloseTo(250, 1);
    expect(wirePt.y).toBeCloseTo(120, 1); // sag midpoint is 0.5 * 40
  });

  it('generates deterministic cut-paper SVG paths', () => {
    const d1 = generateDeckledRectPath(0, 0, 200, 100, 0.35, 99);
    const d2 = generateDeckledRectPath(0, 0, 200, 100, 0.35, 99);
    expect(d1).toBe(d2);
    expect(d1.startsWith('M ')).toBe(true);
    expect(d1.endsWith('Z')).toBe(true);

    const mt = generateMountainPath(1000, 500, 250, 4, 17);
    expect(mt.peakCoords.length).toBe(4);
    const river = generateRiverPath(200, 300, 300, 900, 30, 120);
    expect(river.fillPath.endsWith('Z')).toBe(true);
  });

  it('supports Unicode subtitles including Kannada and exports SRT/ASS', () => {
    const kannada = 'ದೂರದ ಪಟ್ಟಣಗಳನ್ನು ಒಂದೇ ತಂತಿಯು ಕ್ಷಣಾರ್ಧದಲ್ಲಿ ಜೋಡಿಸಿತು.';
    const wrapped = wrapUnicodeLines(kannada, 24);
    expect(wrapped.length).toBeGreaterThan(1);

    const proj = buildTelegraphDemoProject();
    const cues = buildSubtitleCues(proj);
    expect(cues).toHaveLength(5);

    const srt = generateSrt(cues);
    expect(srt).toContain('00:00:00,');
    expect(srt).toContain('centuries');

    const ass = generateAss(cues, proj.subtitleStyle, 1080, 1920);
    expect(ass).toContain('PlayResX: 1080');
    expect(ass).toContain('Dialogue:');
  });

  it('round-trips Kannada Unicode through SRT/ASS with grapheme-safe wrapping', () => {
    const kannada = 'ದೂರದ ಪಟ್ಟಣಗಳನ್ನು ಒಂದೇ ತಂತಿಯು ಕ್ಷಣಾರ್ಧದಲ್ಲಿ ಜೋಡಿಸಿತು.';
    const cues = [{
      index: 1,
      startSec: 0,
      endSec: 3,
      text: kannada,
      lines: wrapUnicodeLines(kannada, 12),
      words: [],
    }];

    expect(countGraphemes('ಕ್ಷ')).toBe(2); // Kannada conjunct = 2 grapheme clusters
    expect(cues[0].lines.every((l) => countGraphemes(l) <= 12)).toBe(true);
    expect(generateSrt(cues)).toContain('ತಂತಿಯು');
    expect(generateAss(cues, { fontFamily: '"Noto Sans Kannada", serif' } as never, 1080, 1920))
      .toContain('Style: Default,Noto Sans Kannada,');
  });

  it('breaks long unspaced words instead of overflowing the subtitle line', () => {
    const long = 'ExtraordinarilyLongUnbrokenWordThatMustWrap';
    const lines = wrapUnicodeLines(long, 12);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.join('')).toBe(long);
  });

  it('plans a storyboard from narration script and compiles into a valid project', async () => {
    const planner = new HeuristicDocumentaryPlanner();
    const plan = await planner.planStoryboard({
      topic: 'History of Printing',
      script:
        'Before books were common, scribes copied every page by hand. A printing press machine changed everything. Ideas raced across continents forever.',
    });
    expect(plan.beats).toHaveLength(3);
    const compiled = compileStoryboardToProject(plan);
    expect(validateProjectIntegrity(compiled).issues.filter((i) => i.severity === 'error')).toHaveLength(0);
  });

  it('validates LLM planner output and rejects unsafe/invalid scene plans', async () => {
    const valid = {
      topic: 'Test Topic',
      paletteId: 'historical-documentary',
      beats: [{
        sceneId: 'scene-1', narrationText: 'A quiet beginning.', keyIdea: 'Beginnings',
        visualMetaphor: 'A paper seed unfolds.', template: 'EnvironmentRevealScene',
        focalPoint: 'Seed', emotion: 'mystery', cameraPlan: 'Push in slowly',
        objects: ['town'], sfxHints: ['paper-rustle'], transition: 'cross-fade',
      }],
    };
    const fakeFetch = (async () => ({
      ok: true,
      status: 200,
      json: async () => ({ choices: [{ message: { content: `\`\`\`json\n${JSON.stringify(valid)}\n\`\`\`` } }] }),
    })) as unknown as typeof fetch;

    const planner = new OpenAICompatiblePlanner({ apiKey: 'test-key', fetchImpl: fakeFetch });
    const plan = await planner.planStoryboard({ topic: 'Test Topic', script: 'A quiet beginning.' });
    expect(plan.beats[0].template).toBe('EnvironmentRevealScene');
    expect(createPlannerProvider().name).toBe('heuristic-documentary-planner');

    const badFetch = (async () => ({
      ok: true,
      status: 200,
      json: async () => ({ choices: [{ message: { content: JSON.stringify({
        ...valid,
        beats: [{ ...valid.beats[0], template: 'ArbitraryCodeScene' }],
      }) } }] }),
    })) as unknown as typeof fetch;
    await expect(
      new OpenAICompatiblePlanner({ apiKey: 'k', fetchImpl: badFetch }).planStoryboard({ topic: 't', script: 's' }),
    ).rejects.toThrow();
  });

  it('aligns script sentences to measured speech intervals', async () => {
    const aligned = alignScriptToSpeech(
      ['First idea.', 'Second idea.', 'Third idea.'],
      [{ startSec: 0, endSec: 2 }, { startSec: 3, endSec: 5 }, { startSec: 6, endSec: 8 }],
      8,
    );
    expect(aligned).toHaveLength(3);
    expect(aligned.map((a) => a.text)).toEqual(['First idea.', 'Second idea.', 'Third idea.']);
    expect(aligned.map((a) => a.durationSec)).toEqual([2, 3, 3]);
    expect(aligned[0].startSec).toBe(0);

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercraft-narration-'));
    const audioPath = path.join(tmpDir, 'narration.wav');
    const sr = 44100;
    const total = 6 * sr;
    const samples = new Float32Array(total);
    // Three 1s "speech" bursts with 1s silences, loud enough for silencedetect.
    for (let i = 0; i < total; i++) {
      const sec = i / sr;
      if ((sec % 2) < 1) samples[i] = Math.sin(2 * Math.PI * 220 * i / sr) * 0.5;
    }
    const buf = Buffer.alloc(44 + total * 2);
    buf.write('RIFF', 0); buf.writeUInt32LE(36 + total * 2, 4); buf.write('WAVE', 8);
    buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
    buf.writeUInt16LE(1, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28);
    buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36);
    buf.writeUInt32LE(total * 2, 40);
    for (let i = 0; i < total; i++) buf.writeInt16LE(Math.round(samples[i] * 32767), 44 + i * 2);
    fs.writeFileSync(audioPath, buf);

    const project = await planProjectFromNarrationAudio({
      audioPath,
      topic: 'Timing Test',
      script: 'A first statement. A second statement. A third statement.',
    });
    expect(project.narration.audioPath).toBe(audioPath);
    expect(project.scenes).toHaveLength(3);
    expect(project.scenes.reduce((a, s) => a + s.durationSec, 0)).toBeGreaterThan(5);
    expect(validateProjectIntegrity(project).issues.filter((i) => i.severity === 'error')).toHaveLength(0);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('synthesizes valid WAV SFX & music assets and lists asset metadata', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercraft-test-'));
    const sfxPath = synthesizeProceduralSfx('telegraph-tick', path.join(tmpDir, 'tick.wav'), 0.8);
    const musicPath = synthesizeDocumentaryMusic(path.join(tmpDir, 'music.wav'), 5);

    expect(fs.existsSync(sfxPath)).toBe(true);
    expect(fs.statSync(sfxPath).size).toBeGreaterThan(44);
    expect(fs.existsSync(musicPath)).toBe(true);
    expect(fs.statSync(musicPath).size).toBeGreaterThan(44);

    const am = new AssetManager();
    expect(am.search('cream').length).toBeGreaterThan(0);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('fits the portrait design stage into landscape and square frames', () => {
    const native = computeAspectFit(1080, 1920);
    expect(native.isNative).toBe(true);
    expect(native.scale).toBe(1);

    const landscape = computeAspectFit(1920, 1080);
    expect(landscape.scale).toBeCloseTo(0.5625, 4);
    expect(landscape.stageHeight).toBeCloseTo(1080, 4);
    expect(landscape.offsetX).toBeCloseTo(656.25, 2);

    const square = computeAspectFit(1080, 1080);
    expect(square.scale).toBeCloseTo(0.5625, 4);
    expect(square.offsetX).toBeCloseTo(236.25, 2);
    expect(square.offsetY).toBe(0);
  });

  it('detects visual regressions with ffmpeg PSNR/SSIM frame comparison', async () => {
    const { execFileSync } = await import('node:child_process');
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercraft-qc-'));
    const currentDir = path.join(tmpDir, 'current');
    fs.mkdirSync(currentDir, { recursive: true });
    const baseline = path.join(tmpDir, 'frame.png');
    const changed = path.join(currentDir, 'frame.png');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=red:s=64x64', '-frames:v', '1', baseline]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=green:s=64x64', '-frames:v', '1', changed]);

    const identical = await compareFramesWithBaseline([baseline], tmpDir);
    expect(identical.passed).toBe(true);
    expect(identical.results[0].psnrDb).toBeGreaterThan(30);

    const regressed = await compareFramesWithBaseline([changed], tmpDir);
    expect(regressed.passed).toBe(false);
    expect(regressed.issues[0].code).toBe('VISUAL_REGRESSION');

    const missing = await compareFramesWithBaseline([path.join(tmpDir, 'absent.png')], tmpDir);
    expect(missing.issues[0].code).toBe('BASELINE_MISSING');
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('applies render format presets and invalidates scene caches', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercraft-format-'));
    const projPath = path.join(tmpDir, 'project.json');
    const demo = buildTelegraphDemoProject();
    demo.renderState.sceneCache['scene-1-world-before'] = {
      hash: computeSceneHash(demo, demo.scenes[0]),
      renderedPath: '/tmp/fake.mp4',
      durationSec: demo.scenes[0].durationSec,
      renderedAt: new Date().toISOString(),
    };
    saveProject(projPath, demo);

    const landscape = applyRenderFormat(projPath, 'landscape');
    expect(landscape.renderSettings.width).toBe(1920);
    expect(landscape.renderSettings.height).toBe(1080);
    expect(landscape.renderState.sceneCache).toEqual({});

    const square = applyRenderFormat(projPath, 'square');
    expect(square.renderSettings.width).toBe(1080);
    expect(square.renderSettings.height).toBe(1080);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('supports project save, duplicate, scene editing, and selective cache invalidation', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercraft-proj-'));
    const projPath = path.join(tmpDir, 'project.json');
    const demo = buildTelegraphDemoProject();
    demo.renderState.sceneCache['scene-1-world-before'] = {
      hash: computeSceneHash(demo, demo.scenes[0]),
      renderedPath: '/tmp/fake1.mp4',
      durationSec: demo.scenes[0].durationSec,
      renderedAt: new Date().toISOString(),
    };
    demo.renderState.sceneCache['scene-2-the-message'] = {
      hash: computeSceneHash(demo, demo.scenes[1]),
      renderedPath: '/tmp/fake2.mp4',
      durationSec: demo.scenes[1].durationSec,
      renderedAt: new Date().toISOString(),
    };
    saveProject(projPath, demo);

    const edited = updateSceneInProject(projPath, 'scene-1-world-before', (s) => ({
      ...s,
      durationSec: 6.2,
    }));
    expect(edited.scenes[0].durationSec).toBe(6.2);
    expect(edited.renderState.sceneCache['scene-1-world-before']).toBeUndefined();
    expect(edited.renderState.sceneCache['scene-2-the-message']).toBeDefined();

    const dupPath = duplicateProject(projPath, path.join(tmpDir, 'copy'), 'copy-proj', 'Copied');
    const dup = loadProject(dupPath);
    expect(dup.id).toBe('copy-proj');
    expect(dup.renderState.sceneCache).toEqual({});

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });
});
