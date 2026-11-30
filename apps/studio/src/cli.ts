import fs from 'node:fs';
import path from 'node:path';
import {
  buildTelegraphDemoProject,
  compileStoryboardToProject,
  createPlannerProvider,
  type PlannerProviderName,
} from '@papercraft/ai-planner';
import { planProjectFromNarrationAudio } from './narration.js';
import { AssetManager } from '@papercraft/asset-manager';
import { listPaperObjects } from '@papercraft/object-system';
import { SFX_CATALOG } from '@papercraft/audio-engine';
import { runFullQualityControl, validateProjectIntegrity } from '@papercraft/qc-engine';
import {
  RENDER_FORMATS,
  applyRenderFormat,
  duplicateProject,
  loadProject,
  renderFullProject,
  renderSingleScene,
  saveProject,
  updateSceneInProject,
  type RenderFormatName,
} from '@papercraft/render-engine';

function findBrowserExecutable(): string | undefined {
  // Prefer an already-installed browser so Remotion never needs to download a
  // separate Chrome Headless Shell. Brave is the Chromium-based browser bundled
  // with the OpenCode desktop app and is a drop-in replacement for Remotion.
  const candidates = [
    process.env.REMOTION_CHROME_EXECUTABLE,
    process.env.REMOTION_BROWSER_EXECUTABLE,
    '/usr/bin/brave-browser-stable',
    '/usr/bin/brave-browser',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean) as string[];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

function getFlag(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  return undefined;
}

async function main() {
  const [, , cmd, ...args] = process.argv;

  if (!cmd || cmd === '--help' || cmd === '-h') {
    console.log(`Paper-Craft Animation Video Engine CLI

Commands:
  create-demo [dir]                            Create the Telegraph Documentary demo project
  plan --topic <t> --script <s> --out <file>   Plan & validate a project from script
       [--provider heuristic|llm]              Use the heuristic planner or an OpenAI-compatible LLM
  plan-audio --audio <file> [--script <s>]     Plan from recorded narration using speech detection
       --topic <t> --out <file>
  render <project.json> [--force]              Render full video (cached per scene + audio + QC)
       [--browser <path>] [--format <name>]    Select browser binary & aspect format preset
  render-scene <project.json> <sceneId>        Render/regenerate a single scene
  edit-scene <project.json> <sceneId>          Edit scene duration/headline & invalidate its cache
  duplicate <src.json> <targetDir> <newId>     Duplicate an existing project
  qc <project.json> [--baseline <dir>]         Run Quality Control + visual regression vs baseline
  objects [category]                           List 166 reusable paper objects
  sfx [category]                               List 157 procedural SFX effects
  assets [--summary]                           List/count all registered assets
`);
    process.exit(0);
  }

  if (cmd === 'create-demo') {
    const outDir = path.resolve(args[0] ?? 'examples/telegraph-documentary');
    const project = buildTelegraphDemoProject();
    const projectPath = path.join(outDir, 'project.json');
    saveProject(projectPath, project);

    const am = new AssetManager();
    am.saveManifest(path.join(outDir, 'assets-manifest.json'));

    console.log(`Created demonstration project at: ${projectPath}`);
    console.log(`Scenes: ${project.scenes.length}, Total duration: ${project.scenes.reduce((a, s) => a + s.durationSec, 0)}s`);
    return;
  }

  if (cmd === 'plan') {
    const topic = getFlag(args, '--topic') ?? 'Untitled Documentary';
    const script = getFlag(args, '--script') ?? '';
    const outFile = path.resolve(getFlag(args, '--out') ?? 'examples/planned/project.json');
    if (!script.trim()) {
      throw new Error('Provide --script "<narration text>"');
    }
    const providerName = (getFlag(args, '--provider') ?? 'heuristic') as PlannerProviderName;
    const planner = createPlannerProvider(providerName);
    const storyboard = await planner.planStoryboard({ topic, script });
    const format = getFlag(args, '--format') as RenderFormatName | undefined;
    const preset = format ? RENDER_FORMATS[format] : undefined;
    if (format && !preset) throw new Error(`Unknown render format "${format}".`);
    const project = compileStoryboardToProject(storyboard, {
      width: preset?.width,
      height: preset?.height,
    });
    saveProject(outFile, project);
    console.log(`Planned ${project.scenes.length} scenes -> ${outFile}`);
    return;
  }

  if (cmd === 'plan-audio') {
    const audioPath = path.resolve(getFlag(args, '--audio') ?? '');
    if (!audioPath || !fs.existsSync(audioPath)) {
      throw new Error('Provide an existing narration file via --audio <path>');
    }
    const topic = getFlag(args, '--topic') ?? 'Untitled Documentary';
    const script = getFlag(args, '--script');
    const outFile = path.resolve(getFlag(args, '--out') ?? 'examples/planned/project.json');
    const project = await planProjectFromNarrationAudio({ audioPath, topic, script, title: topic });
    saveProject(outFile, project);
    console.log(
      `Planned ${project.scenes.length} speech-synchronized scenes from ${audioPath} -> ${outFile}`,
    );
    console.log(`Audio duration: ${project.scenes.reduce((a, s) => a + s.durationSec, 0).toFixed(2)}s`);
    return;
  }

  if (cmd === 'render') {
    const projectPath = path.resolve(args[0] ?? 'examples/telegraph-documentary/project.json');
    const forceAll = args.includes('--force');
    const browserExecutable = getFlag(args, '--browser') ?? findBrowserExecutable();
    const format = getFlag(args, '--format') as RenderFormatName | undefined;
    if (format) {
      const preset = applyRenderFormat(projectPath, format);
      console.log(`Applied "${format}" format: ${preset.renderSettings.width}x${preset.renderSettings.height}`);
    }
    const result = await renderFullProject({
      projectPath,
      forceAll,
      browserExecutable,
      onProgress: (m) => console.log(m),
    });
    console.log('\nRender complete & QC PASSED:');
    console.log(`  MP4: ${result.outputVideoPath}`);
    console.log(`  SRT: ${result.srtPath}`);
    console.log(`  ASS: ${result.assPath}`);
    console.log(`  Video: ${result.qc.videoSummary?.width}x${result.qc.videoSummary?.height} @ ${result.qc.videoSummary?.fps}fps (${result.qc.videoSummary?.durationSec.toFixed(2)}s)`);
    console.log(`  Inspection frames: ${result.qc.inspectedFrames.join(', ')}`);
    return;
  }

  if (cmd === 'render-scene') {
    const projectPath = path.resolve(args[0]);
    const sceneId = args[1];
    if (!sceneId) throw new Error('Usage: render-scene <project.json> <sceneId>');
    const force = args.includes('--force');
    const format = getFlag(args, '--format') as RenderFormatName | undefined;
    if (format) {
      const preset = applyRenderFormat(projectPath, format);
      console.log(`Applied "${format}" format: ${preset.renderSettings.width}x${preset.renderSettings.height}`);
    }
    const res = await renderSingleScene(projectPath, sceneId, {
      force,
      browserExecutable: findBrowserExecutable(),
      onProgress: (m) => console.log(m),
    });
    console.log(`Scene rendered (cacheHit=${res.cacheHit}): ${res.sceneMp4Path}`);
    return;
  }

  if (cmd === 'edit-scene') {
    const projectPath = path.resolve(args[0]);
    const sceneId = args[1];
    if (!sceneId) throw new Error('Usage: edit-scene <project.json> <sceneId> [--duration <sec>] [--headline <text>]');
    const durStr = getFlag(args, '--duration');
    const headline = getFlag(args, '--headline');
    const updated = updateSceneInProject(projectPath, sceneId, (scene) => ({
      ...scene,
      durationSec: durStr ? Number(durStr) : scene.durationSec,
      templateParams: headline
        ? { ...scene.templateParams, headline }
        : scene.templateParams,
    }));
    console.log(`Updated scene "${sceneId}" in ${projectPath}. Total scenes: ${updated.scenes.length}`);
    return;
  }

  if (cmd === 'duplicate') {
    const [src, targetDir, newId] = args;
    if (!src || !targetDir || !newId) {
      throw new Error('Usage: duplicate <src.json> <targetDir> <newId>');
    }
    const out = duplicateProject(path.resolve(src), path.resolve(targetDir), newId);
    console.log(`Duplicated project to ${out}`);
    return;
  }

  if (cmd === 'qc') {
    const projectPath = path.resolve(args[0] ?? 'examples/telegraph-documentary/project.json');
    const project = loadProject(projectPath);
    const { issues } = validateProjectIntegrity(project);
    const videoPath =
      project.renderState.finalOutputPath ??
      path.join(path.dirname(projectPath), 'output', `${project.id}.mp4`);
    const inspectionDir = path.join(path.dirname(projectPath), 'output', 'inspection');
    const writeBaseline = getFlag(args, '--write-baseline');
    if (writeBaseline) {
      fs.mkdirSync(path.resolve(writeBaseline), { recursive: true });
      for (const frame of fs.existsSync(inspectionDir) ? fs.readdirSync(inspectionDir) : []) {
        fs.copyFileSync(path.join(inspectionDir, frame), path.join(path.resolve(writeBaseline), frame));
      }
      console.log(`Wrote baseline frames to ${path.resolve(writeBaseline)}`);
    }
    const baselineDir = getFlag(args, '--baseline');
    const report = await runFullQualityControl(project, videoPath, inspectionDir, {
      baselineDir: baselineDir ? path.resolve(baselineDir) : writeBaseline ? path.resolve(writeBaseline) : undefined,
    });
    console.log(JSON.stringify({ structuralIssues: issues, report }, null, 2));
    if (!report.passed) process.exit(1);
    return;
  }

  if (cmd === 'objects') {
    const category = args[0];
    const objects = listPaperObjects(category as never);
    console.log(JSON.stringify({
      count: objects.length,
      categories: [...new Set(listPaperObjects().map((o) => o.category))],
      objects: objects.map(({ id, name, category: cat, shape, tags }) => ({ id, name, category: cat, shape, tags })),
    }, null, 2));
    return;
  }

  if (cmd === 'sfx') {
    const category = args[0];
    const fx = category ? SFX_CATALOG.filter((s) => s.category === category) : SFX_CATALOG;
    console.log(JSON.stringify({
      count: fx.length,
      categories: [...new Set(SFX_CATALOG.map((s) => s.category))],
      sfx: fx.map(({ id, name, category: cat, family, tags }) => ({ id, name, category: cat, family, tags })),
    }, null, 2));
    return;
  }

  if (cmd === 'assets') {
    const am = new AssetManager();
    const summary = am.list().reduce<Record<string, number>>((acc, a) => {
      acc[a.category] = (acc[a.category] ?? 0) + 1;
      return acc;
    }, {});
    if (args.includes('--summary')) {
      console.log(JSON.stringify({ total: am.list().length, byCategory: summary }, null, 2));
    } else {
      console.log(JSON.stringify(am.list(), null, 2));
    }
    return;
  }

  throw new Error(`Unknown command: ${cmd}`);
}

main().catch((err) => {
  console.error('Error:', err instanceof Error ? err.message : err);
  process.exit(1);
});
