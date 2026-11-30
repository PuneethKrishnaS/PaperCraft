/**
 * Small colour helpers shared by the detailed character artwork.
 * Kept local so the character package has no dependency on object internals.
 */

function parseHex(color: string): [number, number, number] {
  const value = color.trim();
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value);
  if (short) {
    return [
      parseInt(short[1] + short[1], 16),
      parseInt(short[2] + short[2], 16),
      parseInt(short[3] + short[3], 16),
    ];
  }
  const full = /^#([0-9a-f]{6})$/i.exec(value);
  if (full) {
    const n = parseInt(full[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return [140, 125, 105];
}

function toHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
}

/** amount < 0 darkens toward ink, amount > 0 lightens toward paper white. */
export function shade(color: string, amount: number): string {
  const [r, g, b] = parseHex(color);
  const t = Math.max(-1, Math.min(1, amount));
  const target = t < 0 ? [24, 18, 13] : [255, 249, 238];
  const k = Math.abs(t);
  return toHex(r + (target[0] - r) * k, g + (target[1] - g) * k, b + (target[2] - b) * k);
}

export function withAlpha(color: string, alpha: number): string {
  const [r, g, b] = parseHex(color);
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = parseHex(a);
  const [r2, g2, b2] = parseHex(b);
  const k = Math.max(0, Math.min(1, t));
  return toHex(r1 + (r2 - r1) * k, g1 + (g2 - g1) * k, b1 + (b2 - b1) * k);
}

export function polyPath(points: Array<[number, number]>): string {
  return `M ${points.map(([px, py]) => `${px.toFixed(2)} ${py.toFixed(2)}`).join(' L ')} Z`;
}

export function rectPath(x: number, y: number, w: number, h: number, r = 0): string {
  const left = x - w / 2;
  const top = y - h / 2;
  if (r <= 0) return `M ${left} ${top} H ${left + w} V ${top + h} H ${left} Z`;
  const rr = Math.min(r, w / 2, h / 2);
  return [
    `M ${left + rr} ${top}`,
    `H ${left + w - rr}`,
    `A ${rr} ${rr} 0 0 1 ${left + w} ${top + rr}`,
    `V ${top + h - rr}`,
    `A ${rr} ${rr} 0 0 1 ${left + w - rr} ${top + h}`,
    `H ${left + rr}`,
    `A ${rr} ${rr} 0 0 1 ${left} ${top + h - rr}`,
    `V ${top + rr}`,
    `A ${rr} ${rr} 0 0 1 ${left + rr} ${top} Z`,
  ].join(' ');
}

export function circlePath(cx: number, cy: number, r: number): string {
  return `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
}
