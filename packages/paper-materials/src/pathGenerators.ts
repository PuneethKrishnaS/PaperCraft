import { createSeededRandom } from '@papercraft/animation-core';

export interface Point2D {
  x: number;
  y: number;
}

/**
 * Generates an organic cut-paper rectangle path with controlled hand-cut deckled edges.
 */
export function generateDeckledRectPath(
  x: number,
  y: number,
  width: number,
  height: number,
  roughness = 0.35,
  seed = 101,
  stepPx = 18,
): string {
  const rand = createSeededRandom(seed);
  const amp = Math.max(0.5, roughness * 3.8);
  const pts: Point2D[] = [];

  const stepsTop = Math.max(4, Math.round(width / stepPx));
  for (let i = 0; i <= stepsTop; i++) {
    const t = i / stepsTop;
    const jitter = i === 0 || i === stepsTop ? 0 : (rand() - 0.5) * amp;
    pts.push({ x: x + t * width, y: y + jitter });
  }

  const stepsRight = Math.max(4, Math.round(height / stepPx));
  for (let i = 1; i <= stepsRight; i++) {
    const t = i / stepsRight;
    const jitter = i === stepsRight ? 0 : (rand() - 0.5) * amp;
    pts.push({ x: x + width + jitter, y: y + t * height });
  }

  for (let i = stepsTop - 1; i >= 0; i--) {
    const t = i / stepsTop;
    const jitter = i === 0 ? 0 : (rand() - 0.5) * amp;
    pts.push({ x: x + t * width, y: y + height + jitter });
  }

  for (let i = stepsRight - 1; i >= 1; i--) {
    const t = i / stepsRight;
    const jitter = (rand() - 0.5) * amp;
    pts.push({ x: x + jitter, y: y + t * height });
  }

  return pointsToPath(pts, true);
}

/**
 * Converts a polygon into a subtly irregular hand-cut paper silhouette.
 */
export function generateCutPolygonPath(
  vertices: Point2D[],
  roughness = 0.3,
  seed = 77,
  subdivideStep = 24,
): string {
  if (vertices.length < 3) return '';
  const rand = createSeededRandom(seed);
  const amp = roughness * 3.2;
  const pts: Point2D[] = [];

  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % vertices.length];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    const nx = len > 0 ? -dy / len : 0;
    const ny = len > 0 ? dx / len : 0;
    const steps = Math.max(1, Math.round(len / subdivideStep));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const offset = s === 0 ? 0 : (rand() - 0.5) * amp;
      pts.push({
        x: a.x + dx * t + nx * offset,
        y: a.y + dy * t + ny * offset,
      });
    }
  }
  return pointsToPath(pts, true);
}

/**
 * Generates a layered cut-paper mountain ridge silhouette spanning [0, width].
 */
export function generateMountainPath(
  width: number,
  baseY: number,
  peakHeight: number,
  peaks = 5,
  seed = 33,
  bottomY = 1200,
): { ridgePath: string; ridgeHighlightPath: string; peakCoords: Point2D[] } {
  const rand = createSeededRandom(seed);
  const pts: Point2D[] = [];
  const peakCoords: Point2D[] = [];
  const segments = peaks * 4;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = t * width;
    const isPeak = i % 4 === 2;
    const isValley = i % 4 === 0;
    let h = 0;
    if (isPeak) {
      h = peakHeight * (0.65 + rand() * 0.45);
    } else if (isValley) {
      h = peakHeight * (0.14 + rand() * 0.22);
    } else {
      h = peakHeight * (0.38 + rand() * 0.28);
    }
    const y = baseY - h;
    pts.push({ x, y });
    if (isPeak) peakCoords.push({ x, y });
  }

  const ridgeTop = pointsToPath(pts, false);
  const ridgePath = `${ridgeTop} L ${width} ${bottomY} L 0 ${bottomY} Z`;
  const ridgeHighlightPath = ridgeTop;
  return { ridgePath, ridgeHighlightPath, peakCoords };
}

/**
 * Generates a smooth cut-paper rolling hill silhouette.
 */
export function generateHillPath(
  width: number,
  baseY: number,
  amplitude: number,
  cycles = 2.2,
  seed = 19,
  bottomY = 1200,
): string {
  const rand = createSeededRandom(seed);
  const phase = rand() * Math.PI * 2;
  const steps = 36;
  const pts: Point2D[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = t * width;
    const wave =
      Math.sin(t * Math.PI * cycles + phase) * amplitude +
      Math.cos(t * Math.PI * cycles * 1.7 + phase * 0.5) * (amplitude * 0.32);
    const jitter = i === 0 || i === steps ? 0 : (rand() - 0.5) * 2.2;
    pts.push({ x, y: baseY - wave + jitter });
  }

  return `${pointsToPath(pts, false)} L ${width} ${bottomY} L 0 ${bottomY} Z`;
}

/**
 * Generates a winding paper river ribbon across a landscape.
 */
export function generateRiverPath(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  startWidth: number,
  endWidth: number,
  meander = 65,
): { fillPath: string; centerPath: string } {
  const steps = 20;
  const leftPts: Point2D[] = [];
  const rightPts: Point2D[] = [];
  const centerPts: Point2D[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const cx = startX + (endX - startX) * t + Math.sin(t * Math.PI * 2.2) * meander * (0.4 + t * 0.6);
    const cy = startY + (endY - startY) * t;
    const halfW = (startWidth + (endWidth - startWidth) * Math.pow(t, 1.15)) * 0.5;
    centerPts.push({ x: cx, y: cy });
    leftPts.push({ x: cx - halfW, y: cy });
    rightPts.unshift({ x: cx + halfW, y: cy });
  }

  const fillPath = pointsToPath([...leftPts, ...rightPts], true);
  const centerPath = pointsToPath(centerPts, false);
  return { fillPath, centerPath };
}

export function generateTornEdgeStripPath(
  x: number,
  y: number,
  width: number,
  height: number,
  seed = 55,
): string {
  const rand = createSeededRandom(seed);
  const pts: Point2D[] = [{ x, y }];
  const steps = Math.max(8, Math.round(width / 12));
  for (let i = 1; i < steps; i++) {
    pts.push({
      x: x + (i / steps) * width,
      y: y + (rand() - 0.5) * 7,
    });
  }
  pts.push({ x: x + width, y });
  pts.push({ x: x + width, y: y + height });
  for (let i = steps - 1; i > 0; i--) {
    pts.push({
      x: x + (i / steps) * width,
      y: y + height + (rand() - 0.5) * 9,
    });
  }
  pts.push({ x, y: y + height });
  return pointsToPath(pts, true);
}

export function pointsToPath(pts: Point2D[], closed = true): string {
  if (pts.length === 0) return '';
  const head = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  const body = pts
    .slice(1)
    .map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  return closed ? `${head} ${body} Z` : `${head} ${body}`;
}
