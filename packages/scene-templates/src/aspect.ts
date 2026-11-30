/**
 * All scene templates are authored on a 1080x1920 portrait design stage. This
 * helper fits that stage into any output frame with a uniform scale, producing
 * a clean paper-matte letterbox/pillarbox rather than distorting the diorama.
 */
export const DESIGN_WIDTH = 1080;
export const DESIGN_HEIGHT = 1920;

export interface AspectFit {
  scale: number;
  offsetX: number;
  offsetY: number;
  stageWidth: number;
  stageHeight: number;
  frameWidth: number;
  frameHeight: number;
  isNative: boolean;
}

export function computeAspectFit(frameWidth: number, frameHeight: number): AspectFit {
  const scale = Math.min(frameWidth / DESIGN_WIDTH, frameHeight / DESIGN_HEIGHT);
  const stageWidth = DESIGN_WIDTH * scale;
  const stageHeight = DESIGN_HEIGHT * scale;
  return {
    scale,
    offsetX: Math.round(((frameWidth - stageWidth) / 2) * 100) / 100,
    offsetY: Math.round(((frameHeight - stageHeight) / 2) * 100) / 100,
    stageWidth,
    stageHeight,
    frameWidth,
    frameHeight,
    isNative: Math.abs(scale - 1) < 1e-6,
  };
}
