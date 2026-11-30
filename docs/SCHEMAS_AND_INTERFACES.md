# Schemas & Component Interfaces

## 1. Project & Scene Schemas (`@papercraft/project-schema`)

All data structures are validated with **Zod** before entering the timeline or Remotion renderer.

### 1.1 `ProjectSchema`
- `id`: string
- `title`: string
- `topic`: string
- `version`: string
- `theme`: `'paper-craft'` (extensible)
- `paletteId`: string (e.g. `'historical-documentary'`, `'invention-blueprint'`, `'warm-archive'`)
- `script`: full narration text
- `narration`: `{ audioPath?: string; language: string; wpm?: number; segments: NarrationSegment[] }`
- `renderSettings`: `{ width: number; height: number; fps: 24 | 25 | 30 | 60; codec: 'h264'; format: 'mp4'; subtitleMode: 'overlay' | 'burn-in' | 'soft' | 'none' }`
- `music`: `{ trackId: string; audioPath?: string; volume: number; fadeInSec: number; fadeOutSec: number; duckDb: number }`
- `subtitleStyle`: `{ fontFamily: string; fontSize: number; position: 'bottom' | 'top'; safeMarginBottom: number; highlightColor: string; backgroundColor: string; textColor: string; maxCharsPerLine: number }`
- `characters`: `CharacterDefinition[]` (consistent character identity across scenes)
- `scenes`: `SceneDefinition[]`
- `renderState`: `{ status: 'idle' | 'rendering' | 'completed' | 'failed'; finalOutputPath?: string; sceneCache: Record<string, SceneCacheEntry> }`

### 1.2 `SceneDefinition`
- `id`: string
- `template`: one of the 14 registered template types (`HistoricalPortraitScene`, `MachineRevealScene`, `PaperMapScene`, `TimelineScene`, `DocumentScene`, `QuoteScene`, `DiagramScene`, `ComparisonScene`, `EnvironmentRevealScene`, `CharacterInteractionScene`, `ObjectAssemblyScene`, `PaperTransitionScene`, `QuestionScene`, `CinematicEndingScene`)
- `title`: string
- `durationSec`: number
- `emotion`: `'mystery' | 'excitement' | 'wonder' | 'serious' | 'inspirational'`
- `narrationSegment`: `{ text: string; startSec: number; endSec: number; emphasisWords?: string[] }`
- `visualDescription`: string
- `visualMetaphor`: string
- `lighting`: `{ mood: string; lightAngleDeg: number; ambientIntensity: number; shadowStrength: number; vignette: number }`
- `background`: `{ skyGradient: [string, string]; paperMaterialId: string; layers: BackgroundLayerSpec[] }`
- `camera`: `{ keyframes: CameraKeyframe[]; parallaxStrength: number; focusDepth?: number }`
- `objects`: `SceneObjectSpec[]`
- `characters`: `SceneCharacterSpec[]`
- `timeline`: `TimelineCue[]`
- `sfx`: `SfxCue[]`
- `musicCue`: `{ intensity: number; mood?: string }`
- `transitionIn`: `TransitionSpec`
- `transitionOut`: `TransitionSpec`
- `subtitle`: `{ enabled: boolean; overrideText?: string }`
- `templateParams`: `Record<string, unknown>` (typed per template)

### 1.3 `StoryboardPlan` (AI Planner Output Schema)
- `topic`: string
- `paletteId`: string
- `beats`: `{ sceneId: string; narrationText: string; keyIdea: string; visualMetaphor: string; template: SceneTemplateType; focalPoint: string; emotion: EmotionType; cameraPlan: string; objects: string[]; sfxHints: string[]; transition: TransitionType }[]`

---

## 2. Animation Component Interfaces

### 2.1 Frame Context (`FrameContext`)
```ts
export interface FrameContext {
  frame: number;
  fps: number;
  durationInFrames: number;
  progress: number; // clamped [0, 1]
  seed: number;
}
```

### 2.2 Animation Primitives (`@papercraft/animation-core`)
Every primitive is a pure deterministic function taking `(ctx: FrameContext, config?: PrimitiveConfig)`:
- Transform primitives: `fadeIn`, `fadeOut`, `slideIn`, `slideOut`, `scaleIn`, `scaleOut`, `rotateIn`, `float`, `swing`, `bounce`
- Paper-specific primitives: `fold`, `unfold`, `tear`, `assemble`, `disassemble`, `reveal`, `drawPath`, `typewriter`
- Character & Depth primitives: `walk`, `parallaxMove`, `cameraPan`, `cameraZoom`, `cameraOrbit`, `depthTransition`

### 2.3 Paper Material & Surface (`@papercraft/paper-materials`)
```ts
export interface PaperMaterialSpec {
  id: string;
  name: string;
  baseColor: string;
  grainIntensity: number;   // 0..1
  fibreDensity: number;     // 0..1
  roughness: number;        // 0..1 (deckled edge jitter)
  thicknessPx: number;      // layered bevel offset
  shadowElevation: number;  // 0..5
  foldLines?: FoldLineSpec[];
  edgeHighlight?: string;
}
```

### 2.4 Camera System (`@papercraft/camera-system`)
```ts
export interface CameraState {
  x: number;           // pan offset in stage units
  y: number;
  zoom: number;        // 1.0 = neutral
  tiltDeg: number;     // 2.5D X-rotation
  rollDeg: number;     // Z-rotation
  orbitDeg: number;    // Y-rotation / lateral perspective shift
  focusDepth: number;  // focal plane Z (0..10)
}
```
Layers wrapped in `<DepthLayer zDepth={z} parallaxStrength={p}>` automatically compute screen-space offset, atmospheric haze, and depth scale relative to the active `CameraState`.

### 2.5 Paper Objects & Articulated Characters (`@papercraft/object-system`, `@papercraft/character-system`)
```ts
export interface PaperObjectProps {
  id: string;
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  zDepth: number;
  material: PaperMaterialSpec;
  opacity?: number;
  castShadow?: boolean;
  seed?: number;
}
```
Characters use an articulated rig (`Head`, `Torso`, `LeftArm`, `RightArm`, `LeftLeg`, `RightLeg`, `Accessory`) driven by `CharacterPoseState` (`action: 'idle' | 'walk' | 'point' | 'carry' | 'operate' | 'turn'`, `lookAt`, `blink`, `expression`, `walkPhase`).

### 2.6 Scene Template Registry (`@papercraft/scene-templates`)
```ts
export type SceneTemplateComponent = React.FC<{
  scene: SceneDefinition;
  palette: ColorPalette;
  width: number;
  height: number;
}>;

export interface SceneTemplateRegistry {
  register(type: SceneTemplateType, component: SceneTemplateComponent): void;
  get(type: SceneTemplateType): SceneTemplateComponent;
  list(): SceneTemplateType[];
}
```
