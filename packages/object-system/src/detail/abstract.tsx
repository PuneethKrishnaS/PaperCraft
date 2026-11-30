import React from 'react';
import {
  Ground,
  Piece,
  StarShape,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
} from './kit';
import type { ObjectArt } from './kit';

/* ------------------------------------------------------------------ */
/* Abstract — 14 hand-composed paper-craft graphic studies             */
/* ------------------------------------------------------------------ */

const RadiatingBurst: ObjectArt = ({ palette: p }) => {
  const rays = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2 - Math.PI / 2;
    const long = i % 2 === 0;
    const outer = long ? 90 : 66;
    const inner = 16;
    const iw = long ? 5.5 : 4;
    const ow = long ? 1.2 : 1;
    const nx = Math.cos(a + Math.PI / 2);
    const ny = Math.sin(a + Math.PI / 2);
    return {
      i,
      d: polyPath([
        [Math.cos(a) * inner + nx * iw, Math.sin(a) * inner + ny * iw],
        [Math.cos(a) * outer + nx * ow, Math.sin(a) * outer + ny * ow],
        [Math.cos(a) * outer - nx * ow, Math.sin(a) * outer - ny * ow],
        [Math.cos(a) * inner - nx * iw, Math.sin(a) * inner - ny * iw],
      ]),
      fill: long ? p.accentPrimary : p.goldHighlight,
      tip: outer + 2,
    };
  });
  return (
    <g>
      <g transform="translate(4 6)" opacity={0.22}>
        {rays.map((r) => (
          <path key={r.i} d={r.d} fill={p.inkPrimary} />
        ))}
      </g>
      {rays.map((r) => (
        <path key={r.i} d={r.d} fill={r.fill} stroke={withAlpha(shade(r.fill, -0.45), 0.35)} strokeWidth={0.6} />
      ))}
      {rays.map((r) => {
        const a = (r.i / 18) * Math.PI * 2 - Math.PI / 2;
        return <circle key={`d${r.i}`} cx={Math.cos(a) * r.tip} cy={Math.sin(a) * r.tip} r={2.2} fill={p.goldHighlight} />;
      })}
      <circle cx={0} cy={0} r={26} fill={p.goldHighlight} opacity={0.22} />
      <circle cx={0} cy={0} r={21} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={1} />
      <circle cx={0} cy={0} r={15} fill={p.paperBase} />
      <circle cx={0} cy={0} r={9} fill={p.accentPrimary} />
      <circle cx={0} cy={0} r={4} fill={p.paperBase} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 30}
            y1={Math.sin(a) * 30}
            x2={Math.cos(a) * 58}
            y2={Math.sin(a) * 58}
            stroke={withAlpha(p.paperBase, 0.25)}
            strokeWidth={1}
          />
        );
      })}
    </g>
  );
};

const ConcentricRings: ObjectArt = ({ palette: p }) => {
  const tones = [p.accentPrimary, p.goldHighlight, p.paperBase, p.accentSecondary, p.paperWarm, p.paperDark];
  const bands = Array.from({ length: 9 }, (_, i) => ({
    i,
    r: 88 - i * 9.4,
    w: 9.4,
    tone: tones[i % tones.length],
  }));
  return (
    <g>
      <circle cx={0} cy={0} r={94} fill={p.paperBase} stroke={withAlpha(p.inkSecondary, 0.25)} strokeWidth={1} />
      {bands.map((b) => (
        <circle key={b.i} cx={0} cy={0} r={b.r} fill="none" stroke={b.tone} strokeWidth={b.w} />
      ))}
      {bands.map((b) => (
        <circle key={`e${b.i}`} cx={0} cy={0} r={b.r - b.w / 2} fill="none" stroke={withAlpha(p.inkPrimary, 0.16)} strokeWidth={0.8} />
      ))}
      {bands
        .filter((_, i) => i % 2 === 0)
        .map((b) => {
          const a1 = Math.PI * 1.02;
          const a2 = Math.PI * 1.34;
          return (
            <path
              key={`h${b.i}`}
              d={`M ${Math.cos(a1) * b.r} ${Math.sin(a1) * b.r} A ${b.r} ${b.r} 0 0 1 ${Math.cos(a2) * b.r} ${Math.sin(a2) * b.r}`}
              fill="none"
              stroke={withAlpha(p.paperBase, 0.4)}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          );
        })}
      <path
        d={polyPath([
          [0, 0],
          [92 * Math.cos(-1.1), 92 * Math.sin(-1.1)],
          [92 * Math.cos(-0.75), 92 * Math.sin(-0.75)],
        ])}
        fill={withAlpha(p.paperBase, 0.16)}
      />
      <circle cx={0} cy={0} r={16} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={1} />
      <circle cx={0} cy={0} r={11} fill={p.goldHighlight} />
      <circle cx={0} cy={0} r={5} fill={p.paperBase} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 84}
            y1={Math.sin(a) * 84}
            x2={Math.cos(a) * 92}
            y2={Math.sin(a) * 92}
            stroke={withAlpha(p.inkPrimary, 0.35)}
            strokeWidth={1.2}
          />
        );
      })}
    </g>
  );
};

