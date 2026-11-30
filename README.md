# Paper-Craft Animation Video Engine

A modular, deterministic, code-generated **Paper-Craft Animation Video Engine** built with **TypeScript, React, Remotion, SVG 2.5D compositing, and FFmpeg**.

It transforms a topic, narration script, or recorded audio file into a handcrafted miniature paper-craft documentary video—with procedural paper textures, deckled cut edges, directional lighting, 2.5D camera motion, articulated paper-puppet characters, Foley SFX synthesis, ducked underscore music, Unicode subtitles (English, Kannada, and more), per-scene render caching, and automated quality control.

---

## Requirements

- **Node.js 22+** (verified on `v22.23.5`; Node 24 also works)
- **FFmpeg & FFprobe** (`ffmpeg 6.x+`)
- **A locally installed Chromium-based browser** — the engine auto-detects the built-in Brave browser (`/usr/bin/brave-browser-stable`). No separate Chrome download is required.

---

## Installation

```bash
nvm use 22          # this machine defaults to Node 18; the engine needs 22+
npm install
```

> **Note:** Rendering uses the browser already installed on the machine (detected in this order: `REMOTION_CHROME_EXECUTABLE` env var, Brave, Google Chrome, Chromium, Chromium-browser). You do **not** need to run `npx remotion browser ensure`. To force a specific browser, use the `--browser <path>` flag on the `render` command or set `REMOTION_CHROME_EXECUTABLE`.

Verify tests and TypeScript types:

```bash
npm run typecheck
npm test
```

---

## Quick Start: Render the Telegraph Documentary Demo

1. **Generate the 5-scene demonstration project** (`1080×1920`, `30 FPS`, `26s`):

```bash
npm run demo:plan
```

2. **Render the complete MP4** (synthesizes Foley SFX & music, renders per-scene cached MP4s via Remotion using the built-in browser, mixes audio via FFmpeg, exports `.srt`/`.ass` subtitles, and runs automated QC):

```bash
npm run demo:render
```

To explicitly select a browser binary:

```bash
npx tsx apps/studio/src/cli.ts render examples/telegraph-documentary/project.json --browser /usr/bin/brave-browser-stable
```

Outputs are written to `examples/telegraph-documentary/output/`:
- `telegraph-documentary.mp4` — H.264 MP4 (`1080×1920`, `30 FPS`, AAC stereo audio + soft/overlay subtitles)
- `telegraph-documentary.srt` & `telegraph-documentary.ass` — Unicode subtitles
- `inspection/*.png` — Extracted mid-scene keyframes for visual review

3. **Open interactive Remotion Studio Preview**:

```bash
npm run preview
```

---

## CLI Commands (`apps/studio`)

Run via `npx tsx apps/studio/src/cli.ts <command>`:

| Command | Description |
| :--- | :--- |
| `create-demo [dir]` | Creates the 5-scene Telegraph Documentary `project.json` and asset manifest |
| `plan --topic <t> --script <s> --out <file> [--provider heuristic\|llm]` | Plans a validated project from script (local heuristic or OpenAI-compatible LLM) |
| `plan-audio --audio <file> [--script <s>] --topic <t> --out <file>` | Detects speech pauses with FFmpeg and builds a narration-synchronized project |
| `render <project.json> [--force] [--browser <path>] [--format <name>]` | Runs the full cached render pipeline + audio mix + subtitles + QC |
| `render-scene <project.json> <sceneId> [--force] [--format <name>]` | Renders or regenerates a single scene independently |
| `edit-scene <project.json> <sceneId> [--duration <s>] [--headline <h>]` | Updates scene data and invalidates only that scene's cache |
| `duplicate <src.json> <targetDir> <newId>` | Duplicates a project cleanly |
| `qc <project.json> [--write-baseline <dir>] [--baseline <dir>]` | Runs structural/media checks and optional PSNR/SSIM visual regression |
| `objects [category]` | Lists the 166 reusable code-generated paper objects |
| `sfx [category]` | Lists the 157 deterministic procedural sound effects |
| `assets [--summary]` | Lists/counts every registered asset (materials, palettes, objects, SFX) |

### Asset catalogs (166 objects + 157 SFX)

Two large reusable libraries are built into the engine:

- **166 paper objects** (`packages/object-system/src/catalog.ts`) across architecture, nature, vehicles, machines, instruments, documents, household, signage, and abstract effects. Every entry has a distinct parameterized cut-paper silhouette rendered by `PaperCatalogObject`.
- **157 SFX** (`packages/audio-engine/src/sfxCatalog.ts`) across paper, mechanical, impact, movement, footsteps, historical machines, electric/signal, ambient/weather, bells, nature, and UI families. `synthesizeSfxById(id, path)` produces deterministic, license-clean mono WAVs.

