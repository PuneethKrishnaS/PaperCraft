import type { AnimationPrimitiveName, EasingName } from '@papercraft/project-schema';

export interface FrameContext {
  frame: number;
  fps: number;
  durationInFrames: number;
  progress: number;
  seed: number;
}

export interface TransformResult {
  opacity: number;
  translateX: number;
  translateY: number;
  scaleX: number;
  scaleY: number;
  rotateDeg: number;
  rotateXDeg: number;
  rotateYDeg: number;
  clipProgress: number;
  pathProgress: number;
  foldProgress: number;
  tearOffset: number;
}

export const NEUTRAL_TRANSFORM: TransformResult = {
  opacity: 1,
  translateX: 0,
  translateY: 0,
  scaleX: 1,
  scaleY: 1,
  rotateDeg: 0,
  rotateXDeg: 0,
  rotateYDeg: 0,
  clipProgress: 1,
  pathProgress: 1,
  foldProgress: 1,
  tearOffset: 0,
};

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createFrameContext(
  frame: number,
  fps: number,
  durationInFrames: number,
  seed = 1,
): FrameContext {
  const safeDuration = Math.max(1, durationInFrames);
  const progress = clamp(frame / Math.max(1, safeDuration - 1), 0, 1);
  return { frame, fps, durationInFrames: safeDuration, progress, seed };
}

export function applyEasing(t: number, easing: EasingName = 'easeInOut'): number {
  const x = clamp(t, 0, 1);
  switch (easing) {
    case 'linear':
      return x;
    case 'easeIn':
      return x * x;
    case 'easeOut':
      return 1 - (1 - x) * (1 - x);
    case 'easeInOut':
      return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    case 'cubicIn':
      return x * x * x;
    case 'cubicOut':
      return 1 - Math.pow(1 - x, 3);
    case 'cubicInOut':
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    case 'quintIn':
      return x * x * x * x * x;
    case 'quintOut':
      return 1 - Math.pow(1 - x, 5);
    case 'quintInOut':
      return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
    case 'overshoot': {
      const c1 = 1.35;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    }
    case 'spring': {
      if (x === 0 || x === 1) return x;
      return 1 - Math.exp(-7 * x) * Math.cos(10 * x);
    }
    case 'elastic': {
      if (x === 0 || x === 1) return x;
      const c4 = (2 * Math.PI) / 4.2;
      return Math.pow(2, -9 * x) * Math.sin((x * 8 - 0.75) * c4) + 1;
    }
    default:
      return x;
  }
}

export function progressInRange(
  frame: number,
  startFrame: number,
  durationFrames: number,
  easing: EasingName = 'easeInOut',
): number {
  if (durationFrames <= 0) return frame >= startFrame ? 1 : 0;
  const raw = clamp((frame - startFrame) / durationFrames, 0, 1);
  return applyEasing(raw, easing);
}

/**
 * Applies anticipation before primary motion: dips slightly negative in [0, 0.16]
 * before surging smoothly to 1.0.
 */
export function withAnticipation(rawProgress: number, dipAmount = 0.08): number {
  const x = clamp(rawProgress, 0, 1);
  if (x < 0.18) {
    const t = x / 0.18;
    return -dipAmount * Math.sin(t * Math.PI);
  }
  const mainT = (x - 0.18) / 0.82;
  return applyEasing(mainT, 'cubicOut');
}

export function staggeredDelay(index: number, stepFrames: number, baseFrame = 0): number {
  return baseFrame + index * stepFrames;
}

export function secondaryFlutter(frame: number, fps: number, seed = 1, amplitude = 1.4): number {
  const t = frame / Math.max(1, fps);
  const phase = (seed % 97) * 0.37;
  return Math.sin(t * 2.1 + phase) * amplitude + Math.cos(t * 1.3 + phase * 1.7) * (amplitude * 0.45);
}

export interface PrimitiveConfig {
  startFrame?: number;
  durationFrames?: number;
  easing?: EasingName;
  distance?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
  amplitude?: number;
  frequency?: number;
  angleDeg?: number;
  parallaxDepth?: number;
  text?: string;
}

