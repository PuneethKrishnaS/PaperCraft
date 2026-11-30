import {
  EmotionTypeSchema,
  ProjectSchema,
  SceneTemplateTypeSchema,
  StoryboardPlanSchema,
  TransitionTypeSchema,
  type CharacterDefinition,
  type EmotionType,
  type Project,
  type SceneDefinition,
  type SceneTemplateType,
  type SfxType,
  type StoryboardBeat,
  type StoryboardPlan,
} from '@papercraft/project-schema';
import { synchronizeProjectNarrationTimings } from '@papercraft/timeline';
import { LIGHTING_MOODS, resolvePalette } from '@papercraft/theme-paper-craft';

export interface AIPlannerProvider {
  name: string;
  planStoryboard(input: {
    topic: string;
    script: string;
    paletteId?: string;
  }): Promise<StoryboardPlan>;
}

export function classifySentenceBeat(
  sentence: string,
  index: number,
  total: number,
): Omit<StoryboardBeat, 'sceneId' | 'narrationText'> {
  const lower = sentence.toLowerCase();

  if (index === total - 1 || /forever|changed|connected world|ending|new era/.test(lower)) {
    return {
      keyIdea: 'Global transformation and unity',
      visualMetaphor: 'Camera pulls back to reveal the entire connected miniature paper world.',
      template: 'CinematicEndingScene',
      focalPoint: 'Full connected paper diorama',
      emotion: 'inspirational',
      cameraPlan: 'Slow dramatic pull-out revealing both towns and glowing wires',
      objects: ['town', 'mountains', 'river', 'wire-network'],
      sfxHints: ['electric-spark', 'whoosh'],
      transition: 'cross-fade',
    };
  }

  if (/connect|wire|signal|pulse|instant|spark|across/.test(lower)) {
    return {
      keyIdea: 'Instant transmission across physical barriers',
      visualMetaphor: 'A golden spark travels along a sagging paper wire while the camera follows it.',
      template: 'DiagramScene',
      focalPoint: 'Traveling electric signal pulse',
      emotion: 'excitement',
      cameraPlan: 'Track the signal pulse across mountains and river',
      objects: ['town', 'wire-network', 'signal-pulse'],
      sfxHints: ['telegraph-tick', 'electric-spark'],
      transition: 'pan-wipe',
    };
  }

  if (/telegraph|machine|invent|gear|engine|assemble|device|morse/.test(lower)) {
    return {
      keyIdea: 'Mechanical ingenuity replacing slow physical travel',
      visualMetaphor: 'A layered cut-paper telegraph assembles piece by piece as poles rise behind it.',
      template: 'ObjectAssemblyScene',
      focalPoint: 'Assembling paper telegraph machine',
      emotion: 'wonder',
      cameraPlan: 'Controlled push-in on workbench assembly',
      objects: ['telegraph', 'wire-network'],
      sfxHints: ['mechanical-click', 'telegraph-tick', 'paper-fold'],
      transition: 'paper-fold',
    };
  }

  if (/letter|message|write|envelope|courier|travel|carry/.test(lower)) {
    return {
      keyIdea: 'Slow manual message transport',
      visualMetaphor: 'A handwritten paper letter folds into an envelope carried by a walking courier.',
      template: 'DocumentScene',
      focalPoint: 'Folding parchment letter and walking courier',
      emotion: 'serious',
      cameraPlan: 'Gentle push-in on desk letter, panning slightly with courier',
      objects: ['letter', 'envelope'],
      sfxHints: ['quill-write', 'paper-fold', 'footsteps'],
      transition: 'paper-fold',
    };
  }

  if (/map|route|journey|continent/.test(lower)) {
    return {
      keyIdea: 'Geographic scale',
      visualMetaphor: 'A creased paper map unfolds across a wooden studio table.',
      template: 'PaperMapScene',
      focalPoint: 'Unfolding paper map',
      emotion: 'wonder',
      cameraPlan: 'Slow push-in over map routes',
      objects: ['map'],
      sfxHints: ['paper-rustle', 'paper-fold'],
      transition: 'cross-fade',
    };
  }

  return {
    keyIdea: 'Setting the historical world',
    visualMetaphor: 'Distant paper towns separated by cut-paper mountains and a winding river.',
    template: 'EnvironmentRevealScene',
    focalPoint: 'Two isolated towns across valley',
    emotion: 'mystery',
    cameraPlan: 'Slow lateral pan across the miniature landscape',
    objects: ['town', 'mountains', 'river'],
    sfxHints: ['paper-rustle', 'ambient-room'],
    transition: 'cross-fade',
  };
}

