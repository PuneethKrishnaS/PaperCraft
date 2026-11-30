# Paper-Craft Animation Video Engine — Architecture

## 1. Vision & Design Philosophy

The **Paper-Craft Animation Video Engine** is a deterministic, code-first animation and video production system built on **TypeScript, React, SVG/CSS 2.5D compositing, Remotion, and FFmpeg**. Every visual frame is rendered procedurally from structured, Zod-validated project data—never from AI-generated video clips or static slideshows.

### Core Principles
1. **Deterministic Frame-Based Execution**: Given the same `Project` JSON and seeded RNG values, every frame `f ∈ [0, totalFrames)` evaluates identically.
2. **Tactile Paper-Craft Aesthetics**: Procedural paper grain (`feTurbulence` + `feDiffuseLighting`), seeded deckled/cut-paper silhouettes, multi-layer thickness bevels, fold creases, brass-brad articulation joints, and directional cast shadows.
3. **2.5D Depth & Meaningful Camera Work**: Scenes are composed in Z-depth planes (`far-sky`, `distant-horizon`, `mid-ground`, `focal-stage`, `foreground-frame`). A unified camera rig drives push-in, pull-out, pan, tilt, orbit, and target-tracking with depth-aware parallax.
4. **Separation of Concerns**:
   - **Theme (`themes/paper-craft`)** is separate from **Engine Core (`packages/*`)**.
   - **AI Planning (`packages/ai-planner`)** outputs validated JSON plans; it never executes arbitrary code.
   - **Subtitles (`packages/subtitle-engine`)** are decoupled from scene rendering and support mobile-safe Unicode rendering (English, Kannada, and other scripts).
   - **Audio (`packages/audio-engine`)** mixes narration, auto-ducked background music, and frame-synchronized procedural/sampled Foley SFX via FFmpeg.

---

## 2. Monorepo Structure

```text
PaperCraft/
├── apps/
│   ├── preview/              # Remotion Root, Master Composition, Scene Router, Studio UI preview
│   └── studio/               # CLI & Project Manager (plan, render, render-scene, qc, duplicate)
├── packages/
│   ├── project-schema/       # Zod schemas & TypeScript contracts for Projects, Scenes, Storyboards
│   ├── animation-core/       # Easings, motion principles, 24+ reusable frame-based primitives
│   ├── paper-materials/      # Procedural SVG paper textures, deckled edge generator, lighting & shadows
│   ├── camera-system/        # 2.5D camera rig, parallax depth projector, target tracking, focus blur
│   ├── object-system/        # Layered cut-paper props (towns, mountains, river, letter, telegraph, wires)
│   ├── character-system/     # Articulated paper puppets (walk, turn, point, carry, operate, blink)
│   ├── timeline/             # Frame clock, narration-to-scene timing, cue evaluation, overlap offsets
│   ├── scene-templates/      # Registry + 14 documentary scene templates + composable diorama renderer
│   ├── audio-engine/         # Narration analyzer, Foley/SFX & ambient music synthesizer, FFmpeg mixer
│   ├── subtitle-engine/      # SRT/ASS generator + mobile-safe Unicode subtitle overlay
│   ├── asset-manager/        # Reusable asset metadata catalog (materials, props, characters, audio, fonts)
│   ├── ai-planner/           # Provider-agnostic AI interface + deterministic Storyboard -> ScenePlan compiler
│   ├── render-engine/        # Per-scene cached Remotion renderer, resume manager, FFmpeg final assembler
│   └── qc-engine/            # Project integrity, ffprobe checks, blackdetect, volumedetect, frame sampling
├── themes/
│   └── paper-craft/          # Historical palettes, material presets, lighting moods, transition configs
├── examples/
│   └── telegraph-documentary/# 5-scene 26-second 1080x1920 demonstration project
└── tests/                    # Automated test suite
```

---

## 3. Rendering & Production Workflow

1. **Project Load & Validation (`project-schema`)**: Parse `project.json` through Zod; verify resolution (`1080x1920`, `1920x1080`, `1080x1080`, or custom), FPS (`24/25/30/60`), palette, and scene references.
2. **Audio Preparation & Analysis (`audio-engine`)**:
   - If narration audio (WAV/MP3/AAC) is provided, inspect duration, speech segments, and pauses via `ffprobe` and `ffmpeg silencedetect`.
   - If only a script is provided, calculate speaking cadence per segment (~140 WPM with pause weighting) and generate synchronized cue timing (plus optional synthetic placeholder guide track if requested).
   - Ensure required Foley SFX and background music WAV assets exist in the workspace asset cache (synthesizing clean procedural paper/mechanical Foley if no external recordings are supplied).