const DottedWave: ObjectArt = ({ palette: p }) => {
  const rows = Array.from({ length: 7 }, (_, row) => {
    const baseY = -66 + row * 22;
    const amp = 3 + row * 2.6;
    const tone = mix(p.accentPrimary, p.goldHighlight, row / 6);
    const dots: React.ReactNode[] = [];
    const guide: string[] = [];
    for (let i = 0; i < 23; i++) {
      const x = -88 + i * 8;
      const y = baseY + Math.sin((x / 88) * Math.PI * 2 + row * 0.55) * amp;
      const r = 3.8 - row * 0.32 + (i % 3 === 0 ? 0.6 : 0);
      guide.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      dots.push(
        <g key={i}>
          <circle cx={x + 0.8} cy={y + 1.2} r={r} fill={withAlpha(p.inkPrimary, 0.18)} />
          <circle cx={x} cy={y} r={r} fill={tone} stroke={withAlpha(shade(tone, -0.5), 0.35)} strokeWidth={0.5} />
        </g>,
      );
    }
    return { row, baseY, amp, tone, dots, guide: guide.join(' ') };
  });
  return (
    <g>
      {rows.map((r) => (
        <path key={`g${r.row}`} d={r.guide} fill="none" stroke={withAlpha(r.tone, 0.25)} strokeWidth={1.2} />
      ))}
      {rows.map((r) => (
        <g key={r.row}>{r.dots}</g>
      ))}
      {rows.map((r) => {
        const x = 72;
        const y = r.baseY + Math.sin((x / 88) * Math.PI * 2 + r.row * 0.55) * r.amp;
        return <StarShape key={`s${r.row}`} p={p} x={x} y={y - 9} r={4.2} points={4} fill={p.goldHighlight} />;
      })}
      {rows.map((r) => (
        <circle key={`m${r.row}`} cx={-78} cy={r.baseY - 9} r={1.6} fill={withAlpha(r.tone, 0.7)} />
      ))}
    </g>
  );
};

const HalftoneGradient: ObjectArt = ({ palette: p }) => {
  const n = 13;
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const t = (i + j) / (2 * (n - 1));
      const r = 6.4 * (1 - t) + 0.8;
      const x = -72 + i * 12;
      const y = -72 + j * 12;
      const tone = i % 4 === 0 ? mix(p.goldHighlight, p.accentPrimary, t) : mix(p.accentPrimary, p.inkPrimary, t);
      dots.push(
        <g key={`${i}-${j}`}>
          {r > 1.6 && <circle cx={x + 1.2} cy={y + 1.6} r={r} fill={withAlpha(p.inkPrimary, 0.22)} />}
          <circle cx={x} cy={y} r={r} fill={tone} />
        </g>,
      );
    }
  }
  return (
    <g>
      <Piece d={rectPath(0, 0, 176, 176, 10)} fill={p.paperBase} depth={5} />
      <rect x={-82} y={-82} width={164} height={164} rx={6} fill="none" stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={1} />
      {dots}
      <path d="M 88 -58 L 88 -88 L 58 -88 Z" fill={shade(p.paperBase, -0.08)} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.8} />
      <rect x={-70} y={74} width={58} height={4} rx={2} fill={p.accentPrimary} opacity={0.8} />
      <path d="M -78 -78 L -60 -78" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
};