export class HeuristicDocumentaryPlanner implements AIPlannerProvider {
  public readonly name = 'heuristic-documentary-planner';

  async planStoryboard(input: {
    topic: string;
    script: string;
    paletteId?: string;
  }): Promise<StoryboardPlan> {
    const sentences = input.script
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const beats: StoryboardBeat[] = sentences.map((sentence, idx) => {
      const meta = classifySentenceBeat(sentence, idx, sentences.length);
      return {
        sceneId: `scene-${idx + 1}`,
        narrationText: sentence,
        ...meta,
      };
    });

    return StoryboardPlanSchema.parse({
      topic: input.topic,
      paletteId: input.paletteId ?? 'historical-documentary',
      beats,
    });
  }
}

export interface LlmPlannerOptions {
  baseUrl?: string;
  apiKey?: string;
  model?: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

/**
 * Provider-agnostic adapter for any OpenAI-compatible chat-completions endpoint.
 * The model may only return structured StoryboardPlan JSON, validated with Zod
 * before it can reach the renderer — no model output is ever executed.
 */
export class OpenAICompatiblePlanner implements AIPlannerProvider {
  public readonly name = 'llm-openai-compatible';
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly model: string;
  private readonly fetchImpl: typeof fetch;
  private readonly timeoutMs: number;

  constructor(options: LlmPlannerOptions = {}) {
    this.baseUrl = (options.baseUrl ?? process.env.PAPERCRAFT_LLM_BASE_URL ?? 'https://api.openai.com/v1').replace(/\/+$/, '');
    this.apiKey = options.apiKey ?? process.env.PAPERCRAFT_LLM_API_KEY ?? '';
    this.model = options.model ?? process.env.PAPERCRAFT_LLM_MODEL ?? 'gpt-4o-mini';
    this.fetchImpl = options.fetchImpl ?? fetch;
    this.timeoutMs = options.timeoutMs ?? 60_000;
  }

  async planStoryboard(input: {
    topic: string;
    script: string;
    paletteId?: string;
  }): Promise<StoryboardPlan> {
    if (!this.apiKey) {
      throw new Error('LLM planner requires PAPERCRAFT_LLM_API_KEY (or options.apiKey).');
    }

    const system = [
      'You are a documentary storyboard planner for a code-generated paper-craft animation engine.',
      'Return ONLY a JSON object matching this schema, no markdown fences or commentary:',
      '{ "topic": string, "paletteId": string, "beats": [{',
      '  "sceneId": string, "narrationText": string, "keyIdea": string, "visualMetaphor": string,',
      `  "template": one of [${SceneTemplateTypeSchema.options.join(', ')}],`,
      '  "focalPoint": string,',
      `  "emotion": one of [${EmotionTypeSchema.options.join(', ')}],`,
      '  "cameraPlan": string, "objects": string[], "sfxHints": string[],',
      `  "transition": one of [${TransitionTypeSchema.options.join(', ')}]`,
      '}] }',
      'One beat per narration sentence. Prefer visual metaphors over literal illustration.',
    ].join(' ');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const response = await this.fetchImpl(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          temperature: 0.4,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: `Topic: ${input.topic}\nPalette: ${input.paletteId ?? 'historical-documentary'}\nNarration:\n${input.script}` },
          ],
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`LLM planning request failed (${response.status} ${response.statusText}).`);
      }

      const payload = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const content = payload.choices?.[0]?.message?.content;
      if (!content) throw new Error('LLM planner returned no message content.');

      const stripped = content.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
      return StoryboardPlanSchema.parse(JSON.parse(stripped));
    } finally {
      clearTimeout(timer);
    }
  }
}