function directionSign(dir: PrimitiveConfig['direction']): { dx: number; dy: number } {
  switch (dir) {
    case 'left':
      return { dx: -1, dy: 0 };
    case 'right':
      return { dx: 1, dy: 0 };
    case 'up':
      return { dx: 0, dy: -1 };
    case 'down':
      return { dx: 0, dy: 1 };
    default:
      return { dx: 0, dy: 1 };
  }
}

export function fadeIn(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 18, cfg.easing ?? 'easeOut');
  return { opacity: p };
}

export function fadeOut(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 18, cfg.easing ?? 'easeIn');
  return { opacity: 1 - p };
}

export function slideIn(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 24, cfg.easing ?? 'cubicOut');
  const dist = cfg.distance ?? 120;
  const { dx, dy } = directionSign(cfg.direction ?? 'up');
  return {
    opacity: clamp(p * 1.4, 0, 1),
    translateX: dx * dist * (1 - p),
    translateY: dy * dist * (1 - p),
  };
}

export function slideOut(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 24, cfg.easing ?? 'cubicIn');
  const dist = cfg.distance ?? 120;
  const { dx, dy } = directionSign(cfg.direction ?? 'down');
  return {
    opacity: clamp(1 - p * 1.2, 0, 1),
    translateX: dx * dist * p,
    translateY: dy * dist * p,
  };
}

export function scaleIn(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 22, cfg.easing ?? 'overshoot');
  const s = lerp(0.72, 1, p);
  return { opacity: clamp(p * 1.5, 0, 1), scaleX: s, scaleY: s };
}

export function scaleOut(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 20, cfg.easing ?? 'cubicIn');
  const s = lerp(1, 0.72, p);
  return { opacity: 1 - p, scaleX: s, scaleY: s };
}

export function rotateIn(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 24, cfg.easing ?? 'cubicOut');
  const angle = cfg.angleDeg ?? -14;
  return { opacity: clamp(p * 1.4, 0, 1), rotateDeg: angle * (1 - p) };
}

export function float(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const t = ctx.frame / Math.max(1, ctx.fps);
  const amp = cfg.amplitude ?? 8;
  const freq = cfg.frequency ?? 1.2;
  const phase = (ctx.seed % 31) * 0.4;
  return {
    translateY: Math.sin(t * freq * Math.PI + phase) * amp,
    rotateDeg: Math.cos(t * freq * 0.7 * Math.PI + phase) * (amp * 0.18),
  };
}

export function swing(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const t = ctx.frame / Math.max(1, ctx.fps);
  const amp = cfg.amplitude ?? 6;
  const freq = cfg.frequency ?? 1.0;
  return {
    rotateDeg: Math.sin(t * freq * Math.PI) * amp,
  };
}

export function bounce(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 26, 'spring');
  const amp = cfg.amplitude ?? 22;
  return {
    translateY: -Math.abs(1 - p) * amp,
  };
}

export function walk(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const t = ctx.frame / Math.max(1, ctx.fps);
  const freq = cfg.frequency ?? 2.4;
  const bob = Math.abs(Math.sin(t * freq * Math.PI)) * (cfg.amplitude ?? 6);
  const lean = Math.sin(t * freq * Math.PI) * 2.5;
  return { translateY: -bob, rotateDeg: lean };
}

export function reveal(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 28, cfg.easing ?? 'cubicOut');
  return { clipProgress: p, opacity: clamp(p * 2, 0, 1) };
}

export function fold(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 30, cfg.easing ?? 'easeInOut');
  return { foldProgress: p, rotateXDeg: lerp(0, 88, p) };
}

export function unfold(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 32, cfg.easing ?? 'cubicOut');
  return { foldProgress: p, rotateXDeg: lerp(-85, 0, p), opacity: clamp(p * 1.6, 0, 1) };
}

export function tear(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 24, cfg.easing ?? 'cubicInOut');
  return { tearOffset: p * (cfg.distance ?? 140), rotateDeg: p * 6 };
}

export function assemble(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const raw = clamp((ctx.frame - (cfg.startFrame ?? 0)) / Math.max(1, cfg.durationFrames ?? 28), 0, 1);
  const p = withAnticipation(raw, 0.05);
  const { dx, dy } = directionSign(cfg.direction ?? 'up');
  const dist = cfg.distance ?? 90;
  return {
    opacity: clamp(raw * 2.2, 0, 1),
    translateX: dx * dist * (1 - p),
    translateY: dy * dist * (1 - p),
    scaleX: lerp(0.86, 1, clamp(p, 0, 1.08)),
    scaleY: lerp(0.86, 1, clamp(p, 0, 1.08)),
  };
}