const PaperSpiral: ObjectArt = ({ palette: p }) => {
  const pts: Array<[number, number]> = [];
  for (let t = 0; t <= Math.PI * 5.6; t += 0.16) {
    const r = 7 + 4.3 * t;
    pts.push([Math.cos(t) * r, Math.sin(t) * r]);
  }
  const d = `M ${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L ')}`;
  const ticks: React.ReactNode[] = [];
  for (let t = Math.PI * 0.6; t < Math.PI * 5.4; t += Math.PI * 0.55) {
    const r = 7 + 4.3 * t;
    const x = Math.cos(t) * r;
    const y = Math.sin(t) * r;
    const nx = Math.cos(t + Math.PI / 2);
    const ny = Math.sin(t + Math.PI / 2);
    ticks.push(
      <line
        key={t}
        x1={x - nx * 3.8}
        y1={y - ny * 3.8}
        x2={x + nx * 3.8}
        y2={y + ny * 3.8}
        stroke={withAlpha(shade(p.accentPrimary, -0.45), 0.4)}
        strokeWidth={0.8}
      />,
    );
  }
  const end = pts[pts.length - 1];
  const endPrev = pts[pts.length - 3];
  const angle = Math.atan2(end[1] - endPrev[1], end[0] - endPrev[0]);
  return (
    <g>
      <Ground p={p} rx={54} ry={7} opacity={0.12} />
      <path d={d} fill="none" stroke={withAlpha(p.inkPrimary, 0.22)} strokeWidth={11} strokeLinecap="round" transform="translate(5 7)" />
      <path d={d} fill="none" stroke={shade(p.accentPrimary, -0.4)} strokeWidth={11} strokeLinecap="round" transform="translate(2 3)" />
      <path d={d} fill="none" stroke={p.accentPrimary} strokeWidth={8.6} strokeLinecap="round" />
      <path d={d} fill="none" stroke={withAlpha(shade(p.accentPrimary, -0.55), 0.45)} strokeWidth={1.3} strokeLinecap="round" transform="translate(1.4 2.2)" />
      <path d={d} fill="none" stroke={withAlpha(p.paperBase, 0.38)} strokeWidth={2.4} strokeLinecap="round" transform="translate(-1.3 -1.8)" />
      {ticks}
      <g transform={`translate(${end[0]} ${end[1]}) rotate(${(angle * 180) / Math.PI})`}>
        <rect x={-1.8} y={-6} width={7} height={12} rx={2.6} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.45)} strokeWidth={0.7} />
      </g>
      <circle cx={pts[0][0]} cy={pts[0][1]} r={5.4} fill={p.paperDark} />
      <circle cx={-1} cy={1} r={1.6} fill={withAlpha(p.paperBase, 0.5)} />
      {[
        [-58, -30],
        [44, 42],
        [62, -14],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.4 - i * 0.3} fill={withAlpha(p.accentSecondary, 0.6)} />
      ))}
    </g>
  );
};

const FoldCrease: ObjectArt = ({ palette: p }) => {
  const left = polyPath([
    [-76, -64],
    [6, -72],
    [6, 66],
    [-76, 66],
  ]);
  const right = polyPath([
    [6, -72],
    [62, -60],
    [62, 58],
    [6, 66],
  ]);
  return (
    <g>
      <Ground p={p} rx={60} ry={7} opacity={0.12} />
      <g transform="translate(5 7)" opacity={0.22}>
        <path d={left} fill={p.inkPrimary} />
        <path d={right} fill={p.inkPrimary} />
      </g>
      <path d={left} fill={p.paperBase} stroke={withAlpha(shade(p.paperBase, -0.5), 0.5)} strokeWidth={1} />
      <path d={right} fill={shade(p.paperBase, -0.09)} stroke={withAlpha(shade(p.paperBase, -0.5), 0.5)} strokeWidth={1} />
      <path d="M 6 -72 L 22 -69 L 22 63 L 6 66 Z" fill={withAlpha(p.inkPrimary, 0.06)} />
      <line x1={6} y1={-72} x2={6} y2={66} stroke={shade(p.paperBase, -0.5)} strokeWidth={1.6} />
      <line x1={4.4} y1={-70} x2={4.4} y2={64} stroke={withAlpha(p.paperBase, 0.85)} strokeWidth={1.2} />
      <line x1={-6} y1={-68} x2={-6} y2={62} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={1} strokeDasharray="3 4" />
      <path d="M 62 -60 L 38 -50 L 62 -36 Z" fill={shade(p.paperBase, 0.04)} stroke={withAlpha(shade(p.paperBase, -0.5), 0.5)} strokeWidth={0.8} />
      <path d="M 62 -60 L 38 -50" stroke={withAlpha(p.paperBase, 0.9)} strokeWidth={1.2} />
      <path d="M 38 -50 L 62 -36" stroke={withAlpha(p.inkPrimary, 0.25)} strokeWidth={1} />
      {[
        [-62, -40],
        [-48, 20],
        [-30, -30],
        [-16, 38],
        [-58, 52],
        [-38, -52],
      ].map(([x, y], i) => (
        <line key={i} x1={x} y1={y} x2={x + 12} y2={y + 3} stroke={withAlpha(p.inkSecondary, 0.18)} strokeWidth={0.8} />
      ))}
      <path d="M -74 -62 L 4 -70" stroke={withAlpha(p.paperBase, 0.9)} strokeWidth={2.2} />
      <path d="M -76 66 L -58 60 L -76 50 Z" fill={shade(p.paperBase, -0.05)} stroke={withAlpha(shade(p.paperBase, -0.5), 0.4)} strokeWidth={0.7} />
    </g>
  );
};

