import { z } from 'zod';

export const FpsSchema = z.union([z.literal(24), z.literal(25), z.literal(30), z.literal(60)]);
export type Fps = z.infer<typeof FpsSchema>;

export const EasingNameSchema = z.enum([
  'linear',
  'easeIn',
  'easeOut',
  'easeInOut',
  'cubicIn',
  'cubicOut',
  'cubicInOut',
  'quintIn',
  'quintOut',
  'quintInOut',
  'spring',
  'overshoot',
  'elastic',
]);
export type EasingName = z.infer<typeof EasingNameSchema>;

export const AnimationPrimitiveNameSchema = z.enum([
  'fadeIn',
  'fadeOut',
  'slideIn',
  'slideOut',
  'scaleIn',
  'scaleOut',
  'rotateIn',
  'float',
  'swing',
  'bounce',
  'walk',
  'reveal',
  'fold',
  'unfold',
  'tear',
  'assemble',
  'disassemble',
  'drawPath',
  'typewriter',
  'parallaxMove',
  'cameraPan',
  'cameraZoom',
  'cameraOrbit',
  'depthTransition',
]);
export type AnimationPrimitiveName = z.infer<typeof AnimationPrimitiveNameSchema>;

export const SceneTemplateTypeSchema = z.enum([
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
]);
export type SceneTemplateType = z.infer<typeof SceneTemplateTypeSchema>;

export const EmotionTypeSchema = z.enum([
  'mystery',
  'excitement',
  'wonder',
  'serious',
  'inspirational',
]);
export type EmotionType = z.infer<typeof EmotionTypeSchema>;

export const TransitionTypeSchema = z.enum([
  'none',
  'paper-fold',
  'paper-tear',
  'depth-push',
  'curtain-open',
  'pan-wipe',
  'cross-fade',
]);
export type TransitionType = z.infer<typeof TransitionTypeSchema>;

export const TransitionSpecSchema = z.object({
  type: TransitionTypeSchema.default('cross-fade'),
  durationSec: z.number().min(0).max(5).default(0.5),
  direction: z.enum(['left', 'right', 'up', 'down', 'in', 'out']).default('left'),
});
export type TransitionSpec = z.infer<typeof TransitionSpecSchema>;

export const ColorPaletteSchema = z.object({
  id: z.string(),
  name: z.string(),
  paperBase: z.string(),
  paperWarm: z.string(),
  paperDark: z.string(),
  inkPrimary: z.string(),
  inkSecondary: z.string(),
  accentPrimary: z.string(),
  accentSecondary: z.string(),
  skyTop: z.string(),
  skyBottom: z.string(),
  foliage: z.string(),
  water: z.string(),
  goldHighlight: z.string(),
  shadowColor: z.string(),
});
export type ColorPalette = z.infer<typeof ColorPaletteSchema>;

export const PaperMaterialSpecSchema = z.object({
  id: z.string(),
  name: z.string(),
  baseColor: z.string(),
  grainIntensity: z.number().min(0).max(1).default(0.35),
  fibreDensity: z.number().min(0).max(1).default(0.3),
  roughness: z.number().min(0).max(1).default(0.35),
  thicknessPx: z.number().min(0).max(20).default(4),
  shadowElevation: z.number().min(0).max(5).default(2),
  edgeHighlight: z.string().default('rgba(255,250,240,0.45)'),
  foldCreaseOpacity: z.number().min(0).max(1).default(0.25),
});
export type PaperMaterialSpec = z.infer<typeof PaperMaterialSpecSchema>;

export const LightingConfigSchema = z.object({
  mood: z.enum(['warm-invention', 'mysterious-past', 'expansive-dawn', 'dramatic-connection', 'neutral']).default('warm-invention'),
  lightAngleDeg: z.number().min(-180).max(180).default(-35),
  ambientIntensity: z.number().min(0).max(1.5).default(0.88),
  shadowStrength: z.number().min(0).max(1).default(0.38),
  vignette: z.number().min(0).max(1).default(0.35),
  warmth: z.number().min(-1).max(1).default(0.25),
});
export type LightingConfig = z.infer<typeof LightingConfigSchema>;