export function disassemble(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 26, cfg.easing ?? 'cubicIn');
  const { dx, dy } = directionSign(cfg.direction ?? 'up');
  const dist = cfg.distance ?? 90;
  return {
    opacity: 1 - p,
    translateX: dx * dist * p,
    translateY: dy * dist * p,
    scaleX: lerp(1, 0.85, p),
    scaleY: lerp(1, 0.85, p),
  };
}

export function drawPath(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 40, cfg.easing ?? 'easeInOut');
  return { pathProgress: p };
}

export function typewriter(text: string, ctx: FrameContext, cfg: PrimitiveConfig = {}): string {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 45, 'linear');
  const chars = Math.floor(text.length * p);
  return text.slice(0, chars);
}

export function parallaxMove(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? ctx.durationInFrames, cfg.easing ?? 'linear');
  const depth = cfg.parallaxDepth ?? 1;
  const dist = (cfg.distance ?? 80) * depth;
  return { translateX: lerp(-dist / 2, dist / 2, p) };
}

export function cameraPan(ctx: FrameContext, cfg: PrimitiveConfig = {}): { x: number; y: number } {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? ctx.durationInFrames, cfg.easing ?? 'easeInOut');
  const { dx, dy } = directionSign(cfg.direction ?? 'right');
  const dist = cfg.distance ?? 180;
  return { x: lerp(0, dx * dist, p), y: lerp(0, dy * dist, p) };
}

export function cameraZoom(ctx: FrameContext, cfg: PrimitiveConfig = {}): { zoom: number } {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? ctx.durationInFrames, cfg.easing ?? 'easeInOut');
  return { zoom: lerp(1, cfg.amplitude ?? 1.18, p) };
}

export function cameraOrbit(ctx: FrameContext, cfg: PrimitiveConfig = {}): { orbitDeg: number } {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? ctx.durationInFrames, cfg.easing ?? 'easeInOut');
  return { orbitDeg: lerp(-(cfg.angleDeg ?? 8), cfg.angleDeg ?? 8, p) };
}

export function depthTransition(ctx: FrameContext, cfg: PrimitiveConfig = {}): Partial<TransformResult> {
  const p = progressInRange(ctx.frame, cfg.startFrame ?? 0, cfg.durationFrames ?? 20, cfg.easing ?? 'cubicInOut');
  return {
    scaleX: lerp(0.9, 1, p),
    scaleY: lerp(0.9, 1, p),
    opacity: p,
  };
}

export function evaluatePrimitive(
  name: AnimationPrimitiveName,
  ctx: FrameContext,
  cfg: PrimitiveConfig = {},
): Partial<TransformResult> {
  switch (name) {
    case 'fadeIn':
      return fadeIn(ctx, cfg);
    case 'fadeOut':
      return fadeOut(ctx, cfg);
    case 'slideIn':
      return slideIn(ctx, cfg);
    case 'slideOut':
      return slideOut(ctx, cfg);
    case 'scaleIn':
      return scaleIn(ctx, cfg);
    case 'scaleOut':
      return scaleOut(ctx, cfg);
    case 'rotateIn':
      return rotateIn(ctx, cfg);
    case 'float':
      return float(ctx, cfg);
    case 'swing':
      return swing(ctx, cfg);
    case 'bounce':
      return bounce(ctx, cfg);
    case 'walk':
      return walk(ctx, cfg);
    case 'reveal':
      return reveal(ctx, cfg);
    case 'fold':
      return fold(ctx, cfg);
    case 'unfold':
      return unfold(ctx, cfg);
    case 'tear':
      return tear(ctx, cfg);
    case 'assemble':
      return assemble(ctx, cfg);
    case 'disassemble':
      return disassemble(ctx, cfg);
    case 'drawPath':
      return drawPath(ctx, cfg);
    case 'parallaxMove':
      return parallaxMove(ctx, cfg);
    case 'depthTransition':
      return depthTransition(ctx, cfg);
    default:
      return {};
  }
}