const SparkShower: ObjectArt = ({ palette: p }) => {
  const stars = [
    { x: -34, y: -30, r: 19, pts: 4, fill: p.goldHighlight },
    { x: 26, y: -56, r: 12, pts: 4, fill: p.accentPrimary },
    { x: 52, y: 2, r: 9, pts: 4, fill: p.goldHighlight },
    { x: -60, y: 16, r: 11, pts: 6, fill: p.accentSecondary },
    { x: 12, y: 30, r: 14, pts: 4, fill: p.goldHighlight },
    { x: -16, y: 62, r: 7, pts: 4, fill: p.accentPrimary },
    { x: 66, y: -34, r: 6, pts: 4, fill: p.paperBase },
    { x: -72, y: -54, r: 6, pts: 4, fill: p.paperBase },
    { x: 42, y: 60, r: 8, pts: 4, fill: p.accentSecondary },
    { x: -46, y: -2, r: 5, pts: 4, fill: p.goldHighlight },
    { x: 72, y: 40, r: 5, pts: 4, fill: p.goldHighlight },
    { x: 0, y: -6, r: 4, pts: 4, fill: p.accentPrimary },
  ];
  const trails = [
    [-24, -16, 18, 22],
    [36, -42, 14, 18],
    [-52, 26, 16, 14],
    [2, 44, 12, 16],
    [58, 10, 12, 12],
  ];
  return (
    <g>
      <Ground p={p} rx={40} ry={5} opacity={0.08} />
      {trails.map(([x, y, dx, dy], i) => (
        <g key={i} opacity={0.5}>
          <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={withAlpha(p.goldHighlight, 0.55)} strokeWidth={1.6} strokeLinecap="round" />
          <circle cx={x + dx} cy={y + dy} r={1.4} fill={p.goldHighlight} />
        </g>
      ))}
      {stars.map((s, i) => (
        <g key={i}>
          <StarShape p={p} x={s.x} y={s.y} r={s.r} points={s.pts} fill={s.fill} />
          {s.pts === 4 && (
            <>
              <line x1={s.x - s.r * 1.4} y1={s.y} x2={s.x + s.r * 1.4} y2={s.y} stroke={withAlpha(s.fill, 0.4)} strokeWidth={1.2} />
              <line x1={s.x} y1={s.y - s.r * 1.4} x2={s.x} y2={s.y + s.r * 1.4} stroke={withAlpha(s.fill, 0.4)} strokeWidth={1.2} />
            </>
          )}
        </g>
      ))}
      {Array.from({ length: 18 }, (_, i) => {
        const x = -82 + ((i * 37) % 164);
        const y = -76 + ((i * 53) % 152);
        return <circle key={`p${i}`} cx={x} cy={y} r={0.9 + (i % 3) * 0.5} fill={withAlpha(p.goldHighlight, 0.55)} />;
      })}
    </g>
  );
};