export const CameraKeyframeSchema = z.object({
  atProgress: z.number().min(0).max(1),
  x: z.number().default(0),
  y: z.number().default(0),
  zoom: z.number().min(0.2).max(5).default(1),
  tiltDeg: z.number().min(-45).max(45).default(0),
  rollDeg: z.number().min(-45).max(45).default(0),
  orbitDeg: z.number().min(-45).max(45).default(0),
  focusDepth: z.number().min(0).max(10).default(5),
  easing: EasingNameSchema.default('easeInOut'),
  trackTargetId: z.string().optional(),
});
export type CameraKeyframe = z.infer<typeof CameraKeyframeSchema>;

export const CameraConfigSchema = z.object({
  movementType: z
    .enum([
      'push-in',
      'pull-out',
      'pan-horizontal',
      'pan-vertical',
      'tilt',
      'orbit',
      'track',
      'static',
      'custom',
    ])
    .default('push-in'),
  parallaxStrength: z.number().min(0).max(3).default(1.0),
  depthOfField: z.boolean().default(false),
  keyframes: z.array(CameraKeyframeSchema).min(1),
});
export type CameraConfig = z.infer<typeof CameraConfigSchema>;

export const BackgroundLayerSpecSchema = z.object({
  id: z.string(),
  kind: z.enum(['sky', 'mountains', 'hills', 'river', 'clouds', 'forest', 'horizon-city', 'tabletop']),
  zDepth: z.number().min(0).max(10),
  color: z.string().optional(),
  materialId: z.string().optional(),
  parallaxFactor: z.number().optional(),
  seed: z.number().int().default(42),
  props: z.record(z.unknown()).default({}),
});
export type BackgroundLayerSpec = z.infer<typeof BackgroundLayerSpecSchema>;

export const SceneObjectSpecSchema = z.object({
  id: z.string(),
  kind: z.enum([
    'town',
    'house',
    'mountains',
    'river',
    'tree',
    'road',
    'letter',
    'envelope',
    'telegraph',
    'telegraph-pole',
    'wire-network',
    'signal-pulse',
    'map',
    'book',
    'document',
    'clock',
    'gear',
    'computer',
    'telephone',
    'door',
    'table',
    'portrait-frame',
    'custom-card',
    'catalog',
  ]),
  x: z.number(),
  y: z.number(),
  scale: z.number().default(1),
  rotation: z.number().default(0),
  zDepth: z.number().min(0).max(10).default(5),
  materialId: z.string().default('cream-cardstock'),
  castShadow: z.boolean().default(true),
  visible: z.boolean().default(true),
  seed: z.number().int().default(101),
  /** Optional id from the 166-entry reusable paper-object catalog. */
  catalogId: z.string().optional(),
  props: z.record(z.unknown()).default({}),
});
export type SceneObjectSpec = z.infer<typeof SceneObjectSpecSchema>;

export const CharacterActionSchema = z.enum([
  'idle',
  'walk',
  'point',
  'carry-letter',
  'operate-key',
  'sit',
  'turn',
  'wave',
]);
export type CharacterAction = z.infer<typeof CharacterActionSchema>;

export const CharacterExpressionSchema = z.enum([
  'neutral',
  'curious',
  'determined',
  'amazed',
  'thoughtful',
]);
export type CharacterExpression = z.infer<typeof CharacterExpressionSchema>;

export const CharacterDefinitionSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string().default('traveller'),
  coatColor: z.string().default('#4A6572'),
  trouserColor: z.string().default('#2F3640'),
  skinColor: z.string().default('#EFE2C8'),
  hairColor: z.string().default('#4A3728'),
  hatStyle: z.enum(['none', 'bowler', 'cap', 'top-hat']).default('bowler'),
  accessory: z.enum(['none', 'satchel', 'glasses', 'quill']).default('satchel'),
  heightPx: z.number().default(240),
});
export type CharacterDefinition = z.infer<typeof CharacterDefinitionSchema>;