export type PlannerProviderName = 'heuristic' | 'llm';

/** Factory used by the CLI so AI providers stay decoupled from the rendering engine. */
export function createPlannerProvider(
  name: PlannerProviderName = 'heuristic',
  options: LlmPlannerOptions = {},
): AIPlannerProvider {
  if (name === 'llm') return new OpenAICompatiblePlanner(options);
  return new HeuristicDocumentaryPlanner();
}

function estimateSpeechDurationSec(text: string, wpm = 135): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3.6, Number(((words / wpm) * 60 + 1.2).toFixed(2)));
}

function defaultCameraForTemplate(template: SceneTemplateType): SceneDefinition['camera'] {
  switch (template) {
    case 'EnvironmentRevealScene':
      return {
        movementType: 'pan-horizontal',
        parallaxStrength: 1.25,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: -70, y: 0, zoom: 1.04, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'easeInOut' },
          { atProgress: 1, x: 240, y: -15, zoom: 1.12, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'easeInOut' },
        ],
      };
    case 'DiagramScene':
      return {
        movementType: 'track',
        parallaxStrength: 1.15,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: 0, y: 0, zoom: 1.22, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut', trackTargetId: 'signal-pulse' },
          { atProgress: 1, x: 0, y: 0, zoom: 1.26, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut', trackTargetId: 'signal-pulse' },
        ],
      };
    case 'CinematicEndingScene':
      return {
        movementType: 'pull-out',
        parallaxStrength: 1.2,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: 160, y: -10, zoom: 1.32, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'cubicOut' },
          { atProgress: 1, x: 110, y: 0, zoom: 0.86, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'cubicOut' },
        ],
      };
    default:
      return {
        movementType: 'push-in',
        parallaxStrength: 1.0,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: 0, y: 12, zoom: 1.0, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut' },
          { atProgress: 1, x: 0, y: 0, zoom: 1.08, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut' },
        ],
      };
  }
}

export function compileStoryboardToProject(
  plan: StoryboardPlan,
  options?: {
    title?: string;
    width?: number;
    height?: number;
    fps?: 24 | 25 | 30 | 60;
    characters?: CharacterDefinition[];
  },
): Project {
  const palette = resolvePalette(plan.paletteId);
  const scenes: SceneDefinition[] = plan.beats.map((beat, idx) => {
    const dur = estimateSpeechDurationSec(beat.narrationText);
    const moodKey =
      beat.emotion === 'mystery'
        ? 'mysterious-past'
        : beat.emotion === 'excitement'
          ? 'dramatic-connection'
          : beat.emotion === 'inspirational'
            ? 'expansive-dawn'
            : 'warm-invention';

    const sfx = beat.sfxHints.map((s: SfxType, sIdx) => ({
      id: `sfx-${idx + 1}-${sIdx + 1}`,
      sfxType: s,
      atSec: Number((sIdx * 1.1 + 0.25).toFixed(2)),
      durationSec: 1.1,
      volume: 0.72,
    }));

    return {
      id: beat.sceneId,
      template: beat.template,
      title: beat.keyIdea,
      durationSec: dur,
      emotion: beat.emotion as EmotionType,
      narrationSegment: {
        id: `seg-${idx + 1}`,
        text: beat.narrationText,
        startSec: 0,
        endSec: dur,
        emphasisWords: [],
      },
      visualDescription: beat.focalPoint,
      visualMetaphor: beat.visualMetaphor,
      lighting: LIGHTING_MOODS[moodKey],
      background: {
        skyGradient: [palette.skyTop, palette.skyBottom],
        paperMaterialId: 'warm-parchment',
        layers: [],
      },
      camera: defaultCameraForTemplate(beat.template),
      objects: [],
      characters: [],
      timeline: [],
      sfx,
      musicCue: { intensity: beat.emotion === 'excitement' ? 0.85 : 0.6 },
      transitionIn: { type: beat.transition, durationSec: 0.45, direction: 'left' },
      transitionOut: { type: beat.transition, durationSec: 0.45, direction: 'left' },
      subtitle: { enabled: true },
      templateParams: {},
    };
  });

  const raw: Project = ProjectSchema.parse({
    id: `proj-${plan.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32)}`,
    title: options?.title ?? plan.topic,
    topic: plan.topic,
    paletteId: plan.paletteId,
    script: plan.beats.map((b) => b.narrationText).join(' '),
    narration: { language: 'en', wpm: 135, segments: [] },
    renderSettings: {
      width: options?.width ?? 1080,
      height: options?.height ?? 1920,
      fps: options?.fps ?? 30,
      codec: 'h264',
      format: 'mp4',
      crf: 18,
      subtitleMode: 'overlay',
    },
    characters: options?.characters ?? [],
    scenes,
  });

  return synchronizeProjectNarrationTimings(raw);
}