const SpeedLines: ObjectArt = ({ palette: p }) => {
  const tones = [p.accentPrimary, p.inkSecondary, p.paperDark, p.goldHighlight];
  const rows = Array.from({ length: 13 }, (_, i) => {
    const y = -72 + i * 12;
    const t = 1 - Math.abs(y) / 80;
    return {
      i,
      y,
      len: 44 + 92 * t,
      width: 0.8 + 4.4 * t,
      tone: tones[i % tones.length],
      t,
    };
  });
  return (
    <g>
      <rect x={-92} y={-9} width={184} height={18} rx={9} fill={withAlpha(p.goldHighlight, 0.08)} />
      {rows.map((r) => (
        <g key={r.i}>
          <line
            x1={-92}
            y1={r.y}
            x2={-92 + r.len}
            y2={r.y}
            stroke={r.tone}
            strokeWidth={r.width}
            strokeLinecap="round"
            opacity={0.85}
          />
          {r.width > 2.4 && (
            <line
              x1={-90}
              y1={r.y - r.width * 0.24}
              x2={-94 + r.len}
              y2={r.y - r.width * 0.24}
              stroke={withAlpha(p.paperBase, 0.35)}
              strokeWidth={0.9}
              strokeLinecap="round"
            />
          )}
        </g>
      ))}
      {[
        [-6, -42],
        [8, 34],
        [-18, 56],
      ].map(([x, y], i) => (
        <g key={i}>
          <line x1={x - 26} y1={y} x2={x - 8} y2={y} stroke={withAlpha(p.goldHighlight, 0.5)} strokeWidth={2} strokeLinecap="round" strokeDasharray="2 5" />
          <circle cx={x} cy={y} r={3.2} fill={p.goldHighlight} opacity={0.8} />
        </g>
      ))}
      <Piece d={polyPath([[34, -13], [62, -13], [90, 0], [62, 13], [34, 13]])} fill={p.accentPrimary} depth={3} />
      <path d="M 38 -8 L 60 -8 L 80 0 L 60 8 L 38 8 Z" fill={withAlpha(p.paperBase, 0.22)} />
      <path d="M 40 0 H 78" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.4} />
      {[-34, -18, 2].map((x, i) => (
        <path key={i} d={`M ${x} -16 L ${x + 10} 0 L ${x} 16`} fill="none" stroke={withAlpha(p.paperBase, 0.28)} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </g>
  );
};

const CrosshatchShadow: ObjectArt = ({ palette: p }) => {
  const radius = 82;
  const family = (angleDeg: number, step: number) => {
    const a = (angleDeg * Math.PI) / 180;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    const nx = -dy;
    const ny = dx;
    const out: Array<{ k: number; x1: number; y1: number; x2: number; y2: number }> = [];
    for (let k = -78; k <= 78; k += step) {
      const half = Math.sqrt(Math.max(0, radius * radius - k * k));
      out.push({
        k,
        x1: nx * k - dx * half,
        y1: ny * k - dy * half,
        x2: nx * k + dx * half,
        y2: ny * k + dy * half,
      });
    }
    return out;
  };
  const base = mix(p.paperWarm, p.paperBase, 0.35);
  const f1 = family(-45, 6.5);
  const f2 = family(45, 8);
  return (
    <g>
      <circle cx={4} cy={6} r={radius} fill={withAlpha(p.inkPrimary, 0.22)} />
      <circle cx={0} cy={0} r={radius} fill={base} stroke={shade(base, -0.35)} strokeWidth={1.2} />
      {f1.map((l, i) => (
        <line
          key={`a${i}`}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke={p.inkPrimary}
          strokeWidth={0.9}
          opacity={0.1 + 0.34 * ((l.k + 78) / 156)}
        />
      ))}
      {f2.map((l, i) => (
        <line
          key={`b${i}`}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke={p.inkSecondary}
          strokeWidth={0.8}
          opacity={0.16 + 0.16 * ((l.k + 78) / 156)}
        />
      ))}
      <path d="M -56 -58 A 78 78 0 0 1 -6 -78" fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={5} strokeLinecap="round" />
      <path d="M 58 58 A 78 78 0 0 1 10 78" fill="none" stroke={withAlpha(p.inkPrimary, 0.18)} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={-28} cy={-34} rx={16} ry={9} fill={withAlpha(p.paperBase, 0.22)} transform="rotate(-30 -28 -34)" />
      {[
        [-90, -72, -66, -56],
        [66, -78, 78, -62],
        [-84, 70, -68, 78],
        [70, 72, 82, 60],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={1.1} strokeLinecap="round" />
      ))}
    </g>
  );
};

const Starburst: ObjectArt = ({ palette: p }) => {
  const starPoints = (points: number, outer: number, inner: number, rot: number) =>
    Array.from({ length: points * 2 }, (_, i) => {
      const a = rot + (i * Math.PI) / points;
      const r = i % 2 === 0 ? outer : inner;
      return [Math.cos(a) * r, Math.sin(a) * r] as [number, number];
    });
  const outer = starPoints(12, 84, 36, -Math.PI / 2);
  const inner = starPoints(8, 46, 18, -Math.PI / 2 + Math.PI / 8);
  const facets = Array.from({ length: 12 }, (_, i) => {
    const a1 = -Math.PI / 2 + (i * Math.PI * 2) / 12;
    const a2 = a1 + Math.PI / 6;
    return polyPath([
      [0, 0],
      [Math.cos(a1) * 84, Math.sin(a1) * 84],
      [Math.cos(a2) * 84, Math.sin(a2) * 84],
    ]);
  });
  return (
    <g>
      <Ground p={p} rx={46} ry={6} opacity={0.12} />
      <g transform="translate(5 7)" opacity={0.22}>
        <path d={polyPath(outer)} fill={p.inkPrimary} />
      </g>
      <Piece d={polyPath(outer)} fill={p.goldHighlight} depth={4} />
      {facets.map((d, i) => (
        <path key={i} d={d} fill={i % 2 === 0 ? withAlpha(p.paperBase, 0.14) : withAlpha(p.inkPrimary, 0.06)} />
      ))}
      <Piece d={polyPath(inner)} fill={p.accentPrimary} depth={3} />
      <circle cx={0} cy={0} r={18} fill={p.paperBase} stroke={shade(p.paperBase, -0.35)} strokeWidth={1} />
      <circle cx={0} cy={0} r={11} fill={p.goldHighlight} />
      <circle cx={0} cy={0} r={5} fill={p.accentPrimary} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 12;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 88}
            y1={Math.sin(a) * 88}
            x2={Math.cos(a) * 96}
            y2={Math.sin(a) * 96}
            stroke={withAlpha(p.goldHighlight, 0.45)}
            strokeWidth={1.2}
          />
        );
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.4;
        const r = 60 + (i % 3) * 10;
        return <circle key={`d${i}`} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={1.5} fill={withAlpha(p.paperBase, 0.7)} />;
      })}
    </g>
  );
};