export const SceneCharacterSpecSchema = z.object({
  characterId: z.string(),
  fromX: z.number(),
  toX: z.number().optional(),
  fromY: z.number(),
  toY: z.number().optional(),
  scale: z.number().default(1),
  zDepth: z.number().min(0).max(10).default(6),
  facing: z.enum(['left', 'right', 'front']).default('right'),
  action: CharacterActionSchema.default('idle'),
  expression: CharacterExpressionSchema.default('neutral'),
  lookAt: z.enum(['camera', 'left', 'right', 'up', 'down']).default('right'),
  startSec: z.number().min(0).default(0),
  durationSec: z.number().min(0.1).optional(),
});
export type SceneCharacterSpec = z.infer<typeof SceneCharacterSpecSchema>;

export const TimelineCueSchema = z.object({
  id: z.string(),
  targetId: z.string(),
  primitive: AnimationPrimitiveNameSchema,
  startSec: z.number().min(0),
  durationSec: z.number().min(0.05),
  easing: EasingNameSchema.default('easeInOut'),
  params: z.record(z.unknown()).default({}),
});
export type TimelineCue = z.infer<typeof TimelineCueSchema>;

export const SfxTypeSchema = z.enum([
  'paper-rustle',
  'paper-fold',
  'paper-tear',
  'object-place',
  'mechanical-click',
  'gear-turn',
  'footsteps',
  'door-open',
  'whoosh',
  'impact',
  'ambient-room',
  'telegraph-tick',
  'electric-spark',
  'quill-write',
]);
export type SfxType = z.infer<typeof SfxTypeSchema>;

export const SfxCueSchema = z.object({
  id: z.string(),
  sfxType: SfxTypeSchema.default('paper-rustle'),
  /** Optional id from the 157-entry SFX catalog; overrides sfxType when present. */
  sfxId: z.string().optional(),
  atSec: z.number().min(0),
  durationSec: z.number().min(0.05).default(0.8),
  volume: z.number().min(0).max(2).default(0.75),
  audioPath: z.string().optional(),
});
export type SfxCue = z.infer<typeof SfxCueSchema>;

export const NarrationSegmentSchema = z.object({
  id: z.string(),
  text: z.string(),
  startSec: z.number().min(0),
  endSec: z.number().min(0.1),
  emphasisWords: z.array(z.string()).default([]),
  wordTimings: z
    .array(
      z.object({
        word: z.string(),
        startSec: z.number().min(0),
        endSec: z.number().min(0),
      }),
    )
    .optional(),
});
export type NarrationSegment = z.infer<typeof NarrationSegmentSchema>;

export const SceneDefinitionSchema = z.object({
  id: z.string(),
  template: SceneTemplateTypeSchema,
  title: z.string(),
  durationSec: z.number().min(0.5).max(120),
  emotion: EmotionTypeSchema.default('wonder'),
  narrationSegment: NarrationSegmentSchema,
  visualDescription: z.string(),
  visualMetaphor: z.string(),
  lighting: LightingConfigSchema.default({}),
  background: z.object({
    skyGradient: z.tuple([z.string(), z.string()]).default(['#D9CFC1', '#F4ECD8']),
    paperMaterialId: z.string().default('warm-parchment'),
    layers: z.array(BackgroundLayerSpecSchema).default([]),
  }),
  camera: CameraConfigSchema,
  objects: z.array(SceneObjectSpecSchema).default([]),
  characters: z.array(SceneCharacterSpecSchema).default([]),
  timeline: z.array(TimelineCueSchema).default([]),
  sfx: z.array(SfxCueSchema).default([]),
  musicCue: z
    .object({
      intensity: z.number().min(0).max(1.5).default(0.6),
      mood: z.string().optional(),
    })
    .default({}),
  transitionIn: TransitionSpecSchema.default({}),
  transitionOut: TransitionSpecSchema.default({}),
  subtitle: z
    .object({
      enabled: z.boolean().default(true),
      overrideText: z.string().optional(),
    })
    .default({}),
  templateParams: z.record(z.unknown()).default({}),
});
export type SceneDefinition = z.infer<typeof SceneDefinitionSchema>;