export interface SpeechAlignedSegment {
  text: string;
  startSec: number;
  endSec: number;
  durationSec: number;
}

/**
 * Aligns narration sentences to measured speech intervals. Silence gaps are
 * absorbed into the preceding scene so cumulative scene time matches audio time.
 */
export function alignScriptToSpeech(
  sentences: string[],
  speech: { startSec: number; endSec: number }[],
  totalSec: number,
): SpeechAlignedSegment[] {
  const safeSpeech = speech.length ? speech : [{ startSec: 0, endSec: totalSec }];
  const count = Math.min(sentences.length || safeSpeech.length, safeSpeech.length) || 1;

  const groups: { texts: string[]; startSec: number; endSec: number }[] = [];
  for (let i = 0; i < count; i++) {
    const speechFrom = Math.round((i * safeSpeech.length) / count);
    const speechTo = Math.max(speechFrom + 1, Math.round(((i + 1) * safeSpeech.length) / count));
    const textFrom = Math.round((i * sentences.length) / count);
    const textTo = Math.max(textFrom + 1, Math.round(((i + 1) * sentences.length) / count));
    const slice = safeSpeech.slice(speechFrom, speechTo);
    groups.push({
      texts: sentences.length ? sentences.slice(textFrom, textTo) : [],
      startSec: slice[0].startSec,
      endSec: slice[slice.length - 1].endSec,
    });
  }

  let previousEnd = 0;
  return groups.map((g, i) => {
    const endSec = i === groups.length - 1 ? Math.max(g.endSec, totalSec) : g.endSec;
    const segment: SpeechAlignedSegment = {
      text: g.texts.join(' ').trim() || `Narration part ${i + 1}.`,
      startSec: g.startSec,
      endSec,
      durationSec: Math.max(0.6, Number((endSec - previousEnd).toFixed(3))),
    };
    previousEnd = endSec;
    return segment;
  });
}

/**
 * Builds the flagship 5-scene (~26s, 1080x1920 @ 30fps) demonstration project:
 * "The Invention of the Telegraph"
 */