const RippleRings: ObjectArt = ({ palette: p }) => {
  const cx = 0;
  const cy = 24;
  const rings = Array.from({ length: 7 }, (_, i) => ({
    i,
    rx: 18 + i * 12,
    ry: (18 + i * 12) * 0.3,
    tone: [p.accentPrimary, p.goldHighlight, p.paperDark, p.water][i % 4],
  }));
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={94} ry={28} fill={p.water} opacity={0.16} />
      {rings.map((r) => (
        <g key={r.i}>
          <ellipse cx={cx} cy={cy} rx={r.rx} ry={r.ry} fill="none" stroke={r.tone} strokeWidth={2.4} opacity={0.85} />
          <ellipse cx={cx} cy={cy} rx={r.rx + 1.4} ry={r.ry + 0.6} fill="none" stroke={withAlpha(p.inkPrimary, 0.12)} strokeWidth={0.8} />
        </g>
      ))}
      {rings
        .filter((r) => r.i % 2 === 1)
        .map((r) => {
          const a1 = Math.PI * 1.05;
          const a2 = Math.PI * 1.4;
          return (
            <path
              key={`h${r.i}`}
              d={`M ${cx + Math.cos(a1) * r.rx} ${cy + Math.sin(a1) * r.ry} A ${r.rx} ${r.ry} 0 0 1 ${cx + Math.cos(a2) * r.rx} ${cy + Math.sin(a2) * r.ry}`}
              fill="none"
              stroke={withAlpha(p.paperBase, 0.5)}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          );
        })}
      <ellipse cx={cx} cy={cy + 2} rx={16} ry={5} fill={withAlpha(p.inkPrimary, 0.2)} />
      <path
        d="M -14 22 Q -8 4 0 2 Q 8 4 14 22 Q 8 18 4 22 Q 0 16 -4 22 Q -8 18 -14 22 Z"
        fill={p.water}
        stroke={shade(p.water, -0.4)}
        strokeWidth={0.9}
      />
      <ellipse cx={0} cy={-8} rx={4.5} ry={7} fill={p.water} stroke={shade(p.water, -0.4)} strokeWidth={0.8} />
      <ellipse cx={-1.5} cy={-10} rx={1.4} ry={2.2} fill={withAlpha(p.paperBase, 0.6)} />
      {[
        [-34, 6],
        [30, 2],
        [-50, 34],
        [48, 30],
        [8, 52],
        [-20, 44],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.8 + (i % 2)} fill={p.water} opacity={0.8} />
      ))}
      <ellipse cx={-52} cy={48} rx={10} ry={3.2} fill="none" stroke={withAlpha(p.water, 0.5)} strokeWidth={1.2} />
      <ellipse cx={-52} cy={48} rx={17} ry={5.4} fill="none" stroke={withAlpha(p.water, 0.3)} strokeWidth={1} />
      <ellipse cx={46} cy={42} rx={8} ry={2.6} fill="none" stroke={withAlpha(p.water, 0.45)} strokeWidth={1.1} />
      <ellipse cx={46} cy={42} rx={14} ry={4.4} fill="none" stroke={withAlpha(p.water, 0.28)} strokeWidth={0.9} />
    </g>
  );
};