export const RenderSettingsSchema = z.object({
  width: z.number().int().min(320).max(3840).default(1080),
  height: z.number().int().min(320).max(3840).default(1920),
  fps: FpsSchema.default(30),
  codec: z.literal('h264').default('h264'),
  format: z.literal('mp4').default('mp4'),
  crf: z.number().int().min(10).max(32).default(18),
  subtitleMode: z.enum(['overlay', 'burn-in', 'soft', 'none']).default('overlay'),
});
export type RenderSettings = z.infer<typeof RenderSettingsSchema>;

export const SubtitleStyleSchema = z.object({
  fontFamily: z.string().default('Georgia, "Noto Sans Kannada", "DejaVu Serif", serif'),
  fontSize: z.number().int().min(18).max(96).default(44),
  position: z.enum(['bottom', 'top']).default('bottom'),
  safeMarginBottom: z.number().int().min(40).max(400).default(160),
  textColor: z.string().default('#FAF5EA'),
  highlightColor: z.string().default('#F0C36D'),
  backgroundColor: z.string().default('rgba(24, 22, 20, 0.78)'),
  maxCharsPerLine: z.number().int().min(14).max(64).default(32),
});
export type SubtitleStyle = z.infer<typeof SubtitleStyleSchema>;

export const SceneCacheEntrySchema = z.object({
  hash: z.string(),
  renderedPath: z.string(),
  durationSec: z.number(),
  renderedAt: z.string(),
});
export type SceneCacheEntry = z.infer<typeof SceneCacheEntrySchema>;

export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  topic: z.string(),
  version: z.string().default('1.0.0'),
  theme: z.literal('paper-craft').default('paper-craft'),
  paletteId: z.string().default('historical-documentary'),
  script: z.string(),
  narration: z.object({
    audioPath: z.string().optional(),
    language: z.string().default('en'),
    wpm: z.number().min(80).max(220).default(135),
    segments: z.array(NarrationSegmentSchema).default([]),
  }),
  renderSettings: RenderSettingsSchema.default({}),
  music: z
    .object({
      trackId: z.string().default('documentary-warm-strings'),
      audioPath: z.string().optional(),
      volume: z.number().min(0).max(1).default(0.24),
      fadeInSec: z.number().min(0).max(10).default(1.2),
      fadeOutSec: z.number().min(0).max(10).default(2.0),
      duckDb: z.number().min(-30).max(0).default(-9),
    })
    .default({}),
  subtitleStyle: SubtitleStyleSchema.default({}),
  characters: z.array(CharacterDefinitionSchema).default([]),
  scenes: z.array(SceneDefinitionSchema).min(1),
  renderState: z
    .object({
      status: z.enum(['idle', 'rendering', 'completed', 'failed']).default('idle'),
      finalOutputPath: z.string().optional(),
      lastError: z.string().optional(),
      sceneCache: z.record(SceneCacheEntrySchema).default({}),
    })
    .default({}),
});
export type Project = z.infer<typeof ProjectSchema>;

export const StoryboardBeatSchema = z.object({
  sceneId: z.string(),
  narrationText: z.string(),
  keyIdea: z.string(),
  visualMetaphor: z.string(),
  template: SceneTemplateTypeSchema,
  focalPoint: z.string(),
  emotion: EmotionTypeSchema,
  cameraPlan: z.string(),
  objects: z.array(z.string()),
  sfxHints: z.array(SfxTypeSchema),
  transition: TransitionTypeSchema,
});
export type StoryboardBeat = z.infer<typeof StoryboardBeatSchema>;

export const StoryboardPlanSchema = z.object({
  topic: z.string(),
  paletteId: z.string(),
  beats: z.array(StoryboardBeatSchema).min(1),
});
export type StoryboardPlan = z.infer<typeof StoryboardPlanSchema>;

export function validateProject(input: unknown): Project {
  return ProjectSchema.parse(input);
}

export function validateScene(input: unknown): SceneDefinition {
  return SceneDefinitionSchema.parse(input);
}

export function validateStoryboardPlan(input: unknown): StoryboardPlan {
  return StoryboardPlanSchema.parse(input);
}