export function buildTelegraphDemoProject(): Project {
  const palette = resolvePalette('historical-documentary');

  const courier: CharacterDefinition = {
    id: 'arthur-courier',
    name: 'Arthur the Courier',
    role: 'courier',
    coatColor: palette.accentSecondary,
    trouserColor: palette.inkPrimary,
    skinColor: palette.paperBase,
    hairColor: palette.paperDark,
    hatStyle: 'bowler',
    accessory: 'satchel',
    heightPx: 215,
  };

  const operator: CharacterDefinition = {
    id: 'samuel-operator',
    name: 'Telegraph Operator',
    role: 'operator',
    coatColor: palette.paperDark,
    trouserColor: palette.inkPrimary,
    skinColor: palette.paperBase,
    hairColor: '#3A2E25',
    hatStyle: 'cap',
    accessory: 'none',
    heightPx: 205,
  };

  const scenes: SceneDefinition[] = [
    {
      id: 'scene-1-world-before',
      template: 'EnvironmentRevealScene',
      title: 'The World Before Instant Communication',
      durationSec: 5.5,
      emotion: 'mystery',
      narrationSegment: {
        id: 'seg-1',
        text: 'For centuries, great mountains and winding rivers kept distant towns worlds apart.',
        startSec: 0,
        endSec: 5.5,
        emphasisWords: ['centuries', 'mountains', 'worlds'],
      },
      visualDescription: 'Miniature paper landscape with two distant towns separated by mountains and river.',
      visualMetaphor: 'Wide paper diorama showing physical barriers between isolated settlements.',
      lighting: LIGHTING_MOODS['mysterious-past'],
      background: {
        skyGradient: ['#B8C6CE', '#EFE3CA'],
        paperMaterialId: 'warm-parchment',
        layers: [],
      },
      camera: {
        movementType: 'pan-horizontal',
        parallaxStrength: 1.35,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: -60, y: 10, zoom: 1.05, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'easeInOut' },
          { atProgress: 1, x: 260, y: -12, zoom: 1.12, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'easeInOut' },
        ],
      },
      objects: [],
      characters: [],
      timeline: [],
      sfx: [
        { id: 'sfx-1a', sfxType: 'paper-rustle', atSec: 0.15, durationSec: 1.2, volume: 0.65 },
        { id: 'sfx-1b', sfxType: 'whoosh', atSec: 4.8, durationSec: 0.7, volume: 0.45 },
      ],
      musicCue: { intensity: 0.55 },
      transitionIn: { type: 'cross-fade', durationSec: 0.4, direction: 'left' },
      transitionOut: { type: 'paper-fold', durationSec: 0.5, direction: 'left' },
      subtitle: { enabled: true },
      templateParams: {
        kicker: 'Chapter I • Distance',
        headline: 'A Divided World',
        leftTown: 'Portvale',
        rightTown: 'Oakridge',
        showWire: false,
      },
    },
    {
      id: 'scene-2-the-message',
      template: 'DocumentScene',
      title: 'The Message',
      durationSec: 5.5,
      emotion: 'serious',
      narrationSegment: {
        id: 'seg-2',
        text: 'A single letter was written by hand, sealed in paper, and carried mile by slow mile.',
        startSec: 5.5,
        endSec: 11.0,
        emphasisWords: ['letter', 'sealed', 'slow'],
      },
      visualDescription: 'Paper letter written with quill, folded into a wax-sealed envelope, carried by courier.',
      visualMetaphor: 'Upper tabletop writing & folding juxtaposed with a tiny traveller crossing the valley.',
      lighting: LIGHTING_MOODS['warm-invention'],
      background: {
        skyGradient: ['#C9D3D8', '#F2E7D0'],
        paperMaterialId: 'cream-cardstock',
        layers: [],
      },
      camera: {
        movementType: 'push-in',
        parallaxStrength: 1.1,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: -20, y: 0, zoom: 1.0, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut' },
          { atProgress: 1, x: 60, y: 18, zoom: 1.08, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut' },
        ],
      },
      objects: [],
      characters: [
        {
          characterId: 'arthur-courier',
          fromX: 250,
          toX: 540,
          fromY: 1320,
          toY: 1305,
          scale: 0.85,
          zDepth: 6,
          facing: 'right',
          action: 'carry-letter',
          expression: 'determined',
          lookAt: 'right',
          startSec: 0.2,
          durationSec: 5.1,
        },
      ],
      timeline: [],
      sfx: [
        { id: 'sfx-2a', sfxType: 'quill-write', atSec: 0.3, durationSec: 1.8, volume: 0.72 },
        { id: 'sfx-2b', sfxType: 'paper-fold', atSec: 2.5, durationSec: 0.9, volume: 0.82 },
        { id: 'sfx-2c', sfxType: 'footsteps', atSec: 3.1, durationSec: 2.1, volume: 0.6 },
      ],
      musicCue: { intensity: 0.6 },
      transitionIn: { type: 'paper-fold', durationSec: 0.5, direction: 'left' },
      transitionOut: { type: 'paper-fold', durationSec: 0.5, direction: 'left' },
      subtitle: { enabled: true },
      templateParams: {
        leftTown: 'Portvale',
        rightTown: 'Oakridge',
      },
    },
    {
      id: 'scene-3-telegraph-reveal',
      template: 'ObjectAssemblyScene',
      title: 'The Telegraph Reveal',
      durationSec: 5.5,
      emotion: 'wonder',
      narrationSegment: {
        id: 'seg-3',
        text: 'Then came the telegraph—a copper voice forged from coils, keys, and slender wire.',
        startSec: 11.0,
        endSec: 16.5,
        emphasisWords: ['telegraph', 'coils', 'wire'],
      },
      visualDescription: 'Paper telegraph assembles piece by piece as poles and wires unfold behind it.',
      visualMetaphor: 'Precision layered mechanism assembling mid-air onto its wooden base.',
      lighting: LIGHTING_MOODS['warm-invention'],
      background: {
        skyGradient: ['#D7C7B2', '#F5EAD5'],
        paperMaterialId: 'cream-cardstock',
        layers: [],
      },
      camera: {
        movementType: 'push-in',
        parallaxStrength: 1.15,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: 40, y: 20, zoom: 0.96, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'cubicOut' },
          { atProgress: 1, x: 40, y: 0, zoom: 1.07, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'cubicOut' },
        ],
      },
      objects: [],
      characters: [],
      timeline: [],
      sfx: [
        { id: 'sfx-3a', sfxType: 'object-place', atSec: 0.4, durationSec: 0.6, volume: 0.78 },
        { id: 'sfx-3b', sfxType: 'mechanical-click', atSec: 1.4, durationSec: 0.9, volume: 0.78 },
        { id: 'sfx-3c', sfxType: 'paper-fold', atSec: 2.6, durationSec: 1.0, volume: 0.7 },
        { id: 'sfx-3d', sfxType: 'telegraph-tick', atSec: 3.7, durationSec: 1.4, volume: 0.85 },
      ],
      musicCue: { intensity: 0.78 },
      transitionIn: { type: 'paper-fold', durationSec: 0.5, direction: 'left' },
      transitionOut: { type: 'pan-wipe', durationSec: 0.45, direction: 'left' },
      subtitle: { enabled: true },
      templateParams: {
        kicker: 'Chapter II • The Invention',
        headline: 'The Electric Telegraph',
        leftTown: 'Portvale',
        rightTown: 'Oakridge',
      },
    },
    {
      id: 'scene-4-the-connection',
      template: 'DiagramScene',
      title: 'The Connection',
      durationSec: 5.0,
      emotion: 'excitement',
      narrationSegment: {
        id: 'seg-4',
        text: 'With a single tap, an electric spark raced across the horizon in the blink of an eye.',
        startSec: 16.5,
        endSec: 21.5,
        emphasisWords: ['tap', 'spark', 'blink'],
      },
      visualDescription: 'Signal travels along the paper wire between towns while camera tracks the glowing pulse.',
      visualMetaphor: 'A radiant golden impulse leaping across mountains and river to light the distant town.',
      lighting: LIGHTING_MOODS['dramatic-connection'],
      background: {
        skyGradient: ['#233447', '#6E8899'],
        paperMaterialId: 'slate-blue-paper',
        layers: [],
      },
      camera: {
        movementType: 'track',
        parallaxStrength: 1.3,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: 0, y: 0, zoom: 1.24, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut', trackTargetId: 'signal-pulse' },
          { atProgress: 1, x: 0, y: 0, zoom: 1.28, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 6, easing: 'easeInOut', trackTargetId: 'signal-pulse' },
        ],
      },
      objects: [],
      characters: [
        {
          characterId: 'samuel-operator',
          fromX: 165,
          fromY: 1290,
          scale: 0.78,
          zDepth: 6,
          facing: 'right',
          action: 'operate-key',
          expression: 'amazed',
          lookAt: 'right',
          startSec: 0,
          durationSec: 5.0,
        },
      ],
      timeline: [],
      sfx: [
        { id: 'sfx-4a', sfxType: 'telegraph-tick', atSec: 0.2, durationSec: 0.9, volume: 0.88 },
        { id: 'sfx-4b', sfxType: 'electric-spark', atSec: 0.9, durationSec: 2.8, volume: 0.85 },
        { id: 'sfx-4c', sfxType: 'whoosh', atSec: 2.2, durationSec: 1.2, volume: 0.55 },
      ],
      musicCue: { intensity: 0.95 },
      transitionIn: { type: 'pan-wipe', durationSec: 0.45, direction: 'left' },
      transitionOut: { type: 'cross-fade', durationSec: 0.5, direction: 'out' },
      subtitle: { enabled: true },
      templateParams: {
        kicker: 'Chapter III • Connection',
        headline: 'Linked in an Instant',
        leftTown: 'Portvale',
        rightTown: 'Oakridge',
      },
    },
    {
      id: 'scene-5-cinematic-ending',
      template: 'CinematicEndingScene',
      title: 'Cinematic Ending',
      durationSec: 4.5,
      emotion: 'inspirational',
      narrationSegment: {
        id: 'seg-5',
        text: 'And for the first time in history, human thought outran distance itself.',
        startSec: 21.5,
        endSec: 26.0,
        emphasisWords: ['history', 'thought', 'distance'],
      },
      visualDescription: 'Slow camera pull-out revealing the entire connected miniature paper world.',
      visualMetaphor: 'Expansive aerial diorama of two glowing towns united by telegraph lines.',
      lighting: LIGHTING_MOODS['expansive-dawn'],
      background: {
        skyGradient: ['#9FB4C2', '#F7E7C8'],
        paperMaterialId: 'cream-cardstock',
        layers: [],
      },
      camera: {
        movementType: 'pull-out',
        parallaxStrength: 1.25,
        depthOfField: false,
        keyframes: [
          { atProgress: 0, x: 240, y: -15, zoom: 1.28, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'cubicOut' },
          { atProgress: 1, x: 150, y: 10, zoom: 0.88, tiltDeg: 0, rollDeg: 0, orbitDeg: 0, focusDepth: 5, easing: 'cubicOut' },
        ],
      },
      objects: [],
      characters: [
        {
          characterId: 'arthur-courier',
          fromX: 350,
          fromY: 1300,
          scale: 0.8,
          zDepth: 6,
          facing: 'right',
          action: 'wave',
          expression: 'amazed',
          lookAt: 'camera',
          startSec: 0.4,
          durationSec: 4.0,
        },
      ],
      timeline: [],
      sfx: [
        { id: 'sfx-5a', sfxType: 'electric-spark', atSec: 0.5, durationSec: 2.0, volume: 0.65 },
        { id: 'sfx-5b', sfxType: 'paper-rustle', atSec: 3.1, durationSec: 1.0, volume: 0.4 },
      ],
      musicCue: { intensity: 0.9 },
      transitionIn: { type: 'cross-fade', durationSec: 0.5, direction: 'out' },
      transitionOut: { type: 'none', durationSec: 0, direction: 'left' },
      subtitle: { enabled: true },
      templateParams: {
        kicker: 'Epilogue • 1844',
        headline: 'The World Connected',
        leftTown: 'Portvale',
        rightTown: 'Oakridge',
      },
    },
  ];

  const raw: Project = ProjectSchema.parse({
    id: 'telegraph-documentary',
    title: 'The Spark Across the Valley: Invention of the Telegraph',
    topic: 'The Invention of the Telegraph',
    version: '1.0.0',
    theme: 'paper-craft',
    paletteId: 'historical-documentary',
    script: scenes.map((s) => s.narrationSegment.text).join(' '),
    narration: {
      language: 'en',
      wpm: 135,
      segments: scenes.map((s) => s.narrationSegment),
    },
    renderSettings: {
      width: 1080,
      height: 1920,
      fps: 30,
      codec: 'h264',
      format: 'mp4',
      crf: 18,
      subtitleMode: 'overlay',
    },
    music: {
      trackId: 'documentary-warm-strings',
      volume: 0.28,
      fadeInSec: 1.0,
      fadeOutSec: 1.8,
      duckDb: -9,
    },
    subtitleStyle: {
      fontFamily: 'Georgia, "Noto Sans Kannada", "DejaVu Serif", serif',
      fontSize: 42,
      position: 'bottom',
      safeMarginBottom: 150,
      textColor: '#FAF5EA',
      highlightColor: '#F0C36D',
      backgroundColor: 'rgba(24, 22, 20, 0.80)',
      maxCharsPerLine: 32,
    },
    characters: [courier, operator],
    scenes,
  });

  return synchronizeProjectNarrationTimings(raw);
}