3. **Timeline & Subtitle Generation (`timeline`, `subtitle-engine`)**:
   - Compute deterministic `[startFrame, endFrame)` for each scene, transition overlap, animation cues, and SFX triggers.
   - Generate Unicode `.srt` / `.ass` subtitle files and structured word/phrase timings.
4. **Scene Rendering with Caching (`render-engine` + `apps/preview`)**:
   - Compute a content hash per scene (`sceneHash = sha256(sceneData + theme + resolution + fps)`).
   - If a cached scene MP4 exists and matches `sceneHash` (and isn't marked dirty), reuse it; otherwise render that scene independently via `@remotion/renderer` (`renderMedia`).
   - Supports rendering a single scene (`render-scene --scene <id>`) or resuming an interrupted batch render without re-rendering completed scenes.
5. **Scene Concatenation & Transition Assembly (`render-engine`)**:
   - Concatenate rendered scenes (or render the unified Remotion composition with paper transitions for seamless cross-scene camera/fold transitions) into a clean visual master track.
6. **Audio Mixing & Mastering (`audio-engine` + `ffmpeg`)**:
   - Place narration track, apply volume envelope / sidechain ducking to background music, place frame-accurate SFX cues via `adelay` + `amix`, and normalize loudness (`loudnorm`).
7. **Subtitle Integration & Final Encode**:
   - Burn mobile-safe subtitles (or embed soft `mov_text` + optional burn-in) and encode H.264 MP4 (`yuv420p`, `libx264`, `aac`).
8. **Quality Control & Verification (`qc-engine`)**:
   - Verify MP4 exists, is non-empty, opens cleanly in `ffprobe`, matches target dimensions/FPS/codecs, has zero unintended black frames (`blackdetect`), no audio clipping (`volumedetect`), and valid subtitle sync.
   - Extract representative keyframes across every scene for visual inspection.

---

## 4. Phased Milestones

- **Milestone 1 (Foundation + Telegraph Demo)**:
  Implement the full core package architecture (`project-schema`, `animation-core`, `paper-materials`, `camera-system`, `object-system`, `character-system`, `timeline`, `scene-templates`, `audio-engine`, `subtitle-engine`, `asset-manager`, `ai-planner`, `render-engine`, `qc-engine`), `themes/paper-craft`, `apps/preview`, and `apps/studio`, and produce the verified 5-scene **Invention of the Telegraph** demonstration MP4 (`1080x1920`, `30 FPS`, H.264) with procedural paper-craft textures, Foley SFX, music, subtitles, and passing QC checks.
- **Milestone 2 (Extended Studio & Multi-Format Expansion) — implemented**:
  - **Multi-format framing**: templates are authored on a 1080×1920 design stage; `computeAspectFit()` in `packages/scene-templates/src/aspect.ts` fits it uniformly into any frame with a warm paper matte. CLI `--format vertical|landscape|square` presets update `renderSettings` and invalidate scene caches.
  - **LLM provider adapter**: `OpenAICompatiblePlanner` in `ai-planner` talks to any OpenAI-compatible chat endpoint. All model output is validated with `StoryboardPlanSchema` before compiling — the model never emits executable code. `createPlannerProvider()` is the CLI factory.
  - **Narration-driven timing**: `plan-audio` uses `analyzeNarrationAudio()` (FFprobe + `silencedetect`) and `alignScriptToSpeech()` to derive real speech-synchronized scene durations. This lives in the CLI layer so Node built-ins never enter the Remotion browser bundle.
  - **Visual regression**: `compareFramesWithBaseline()` in `qc-engine` compares extracted keyframes to golden images with FFmpeg PSNR/SSIM. CLI flags `--write-baseline` and `--baseline` capture and verify.
  - **Unicode subtitle correctness**: grapheme-cluster-aware wrapping (`Intl.Segmenter`), long-word breaking, and ASS font derived from `subtitleStyle.fontFamily` (Kannada-safe).
  - **Expanded reusable asset libraries**: 166 code-generated paper objects (`packages/object-system/src/catalog.ts` + `CatalogObjects.tsx`) and 157 deterministic procedural SFX (`packages/audio-engine/src/sfxCatalog.ts`) are wired into scene rendering, audio mixing, the asset manager, and the CLI (`objects`, `sfx`). Every catalog id now resolves to bespoke, hand-composed artwork in `packages/object-system/src/detail/` (one module per category, merged by `detail/index.ts`); `PaperCatalogObject` falls back to the older parametric renderer only for ids without bespoke art. An optional Wikimedia Commons downloader (`scripts/download-sfx.mjs`) adds attributed public-domain/CC0 recordings.
  - 28 automated tests cover all of the above; `npm test` and `npm run typecheck` pass.