Use them in any scene:

```json
{
  "id": "cat-lighthouse",
  "kind": "catalog",
  "catalogId": "lighthouse",
  "x": 300, "y": 1080, "scale": 1.3
}
```

```json
{ "id": "fx-page", "sfxId": "paper-page-turn", "atSec": 0.5, "durationSec": 1.2, "volume": 0.6 }
```

Catalog objects render in every diorama template; catalog SFX are synthesized and mixed by the audio engine.

Each catalog id resolves to bespoke, layered paper-craft artwork in `packages/object-system/src/detail/` (a 200×200 art box per object, palette-driven with light from the top-left), merged by `detail/index.ts`. The gallery below renders the real component output, so it doubles as the visual regression sheet for that art.

**See all objects visually:** labeled PNG contact sheets (7 grids, 24 objects each, name + id + category on every card) live in `assets/object-gallery/page-01.png` … `page-07.png`. Regenerate them with:

```bash
npm run gallery:html   # renders the real catalog components to HTML/SVG sheets
npm run gallery:png    # screenshots them to PNG with the built-in browser
```

To add real public-domain recordings with attribution:

```bash
node scripts/download-sfx.mjs 30
```

This searches Wikimedia Commons for CC0/public-domain audio, converts clips to 44.1 kHz mono WAV, and writes `assets/sfx/downloaded/manifest.json` with source URLs, authors, and licences. Downloaded assets are registered in the asset manager automatically. **Verify licence terms before commercial use.**

### Format presets

All templates are authored on a 1080×1920 portrait stage. Other aspect ratios use a uniform aspect-fit with a warm paper matte (no distortion):

```bash
npx tsx apps/studio/src/cli.ts render examples/telegraph-documentary/project.json --format landscape
# presets: vertical (1080x1920), landscape (1920x1080), square (1080x1080)
```

Applying a format updates `renderSettings` and clears the scene cache so frames are re-rendered.

### LLM storyboard provider

Set `PAPERCRAFT_LLM_API_KEY` (and optionally `PAPERCRAFT_LLM_BASE_URL`, `PAPERCRAFT_LLM_MODEL`) then:

```bash
npx tsx apps/studio/src/cli.ts plan --topic "..." --script "..." --out project.json --provider llm
```

Model output is accepted only if it validates against the `StoryboardPlan` Zod schema — no generated code is ever executed.

### Visual regression

Capture golden frames, then compare future renders against them:

```bash
npx tsx apps/studio/src/cli.ts qc <project.json> --write-baseline ./golden
npx tsx apps/studio/src/cli.ts qc <project.json> --baseline ./golden
```

### Narration-driven timing

```bash
npx tsx apps/studio/src/cli.ts plan-audio --audio narration.wav --script "..." --topic "..." --out project.json
```

Speech segments are detected with FFmpeg `silencedetect`; scene durations and subtitle timing follow the real audio.

---

## Architecture Overview

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/SCHEMAS_AND_INTERFACES.md](docs/SCHEMAS_AND_INTERFACES.md) for full details.

- `packages/project-schema` — Zod schemas & TypeScript contracts
- `packages/animation-core` — Seeded PRNG, easings, motion principles, 24+ animation primitives
- `packages/paper-materials` — Procedural SVG textures, deckled/torn edge generators, directional lighting
- `packages/camera-system` — 2.5D camera rig (`push-in`, `pull-out`, `pan`, `orbit`, `track`) & parallax `DepthLayer`
- `packages/object-system` — Cut-paper towns, mountains, river, trees, folding letter/envelope, assembling telegraph, catenary wires & signal pulse
- `packages/character-system` — Articulated paper puppets with brass-brad joints, walk/carry/operate cycles & blinking
- `packages/scene-templates` — Registry with 14 reusable documentary scene templates
- `packages/timeline` — Deterministic frame clock & narration timing synchronization
- `packages/audio-engine` — Procedural Foley SFX & underscore WAV synthesizer, narration analyzer, FFmpeg sidechain-ducking mixer
- `packages/subtitle-engine` — Unicode SRT/ASS exporter (English, Kannada, etc.) & mobile-safe overlay
- `packages/asset-manager` — Metadata-tagged reusable asset catalog
- `packages/ai-planner` — Provider-agnostic Storyboard & ScenePlan compiler
- `packages/render-engine` — Per-scene content-hash caching, resume support & FFmpeg final assembly
- `packages/qc-engine` — Integrity checks, `ffprobe` validation, `blackdetect`, `volumedetect`, and keyframe extraction
- `themes/paper-craft` — Historical palettes, cardstock materials, and lighting moods