const AscendingArrows: ObjectArt = ({ palette: p }) => {
  const cos = Math.cos(-Math.PI / 4);
  const sin = Math.sin(-Math.PI / 4);
  const arrowAt = (cx: number, cy: number, s: number) => {
    const local: Array<[number, number]> = [
      [-18, -6],
      [4, -6],
      [4, -12],
      [16, 0],
      [4, 12],
      [4, 6],
      [-18, 6],
    ];
    return polyPath(local.map(([lx, ly]) => [cx + (lx * cos - ly * sin) * s, cy + (lx * sin + ly * cos) * s] as [number, number]));
  };
  const steps = Array.from({ length: 4 }, (_, i) => ({
    i,
    x: -56 + i * 34,
    y: 64 - i * 30,
  }));
  const arrows = [
    { cx: -46, cy: 42, s: 1, fill: p.accentSecondary },
    { cx: -12, cy: 12, s: 1.04, fill: p.accentPrimary },
    { cx: 22, cy: -18, s: 1.08, fill: p.goldHighlight },
    { cx: 56, cy: -48, s: 1.12, fill: p.accentPrimary },
  ];
  return (
    <g>
      <Ground p={p} rx={64} ry={7} opacity={0.14} />
      <path d="M -70 72 Q 0 12 64 -62" fill="none" stroke={withAlpha(p.goldHighlight, 0.45)} strokeWidth={2} strokeDasharray="4 7" strokeLinecap="round" />
      {steps.map((s) => (
        <Piece key={s.i} d={rectPath(s.x, s.y, 38, 14, 2)} fill={shade(p.paperWarm, s.i * 0.03)} depth={3} />
      ))}
      {steps.map((s) => (
        <rect key={`t${s.i}`} x={s.x - 15} y={s.y - 7} width={30} height={2.4} rx={1} fill={withAlpha(p.paperBase, 0.45)} />
      ))}
      {arrows.map((a, i) => (
        <g key={i}>
          <Piece d={arrowAt(a.cx, a.cy, a.s)} fill={a.fill} depth={2} />
          <circle cx={a.cx + 16 * a.s * cos - 0 * sin} cy={a.cy + 16 * a.s * sin} r={1.8} fill={withAlpha(p.paperBase, 0.7)} />
        </g>
      ))}
      <StarShape p={p} x={66} y={-72} r={8} points={5} fill={p.goldHighlight} />
      {steps.map((s) => (
        <circle key={`d${s.i}`} cx={s.x + 19} cy={s.y - 12} r={1.6} fill={withAlpha(p.goldHighlight, 0.7)} />
      ))}
      {[
        [-64, 44],
        [-30, 14],
        [4, -16],
        [38, -46],
      ].map(([x, y], i) => (
        <circle key={`p${i}`} cx={x} cy={y} r={2.2} fill={withAlpha(p.accentPrimary, 0.55)} />
      ))}
    </g>
  );
};

const TornEdgeStrip: ObjectArt = ({ palette: p }) => {
  const offsets = [0, -4, 3, -2, 5, -6, 2, -3, 4, -5, 1, -2, 6, -4, 3, -6, 2, -1, 5, -3, 2, -5, 4, -2, 1];
  const top: Array<[number, number]> = offsets.map((o, i) => [-90 + i * 7.5, -34 + o]);
  const front = polyPath([[-90, 26], ...top, [90, 26]]);
  const frontShadow = polyPath([[-86, 32], ...top.map(([x, y]) => [x + 4, y + 7] as [number, number]), [94, 32]]);
  return (
    <g>
      <g transform="rotate(4 0 0)" opacity={0.9}>
        <rect x={-92} y={-14} width={184} height={44} rx={2} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.4)} strokeWidth={1} />
        <rect x={-88} y={-8} width={176} height={3} fill={withAlpha(p.paperBase, 0.3)} />
      </g>
      <g transform="rotate(-2 0 0)">
        <path d={frontShadow} fill={withAlpha(p.inkPrimary, 0.2)} />
        <path d={front} fill={p.paperBase} stroke={withAlpha(shade(p.paperBase, -0.5), 0.5)} strokeWidth={1} />
        <path d={front} fill="none" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={0.8} />
        <line x1={-88} y1={12} x2={88} y2={12} stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={1} strokeDasharray="5 5" />
        <line x1={-88} y1={22} x2={88} y2={22} stroke={withAlpha(shade(p.paperBase, -0.35), 0.35)} strokeWidth={1} />
        {top.map(([x, y], i) => (
          <g key={i}>
            <line
              x1={x}
              y1={y}
              x2={x + ((i % 3) - 1) * 3}
              y2={y - (3 + ((i * 5) % 7))}
              stroke={withAlpha(shade(p.paperBase, -0.3), 0.55)}
              strokeWidth={0.8}
              strokeLinecap="round"
            />
            {i % 4 === 0 && (
              <circle cx={x + 2} cy={y - 8 - (i % 3) * 2} r={1.4} fill={shade(p.paperBase, -0.12)} />
            )}
          </g>
        ))}
        {[
          [-64, -48, -2],
          [-22, -50, 3],
          [18, -47, -3],
          [54, -49, 2],
          [76, -44, -1],
        ].map(([x, y, r], i) => (
          <path key={i} d={polyPath([[x, y], [x + 6, y - 3], [x + 8, y + 4], [x + 1, y + 5]])} fill={shade(p.paperBase, -0.06)} transform={`rotate(${r} ${x} ${y})`} opacity={0.9} />
        ))}
        <path d="M 82 26 L 90 18 L 90 26 Z" fill={shade(p.paperBase, -0.1)} />
      </g>
    </g>
  );
};

const MosaicTiles: ObjectArt = ({ palette: p }) => {
  const tones = [p.accentPrimary, p.accentSecondary, p.goldHighlight, p.paperWarm, p.water, p.foliage, p.paperBase];
  const missing = new Set([19, 30, 54]);
  const tiles: React.ReactNode[] = [];
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const idx = i * 8 + j;
      const x = -73.5 + i * 21;
      const y = -73.5 + j * 21;
      if (missing.has(idx)) {
        tiles.push(
          <g key={idx}>
            <rect x={x - 9.2} y={y - 9.2} width={18.4} height={18.4} rx={1.5} fill={shade(p.inkSecondary, -0.25)} />
            <path d={`M ${x - 7} ${y - 6} L ${x - 3} ${y - 1} L ${x - 6} ${y + 4}`} fill="none" stroke={withAlpha(p.paperBase, 0.2)} strokeWidth={1} />
          </g>,
        );
        continue;
      }
      const t = (i + j) / 14;
      const tone = shade(tones[(i * 3 + j * 5) % tones.length], 0.1 - t * 0.24);
      const tilt = (i * 7 + j * 3) % 11 === 0 ? ((i % 2 === 0 ? 1 : -1) * 3.5) : 0;
      tiles.push(
        <g key={idx} transform={`rotate(${tilt} ${x} ${y})`}>
          <rect x={x - 8.6} y={y - 8.2} width={18.4} height={18.4} rx={1.5} fill={withAlpha(p.inkPrimary, 0.25)} />
          <rect x={x - 9.2} y={y - 9.2} width={18.4} height={18.4} rx={1.5} fill={tone} stroke={withAlpha(shade(tone, -0.45), 0.45)} strokeWidth={0.7} />
          <path d={`M ${x - 7} ${y - 7} L ${x + 7} ${y - 7}`} stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1} strokeLinecap="round" />
        </g>,
      );
    }
  }
  return (
    <g>
      <Piece d={rectPath(0, 0, 176, 176, 8)} fill={p.inkSecondary} depth={5} />
      {tiles}
      <path d={polyPath([[-88, -88], [-38, -88], [44, 88], [-6, 88]])} fill={withAlpha(p.paperBase, 0.07)} />
      <rect x={-86} y={-86} width={172} height={172} rx={6} fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.4} />
      {[
        [-78, 62, 12],
        [58, 74, 10],
        [70, -56, 12],
        [-64, -70, 10],
        [20, 82, 8],
      ].map(([x, y, s], i) => (
        <path
          key={i}
          d={polyPath([[x, y], [x + s, y - 2], [x + s * 0.8, y + s * 0.5], [x + 2, y + s * 0.6]])}
          fill={shade(tones[i % tones.length], 0.12)}
          stroke={withAlpha(p.inkPrimary, 0.3)}
          strokeWidth={0.6}
          transform={`rotate(${i * 23} ${x} ${y})`}
        />
      ))}
      <circle cx={-40} cy={-40} r={2} fill={withAlpha(p.paperBase, 0.4)} />
      <circle cx={46} cy={18} r={1.6} fill={withAlpha(p.paperBase, 0.35)} />
    </g>
  );
};

export const ABSTRACT_ART: Record<string, ObjectArt> = {
  'radiating-burst': RadiatingBurst,
  'concentric-rings': ConcentricRings,
  'dotted-wave': DottedWave,
  'halftone-gradient': HalftoneGradient,
  'paper-spiral': PaperSpiral,
  'fold-crease': FoldCrease,
  'spark-shower': SparkShower,
  'speed-lines': SpeedLines,
  'crosshatch-shadow': CrosshatchShadow,
  starburst: Starburst,
  'ripple-rings': RippleRings,
  'ascending-arrows': AscendingArrows,
  'torn-edge-strip': TornEdgeStrip,
  'mosaic-tiles': MosaicTiles,
};
