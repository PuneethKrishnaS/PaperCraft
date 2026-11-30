import React from 'react';
import {
  Cloud,
  Conifer,
  Flower,
  Frond,
  Ground,
  Leaf,
  Mountain,
  Piece,
  Rock,
  StarShape,
  Trunk,
  Wave,
  archPath,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
  type ArtProps,
  type ObjectArt,
} from './kit';

/* Local helpers ---------------------------------------------------- */

const Grass: React.FC<{ p: any; x: number; y: number; w?: number; fill?: string }> = ({ p, x, y, w = 20, fill }) => {
  const tone = fill ?? p.foliage;
  return (
    <g stroke={tone} strokeWidth={1.3} strokeLinecap="round" fill="none">
      {[-0.4, -0.2, 0, 0.2, 0.4].map((k, i) => (
        <path key={i} d={`M ${x + k * w} ${y} q ${k * 5} ${-7 - Math.abs(k) * 6} ${k * 9} ${-12 - Math.abs(k) * 8}`} />
      ))}
    </g>
  );
};

const Bush: React.FC<{ p: any; x: number; y: number; w: number; h: number; fill?: string }> = ({ p, x, y, w, h, fill }) => {
  const tone = fill ?? p.foliage;
  return (
    <g>
      <ellipse cx={x} cy={y + h * 0.3} rx={w * 0.5} ry={h * 0.28} fill={shade(tone, -0.2)} opacity={0.5} />
      <ellipse cx={x - w * 0.26} cy={y} rx={w * 0.3} ry={h * 0.42} fill={tone} />
      <ellipse cx={x + w * 0.24} cy={y + 1} rx={w * 0.32} ry={h * 0.4} fill={shade(tone, -0.05)} />
      <ellipse cx={x} cy={y - h * 0.22} rx={w * 0.34} ry={h * 0.36} fill={shade(tone, 0.08)} />
    </g>
  );
};

/* Objects ---------------------------------------------------------- */

const OakTree: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={54} ry={8} opacity={0.16} />
    <Trunk p={p} x={0} y={46} w={24} h={72} fill={p.paperDark} />
    <path d="M -6 30 Q -26 10 -34 -6 M 6 30 Q 26 8 34 -4 M 0 24 Q 0 4 0 -8" stroke={p.paperDark} strokeWidth={4} strokeLinecap="round" fill="none" />
    <path d="M -6 30 Q -26 10 -34 -6 M 6 30 Q 26 8 34 -4" stroke={withAlpha(shade(p.paperDark, 0.3), 0.5)} strokeWidth={1.4} fill="none" />
    <ellipse cx={0} cy={-24} rx={62} ry={44} fill={shade(p.foliage, -0.18)} opacity={0.6} />
    <ellipse cx={-30} cy={-18} rx={34} ry={28} fill={shade(p.foliage, 0.05)} />
    <ellipse cx={28} cy={-22} rx={32} ry={26} fill={p.foliage} />
    <ellipse cx={-2} cy={-42} rx={38} ry={26} fill={shade(p.foliage, 0.12)} />
    <ellipse cx={12} cy={-4} rx={30} ry={20} fill={shade(p.foliage, -0.06)} />
    <ellipse cx={-18} cy={-40} rx={16} ry={11} fill={withAlpha(shade(p.foliage, 0.28), 0.75)} />
    {[[-44, -6], [42, 4], [-14, 8], [24, -34]].map(([x, y], i) => (
      <g key={i}>
        <line x1={x} y1={y - 6} x2={x} y2={y} stroke={p.paperDark} strokeWidth={1} />
        <circle cx={x} cy={y + 1.6} r={2} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.4} />
      </g>
    ))}
    <Grass p={p} x={-30} y={84} w={26} />
    <Grass p={p} x={30} y={86} w={22} />
    <Rock p={p} x={38} y={80} w={16} h={9} fill={p.paperWarm} />
  </g>
);

const PineTree: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={44} ry={7} opacity={0.16} />
    <Trunk p={p} x={0} y={58} w={14} h={48} fill={p.paperDark} />
    <Conifer p={p} x={0} y={-4} w={92} h={140} tiers={5} />
    <Conifer p={p} x={-22} y={30} w={56} h={86} tiers={4} fill={shade(p.foliage, -0.08)} />
    <Conifer p={p} x={24} y={26} w={52} h={80} tiers={4} fill={shade(p.foliage, 0.05)} />
    <Grass p={p} x={-26} y={86} w={20} />
    <Grass p={p} x={28} y={84} w={18} />
  </g>
);

const WillowTree: ObjectArt = ({ palette: p }) => {
  const fronds = Array.from({ length: 15 }, (_, i) => -70 + i * 10);
  return (
    <g>
      <Ground p={p} rx={62} ry={8} opacity={0.16} />
      <Trunk p={p} x={0} y={44} w={24} h={70} lean={-4} fill={p.paperDark} />
      <path d="M -4 30 Q -24 8 -34 -10 M 4 30 Q 24 8 34 -12 M 0 20 Q 0 0 0 -18" stroke={p.paperDark} strokeWidth={3.6} fill="none" strokeLinecap="round" />
      {/* rounded crown cluster */}
      <ellipse cx={-26} cy={-22} rx={34} ry={24} fill={shade(p.foliage, -0.12)} />
      <ellipse cx={26} cy={-20} rx={32} ry={23} fill={shade(p.foliage, -0.06)} />
      <ellipse cx={0} cy={-40} rx={34} ry={24} fill={shade(p.foliage, 0.02)} />
      <ellipse cx={-8} cy={-14} rx={30} ry={18} fill={shade(p.foliage, 0.08)} />
      <ellipse cx={18} cy={-34} rx={20} ry={13} fill={shade(p.foliage, 0.14)} />
      {fronds.slice(0, 11).map((x, i) => {
        const drop = 34 + Math.abs(x) * 0.3;
        const left = x * 0.8;
        return (
          <g key={i}>
            <path
              d={`M ${left - 7} -12 Q ${x * 1.02 - 5} ${drop * 0.55} ${x * 0.96 - 3} ${drop} Q ${x * 0.96} ${drop + 6} ${x * 0.96 + 3} ${drop} Q ${x * 1.02 + 5} ${drop * 0.55} ${left + 7} -12 Z`}
              fill={i % 2 === 0 ? p.foliage : shade(p.foliage, 0.07)}
              opacity={0.94}
            />
            <path d={`M ${left} -12 Q ${x * 0.98} ${drop * 0.55} ${x * 0.96} ${drop}`} fill="none" stroke={withAlpha(shade(p.foliage, -0.28), 0.5)} strokeWidth={1} />
            {[0.3, 0.55, 0.8].map((t, k) => (
              <path key={k} d={`M ${x * 0.96 - 4} ${drop * t} l -4 3 M ${x * 0.96 + 4} ${drop * t} l 4 3`} stroke={shade(p.foliage, -0.15)} strokeWidth={1} strokeLinecap="round" />
            ))}
          </g>
        );
      })}
      <Grass p={p} x={-34} y={86} w={24} />
      <Grass p={p} x={34} y={84} w={22} />
    </g>
  );
};

const PalmTree: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={50} ry={8} opacity={0.14} />
    <path d="M -40 88 Q 40 84 54 76" fill="none" stroke={p.paperWarm} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    <path d="M -6 84 Q 2 30 18 -26" fill="none" stroke={p.paperDark} strokeWidth={13} strokeLinecap="round" />
    <path d="M -6 84 Q 2 30 18 -26" fill="none" stroke={withAlpha(shade(p.paperDark, 0.3), 0.4)} strokeWidth={4} strokeLinecap="round" />
    {Array.from({ length: 8 }, (_, i) => {
      const t = i / 8;
      const x = -5 + t * 23;
      const y = 82 - t * 106;
      return <line key={i} x1={x - 6} y1={y} x2={x + 6} y2={y - 3} stroke={withAlpha(shade(p.paperDark, -0.4), 0.5)} strokeWidth={1.4} />;
    })}
    {[-2.5, -1.9, -1.25, -0.6, 0.05, 0.7, 1.35].map((a, i) => (
      <Frond key={i} p={p} x={18} y={-28} len={56 + (i % 2) * 8} angle={a} fill={i % 2 === 0 ? p.foliage : shade(p.foliage, 0.08)} />
    ))}
    <circle cx={14} cy={-22} r={4.4} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
    <circle cx={22} cy={-20} r={4} fill={shade(p.paperDark, 0.12)} />
    <circle cx={18} cy={-16} r={3.4} fill={shade(p.paperDark, -0.08)} />
    <Grass p={p} x={-34} y={88} w={18} fill={p.foliage} />
  </g>
);

const BirchGrove: ObjectArt = ({ palette: p }) => {
  const trees = [
    { x: -34, h: 130, lean: -5 },
    { x: 2, h: 150, lean: 2 },
    { x: 36, h: 118, lean: 6 },
  ];
  return (
    <g>
      <Ground p={p} rx={62} ry={8} opacity={0.14} />
      {trees.map((t, i) => (
        <g key={i}>
          <path d={`M ${t.x - 5} 86 L ${t.x - 3 + t.lean} ${86 - t.h} L ${t.x + 3 + t.lean} ${86 - t.h} L ${t.x + 5} 86 Z`} fill={p.paperBase} stroke={withAlpha(shade(p.paperBase, -0.45), 0.45)} strokeWidth={0.8} />
          {Array.from({ length: 7 }, (_, k) => (
            <line key={k} x1={t.x - 4 + (k % 2) * 1.5} y1={80 - k * (t.h / 8)} x2={t.x + 4 - (k % 2) * 1.5} y2={80 - k * (t.h / 8)} stroke={p.inkPrimary} strokeWidth={1.6} opacity={0.7} />
          ))}
          <ellipse cx={t.x + t.lean} cy={86 - t.h - 6} rx={26} ry={20} fill={shade(p.foliage, i * 0.05)} opacity={0.9} />
          <ellipse cx={t.x + t.lean - 8} cy={86 - t.h - 12} rx={14} ry={10} fill={withAlpha(shade(p.foliage, 0.2), 0.7)} />
        </g>
      ))}
      <Grass p={p} x={-20} y={88} w={22} />
      <Grass p={p} x={22} y={86} w={20} />
    </g>
  );
};

const Mushroom: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={36} ry={6} opacity={0.16} />
    <path d="M -8 78 Q -10 44 -6 26 L 6 26 Q 10 44 8 78 Z" fill={p.paperBase} stroke={withAlpha(shade(p.paperBase, -0.45), 0.4)} strokeWidth={0.9} />
    <path d="M -12 44 Q 0 40 12 44 L 12 49 Q 0 45 -12 49 Z" fill={shade(p.paperBase, -0.12)} />
    <path d="M -44 30 Q -44 -12 0 -14 Q 44 -12 44 30 Q 24 38 0 38 Q -24 38 -44 30 Z" fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.45)} strokeWidth={1} />
    <path d="M -44 30 Q -24 38 0 38 Q 24 38 44 30 L 44 34 Q 24 42 0 42 Q -24 42 -44 34 Z" fill={shade(p.accentPrimary, -0.18)} />
    {[[-24, 12], [-6, 2], [16, 8], [30, 20], [-14, 24]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={4.6 - (i % 2)} ry={3.4} fill={p.paperBase} opacity={0.92} />
    ))}
    <ellipse cx={-14} cy={-4} rx={10} ry={5} fill={withAlpha(p.paperBase, 0.35)} />
    <Grass p={p} x={-26} y={80} w={20} />
    <Grass p={p} x={28} y={82} w={18} />
    <ellipse cx={22} cy={70} rx={7} ry={5} fill={p.accentPrimary} opacity={0.85} />
    <rect x={21} y={70} width={2} height={9} fill={p.paperBase} />
  </g>
);

const Fern: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={40} ry={6} opacity={0.14} />
    {[-1.15, -0.75, -0.35, 0.1, 0.55, 1.0].map((a, i) => (
      <Frond key={i} p={p} x={0} y={72} len={58 + (i % 3) * 10} angle={a - 1.57} fill={i % 2 === 0 ? p.foliage : shade(p.foliage, 0.1)} />
    ))}
    <path d="M 0 74 Q 2 56 -8 50 Q -18 44 -12 36 Q -6 30 2 36" fill="none" stroke={shade(p.foliage, 0.12)} strokeWidth={3} strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => (
      <Leaf key={i} p={p} x={-12 + i * 2} y={44 - i * 4} w={7} h={12} angle={-40 - i * 12} fill={shade(p.foliage, 0.06)} />
    ))}
    <Grass p={p} x={-20} y={82} w={16} />
    <Grass p={p} x={22} y={80} w={14} />
  </g>
);

const Sunflower: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={36} ry={6} opacity={0.14} />
    <path d="M 0 84 Q -4 40 2 0" fill="none" stroke={p.foliage} strokeWidth={5} strokeLinecap="round" />
    <Leaf p={p} x={-16} y={52} w={26} h={16} angle={-28} />
    <Leaf p={p} x={18} y={36} w={24} h={15} angle={26} />
    <Leaf p={p} x={-14} y={22} w={20} h={13} angle={-22} />
    <g>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <ellipse
            key={i}
            cx={2 + Math.cos(a) * 27}
            cy={-16 + Math.sin(a) * 27}
            rx={10}
            ry={5}
            transform={`rotate(${(a * 180) / Math.PI} ${2 + Math.cos(a) * 27} ${-16 + Math.sin(a) * 27})`}
            fill={i % 2 === 0 ? p.goldHighlight : shade(p.goldHighlight, 0.1)}
            stroke={withAlpha(shade(p.goldHighlight, -0.45), 0.35)}
            strokeWidth={0.6}
          />
        );
      })}
      <circle cx={2} cy={-16} r={17} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={1} />
      <circle cx={2} cy={-16} r={12} fill={shade(p.paperDark, 0.08)} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.3;
        return <circle key={i} cx={2 + Math.cos(a) * 7} cy={-16 + Math.sin(a) * 7} r={1.5} fill={p.inkPrimary} opacity={0.7} />;
      })}
    </g>
    <Grass p={p} x={-24} y={84} w={18} />
  </g>
);

const LotusFlower: ObjectArt = ({ palette: p }) => {
  const petal = (len: number, wid: number, deg: number, fill: string, key: number) => (
    <path
      key={key}
      d={`M 0 0 Q ${-wid} ${-len * 0.55} 0 ${-len} Q ${wid} ${-len * 0.55} 0 0 Z`}
      transform={`translate(0 18) rotate(${deg})`}
      fill={fill}
      stroke={withAlpha(shade(fill, -0.4), 0.45)}
      strokeWidth={0.7}
    />
  );
  return (
    <g>
      {/* pond */}
      <ellipse cx={0} cy={66} rx={76} ry={16} fill={p.water} opacity={0.85} />
      <ellipse cx={0} cy={64} rx={76} ry={14} fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.2} />
      {/* lily pads */}
      <path d="M -66 64 A 24 8 0 1 1 -18 64 L -42 60 Z" fill={p.foliage} opacity={0.9} />
      <path d="M 22 68 A 20 7 0 1 1 62 68 L 42 64 Z" fill={shade(p.foliage, 0.08)} opacity={0.85} />
      <path d="M -50 60 Q -42 54 -34 60" fill="none" stroke={withAlpha(shade(p.foliage, 0.3), 0.6)} strokeWidth={1} />
      {/* back petals */}
      {[-64, -43, -21, 0, 21, 43, 64].map((deg, i) => petal(40, 9, deg, shade(p.accentPrimary, i % 2 === 0 ? 0 : 0.12), i))}
      {/* mid petals */}
      {[-46, -23, 0, 23, 46].map((deg, i) => petal(31, 8, deg, shade(p.accentPrimary, i % 2 === 0 ? 0.2 : 0.28), 20 + i))}
      {/* front petals */}
      {[-28, 0, 28].map((deg, i) => petal(22, 7, deg, shade(p.accentPrimary, 0.36), 30 + i))}
      {/* center */}
      <circle cx={0} cy={12} r={7.5} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={0.8} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 4} cy={12 + Math.sin(a) * 4} r={1.2} fill={p.paperDark} />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <line key={i} x1={0} y1={12} x2={Math.cos(a) * 12} y2={12 + Math.sin(a) * 12} stroke={p.goldHighlight} strokeWidth={0.9} />;
      })}
      <ellipse cx={0} cy={74} rx={46} ry={6} fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1} />
    </g>
  );
};

const RoseBloom: React.FC<{ p: ArtProps['palette']; x: number; y: number; r: number; fill: string }> = ({ p, x, y, r, fill }) => (
  <g>
    {Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const cx = x + Math.cos(a) * r * 0.5;
      const cy = y + Math.sin(a) * r * 0.5;
      return (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={r * 0.5}
          ry={r * 0.42}
          transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`}
          fill={i % 2 === 0 ? fill : shade(fill, -0.07)}
          stroke={withAlpha(shade(fill, -0.4), 0.5)}
          strokeWidth={0.6}
        />
      );
    })}
    <circle cx={x} cy={y} r={r * 0.5} fill={shade(fill, -0.1)} />
    <path d={`M ${x - r * 0.3} ${y} a ${r * 0.3} ${r * 0.3} 0 1 1 ${r * 0.6} 0 a ${r * 0.2} ${r * 0.2} 0 1 1 ${-r * 0.4} 0`} fill="none" stroke={withAlpha(shade(fill, -0.45), 0.7)} strokeWidth={1.1} />
    <path d={`M ${x - r * 0.14} ${y - r * 0.06} a ${r * 0.14} ${r * 0.14} 0 1 1 ${r * 0.28} 0`} fill="none" stroke={withAlpha(shade(fill, -0.4), 0.6)} strokeWidth={0.9} />
  </g>
);

const RoseBush: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={58} ry={8} opacity={0.15} />
    <Bush p={p} x={0} y={36} w={100} h={78} />
    <path d="M -30 30 Q -34 10 -28 0 M 4 26 Q 6 6 2 -8 M 32 40 Q 40 24 34 10" fill="none" stroke={p.paperDark} strokeWidth={2} opacity={0.7} />
    <RoseBloom p={p} x={-28} y={2} r={16} fill={p.accentPrimary} />
    <RoseBloom p={p} x={2} y={-10} r={15} fill={shade(p.accentPrimary, 0.06)} />
    <RoseBloom p={p} x={32} y={12} r={14} fill={shade(p.accentPrimary, -0.04)} />
    <RoseBloom p={p} x={-8} y={26} r={12} fill={shade(p.accentPrimary, 0.1)} />
    <RoseBloom p={p} x={20} y={32} r={11} fill={p.accentPrimary} />
    <g>
      <path d="M -46 44 Q -48 34 -42 30 Q -36 34 -40 44 Z" fill={shade(p.accentPrimary, -0.08)} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.7} />
      <path d="M 44 46 Q 42 36 48 32 Q 54 36 50 46 Z" fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.7} />
    </g>
    {[[-46, 26, -30], [46, 30, 26], [-18, 48, -20], [38, 54, 18], [-42, 60, -10]].map(([x, y, a], i) => (
      <Leaf key={i} p={p} x={x} y={y} w={12} h={7} angle={a} fill={shade(p.foliage, i % 2 === 0 ? 0.04 : -0.06)} />
    ))}
    <Grass p={p} x={-40} y={84} w={20} />
    <Grass p={p} x={40} y={86} w={18} />
  </g>
);

const Cactus: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={44} ry={7} opacity={0.14} />
    <path d="M -46 86 Q 0 78 46 86 L 46 94 L -46 94 Z" fill={p.paperWarm} opacity={0.7} />
    <path d="M -12 84 Q -14 40 -12 4 Q -12 -10 0 -10 Q 12 -10 12 4 Q 14 40 12 84 Z" fill={p.foliage} stroke={shade(p.foliage, -0.45)} strokeWidth={1} />
    <path d="M -30 84 Q -34 54 -30 38 Q -30 30 -22 30 Q -14 30 -14 38 L -14 60" fill="none" stroke={p.foliage} strokeWidth={13} strokeLinecap="round" />
    <path d="M 30 84 Q 34 58 30 44 Q 30 36 22 36 Q 14 36 14 44 L 14 64" fill="none" stroke={p.foliage} strokeWidth={11} strokeLinecap="round" />
    <path d="M -3 78 L -3 2 M 4 78 L 4 2" stroke={withAlpha(shade(p.foliage, -0.3), 0.4)} strokeWidth={1.2} />
    {Array.from({ length: 14 }, (_, i) => (
      <g key={i} stroke={withAlpha(shade(p.foliage, 0.4), 0.7)} strokeWidth={0.8}>
        <line x1={-12 + (i % 3) * 8} y1={-4 + Math.floor(i / 3) * 18} x2={-17 + (i % 3) * 8} y2={-8 + Math.floor(i / 3) * 18} />
        <line x1={12 - (i % 3) * 8} y1={-4 + Math.floor(i / 3) * 18} x2={17 - (i % 3) * 8} y2={-8 + Math.floor(i / 3) * 18} />
      </g>
    ))}
    <Flower p={p} x={0} y={-14} r={9} petals={7} fill={p.accentPrimary} center={p.goldHighlight} />
    <Flower p={p} x={-30} y={26} r={6} petals={6} fill={p.goldHighlight} center={p.accentPrimary} />
    <Rock p={p} x={-36} y={80} w={14} h={8} fill={p.paperWarm} />
  </g>
);

const WheatSheaf: ObjectArt = ({ palette: p }) => {
  const stalks = Array.from({ length: 7 }, (_, i) => -30 + i * 10);
  return (
    <g>
      <Ground p={p} rx={42} ry={6} opacity={0.14} />
      {stalks.map((x, i) => (
        <g key={i}>
          <path d={`M ${x * 0.4} 84 Q ${x * 0.8} 30 ${x} -20`} fill="none" stroke={shade(p.goldHighlight, -0.12)} strokeWidth={2} />
          <ellipse cx={x} cy={-26} rx={4.6} ry={12} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.6} transform={`rotate(${x * 0.25} ${x} -26)`} />
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={x - 4} y1={-32 + k * 5} x2={x + 4} y2={-34 + k * 5} stroke={withAlpha(shade(p.goldHighlight, -0.4), 0.55)} strokeWidth={0.7} />
          ))}
        </g>
      ))}
      <rect x={-24} y={44} width={48} height={8} rx={2} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.45)} strokeWidth={0.8} />
      <path d="M -24 46 L -30 60 M 24 46 L 30 60" stroke={p.accentPrimary} strokeWidth={3} strokeLinecap="round" />
      <Grass p={p} x={-34} y={86} w={16} fill={shade(p.goldHighlight, -0.1)} />
      <Grass p={p} x={34} y={84} w={16} fill={shade(p.goldHighlight, -0.1)} />
    </g>
  );
};

const MountainPeak: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={92} ry={8} opacity={0.12} />
    <Mountain p={p} x={-42} y={18} w={96} h={104} fill={p.accentSecondary} />
    <Mountain p={p} x={34} y={26} w={82} h={88} fill={shade(p.accentSecondary, -0.1)} />
    <Mountain p={p} x={-4} y={-6} w={110} h={140} fill={p.accentSecondary} />
    <path d="M -4 -76 L -18 -40 L -4 -32 L 8 -48 Z" fill={p.paperBase} opacity={0.95} />
    <path d="M -42 -30 L -52 -2 L -38 4 Z" fill={p.paperBase} opacity={0.85} />
    <path d="M 34 -14 L 24 8 L 38 12 Z" fill={p.paperBase} opacity={0.85} />
    <path d="M -4 -76 L -4 62 M 34 -14 L 34 60 M -42 -30 L -42 62" stroke={withAlpha(shade(p.accentSecondary, -0.4), 0.3)} strokeWidth={1} />
    <Cloud p={p} x={-46} y={-52} w={44} h={18} />
    <Cloud p={p} x={50} y={-40} w={38} h={15} />
    <Grass p={p} x={-66} y={84} w={24} fill={shade(p.foliage, -0.05)} />
    <Grass p={p} x={62} y={82} w={22} fill={shade(p.foliage, -0.05)} />
  </g>
);

const Volcano: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={84} ry={8} opacity={0.14} />
    <Piece d={polyPath([[-82, 82], [-24, -30], [24, -30], [82, 82]])} fill={shade(p.paperDark, 0.15)} depth={5} />
    <path d="M -82 82 L -24 -30 L -8 -30 L -40 82 Z" fill={withAlpha(shade(p.paperDark, 0.35), 0.55)} />
    <path d="M -24 -30 Q 0 -20 24 -30 L 26 -24 Q 0 -12 -26 -24 Z" fill={p.inkPrimary} />
    <path d="M -14 -26 Q -6 6 4 30 Q 10 46 2 62 Q -2 72 4 82" fill="none" stroke={p.accentPrimary} strokeWidth={7} strokeLinecap="round" />
    <path d="M -14 -26 Q -6 6 4 30 Q 10 46 2 62" fill="none" stroke={shade(p.accentPrimary, 0.25)} strokeWidth={3} strokeLinecap="round" />
    <path d="M 12 -28 Q 22 0 34 22 Q 44 40 40 56" fill="none" stroke={p.accentPrimary} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <ellipse cx={0} cy={-32} rx={22} ry={5} fill={p.goldHighlight} opacity={0.7} />
    <SmokeCloud palette={p} x={0} y={-58} />
    <Rock p={p} x={-58} y={76} w={22} h={12} fill={shade(p.paperDark, 0.25)} />
    <Rock p={p} x={62} y={78} w={18} h={10} fill={shade(p.paperDark, 0.2)} />
  </g>
);

const SmokeCloud: React.FC<ArtProps & { x: number; y: number }> = ({ palette: p, x, y }) => (
  <g opacity={0.55} fill={shade(p.inkSecondary, 0.2)}>
    <ellipse cx={x} cy={y} rx={18} ry={12} />
    <ellipse cx={x + 12} cy={y - 12} rx={13} ry={9} />
    <ellipse cx={x - 12} cy={y - 14} rx={11} ry={8} />
    <ellipse cx={x + 3} cy={y - 26} rx={9} ry={7} />
  </g>
);

const Glacier: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={90} ry={8} opacity={0.12} />
    <Wave p={p} x={0} y={84} w={180} h={16} fill={p.water} />
    <Piece d={polyPath([[-86, 80], [-58, 20], [-30, -26], [4, -10], [34, -40], [72, 6], [86, 80]])} fill={p.skyTop} depth={5} />
    <path d="M -58 20 L -30 -26 L -12 30 L -40 80 Z" fill={shade(p.skyTop, 0.1)} opacity={0.8} />
    <path d="M 34 -40 L 72 6 L 52 80 L 18 40 Z" fill={shade(p.skyTop, -0.08)} opacity={0.8} />
    <path d="M -30 -26 L -24 10 L -14 24 M 34 -40 L 28 -6 L 40 18 M 4 -10 L 8 26" stroke={withAlpha(shade(p.skyTop, -0.5), 0.55)} strokeWidth={2} fill="none" />
    <path d="M -86 80 L 86 80" stroke={shade(p.skyTop, -0.2)} strokeWidth={3} />
    <path d="M -60 84 Q -40 76 -20 84 Q 0 92 20 84 Q 40 76 60 84" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={2} />
    <ellipse cx={-30} cy={88} rx={16} ry={3} fill={p.paperBase} opacity={0.6} />
    <Cloud p={p} x={-56} y={-52} w={40} h={16} />
    <Cloud p={p} x={48} y={-44} w={34} h={14} />
  </g>
);

const Waterfall: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={92} ry={8} opacity={0.12} />
    {/* cliff mass with a notch for the fall */}
    <Piece d={polyPath([[-92, 84], [-92, -44], [-66, -52], [-40, -34], [-30, -46], [-6, -50], [22, -46], [40, -30], [68, -44], [92, -36], [92, 84]])} fill={p.paperDark} depth={5} />
    <path d="M -92 -44 L -66 -52 L -40 -34 L -30 -40 L -30 84 L -92 84 Z" fill={shade(p.paperDark, 0.06)} opacity={0.45} />
    <path d="M 92 -36 L 68 -44 L 40 -30 L 38 84 L 92 84 Z" fill={shade(p.paperDark, -0.05)} opacity={0.45} />
    {/* strata */}
    <path d="M -92 8 H -34 M -92 32 H -30 M -88 56 H -26 M 36 2 H 92 M 34 26 H 88 M 38 50 H 92" stroke={withAlpha(shade(p.paperDark, 0.22), 0.45)} strokeWidth={2.6} />
    <path d="M -78 -30 H -40 M 44 -24 H 78" stroke={withAlpha(shade(p.paperDark, -0.3), 0.5)} strokeWidth={1.6} />
    {/* water channel */}
    <path d="M -30 -40 L -12 -44 L 22 -42 L 38 -28 L 20 84 L -12 84 Z" fill={p.water} />
    <path d="M -30 -40 L -12 -44 L 22 -42 L 38 -28" fill="none" stroke={withAlpha(shade(p.water, -0.3), 0.6)} strokeWidth={1.4} />
    <path d="M -26 -40 Q -18 20 -10 82 M -4 -42 Q 0 20 2 84 M 20 -40 Q 18 20 16 82 M 32 -32 Q 26 20 22 78" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={2.4} fill="none" />
    {/* foam and pool */}
    <ellipse cx={4} cy={82} rx={52} ry={11} fill={p.water} />
    <ellipse cx={4} cy={78} rx={48} ry={9} fill={withAlpha(p.paperBase, 0.4)} />
    {[[-20, 74], [-6, 70], [10, 72], [24, 78], [-30, 80], [34, 82]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={6} ry={3.4} fill={p.paperBase} opacity={0.85} />
    ))}
    {/* mist */}
    <g opacity={0.5} fill={p.paperBase}>
      <ellipse cx={4} cy={62} rx={26} ry={8} />
      <ellipse cx={-8} cy={54} rx={14} ry={6} />
      <ellipse cx={18} cy={50} rx={12} ry={5} />
    </g>
    {/* cracks */}
    <path d="M -74 -20 L -68 8 L -72 34 M 70 -8 L 66 18 L 74 44 M -46 -26 L -40 2" stroke={withAlpha(shade(p.paperDark, -0.4), 0.45)} strokeWidth={1.2} fill="none" />
    {/* vegetation */}
    <Grass p={p} x={-72} y={-44} w={22} fill={p.foliage} />
    <Grass p={p} x={64} y={-36} w={20} fill={p.foliage} />
    <Grass p={p} x={-30} y={-42} w={14} fill={p.foliage} />
    <Rock p={p} x={-54} y={82} w={22} h={11} fill={p.paperWarm} />
    <Rock p={p} x={58} y={84} w={18} h={9} fill={p.paperWarm} />
  </g>
);

const RiverBend: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={94} ry={8} opacity={0.1} />
    <path d="M -96 40 Q -40 24 0 44 Q 40 64 96 36 L 96 96 L -96 96 Z" fill={shade(p.foliage, 0.02)} opacity={0.45} />
    <path d="M -96 66 Q -46 40 -4 54 Q 34 66 96 50 L 96 78 Q 34 92 -4 80 Q -46 68 -96 90 Z" fill={p.water} />
    <path d="M -96 66 Q -46 40 -4 54 Q 34 66 96 50" fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={1.6} />
    <path d="M -80 74 Q -44 58 -8 66 Q 30 74 78 62" fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.2} />
    {[[-64, 40], [-30, 30], [30, 60], [62, 44], [82, 70]].map(([x, y], i) => (
      <g key={i}>
        <Trunk p={p} x={x} y={y - 10} w={5} h={20} fill={p.paperDark} />
        <ellipse cx={x} cy={y - 22} rx={11} ry={9} fill={shade(p.foliage, i % 2 === 0 ? 0 : 0.08)} />
      </g>
    ))}
    <Rock p={p} x={-14} y={72} w={12} h={6} fill={p.paperWarm} />
    <Rock p={p} x={40} y={82} w={14} h={6} fill={p.paperWarm} />
    <Grass p={p} x={-82} y={58} w={18} />
  </g>
);

const Lake: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={94} ry={8} opacity={0.1} />
    <ellipse cx={0} cy={46} rx={90} ry={36} fill={shade(p.foliage, 0.04)} opacity={0.5} />
    <ellipse cx={0} cy={50} rx={76} ry={28} fill={p.water} />
    <ellipse cx={0} cy={44} rx={76} ry={28} fill={withAlpha(p.skyTop, 0.35)} />
    {[-40, -14, 18, 44].map((x, i) => (
      <path key={i} d={`M ${x} ${44 + (i % 2) * 8} q 14 -4 28 0`} fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={1.4} />
    ))}
    <path d="M -90 40 Q -70 24 -50 30 Q -34 36 -22 26" fill="none" stroke={shade(p.foliage, -0.1)} strokeWidth={6} opacity={0.6} />
    <Mountain p={p} x={-34} y={-2} w={52} h={46} fill={p.accentSecondary} snow />
    <Mountain p={p} x={22} y={4} w={44} h={38} fill={shade(p.accentSecondary, -0.08)} snow />
    {[-56, -48, -40, 52, 60].map((x, i) => (
      <g key={i}>
        <line x1={x} y1={72} x2={x - 2} y2={52 - (i % 3) * 4} stroke={p.foliage} strokeWidth={1.6} />
        <ellipse cx={x - 2} cy={50 - (i % 3) * 4} rx={2.4} ry={5} fill={p.paperDark} />
      </g>
    ))}
    <Grass p={p} x={-84} y={66} w={18} />
    <Grass p={p} x={84} y={64} w={16} />
  </g>
);

const DesertDune: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={94} ry={8} opacity={0.1} />
    <circle cx={54} cy={-52} r={18} fill={p.goldHighlight} opacity={0.85} />
    <circle cx={54} cy={-52} r={26} fill={p.goldHighlight} opacity={0.18} />
    <path d="M -96 62 Q -40 20 16 44 Q 62 62 96 40 L 96 96 L -96 96 Z" fill={p.paperWarm} />
    <path d="M -96 76 Q -50 44 -4 62 Q 40 80 96 58 L 96 96 L -96 96 Z" fill={shade(p.paperWarm, -0.08)} />
    <path d="M -96 88 Q -30 66 24 80 Q 60 90 96 76 L 96 96 L -96 96 Z" fill={shade(p.paperWarm, -0.16)} />
    <path d="M -70 68 Q -40 54 -8 62 M -20 78 Q 12 68 40 76 M 30 88 Q 54 82 78 86" fill="none" stroke={withAlpha(shade(p.paperWarm, -0.4), 0.35)} strokeWidth={1.2} />
    <path d="M 0 62 Q 10 54 20 62 Q 12 66 0 62 Z" fill={shade(p.paperWarm, 0.1)} opacity={0.6} />
    <Grass p={p} x={-62} y={82} w={16} fill={p.goldHighlight} />
    <Rock p={p} x={64} y={84} w={16} h={8} fill={shade(p.paperWarm, -0.05)} />
  </g>
);

const SeaWave: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={90} ry={8} opacity={0.1} />
    <path d="M -96 84 L -96 30 Q -60 -22 -6 6 Q 36 28 62 2 Q 82 -18 96 -6 L 96 84 Z" fill={p.water} />
    <path d="M -96 30 Q -60 -22 -6 6 Q 36 28 62 2 Q 82 -18 96 -6 L 96 6 Q 78 -4 60 12 Q 32 40 -8 18 Q -58 -6 -96 42 Z" fill={shade(p.water, 0.16)} />
    <path d="M -92 26 Q -60 -18 -8 10 Q 34 30 60 6" fill="none" stroke={p.paperBase} strokeWidth={5} strokeLinecap="round" />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={-70 + i * 14} cy={10 + Math.sin(i) * 10} r={2.4 + (i % 3)} fill={p.paperBase} opacity={0.85} />
    ))}
    <path d="M -80 54 q 16 -8 32 0 q 16 8 32 0 q 16 -8 32 0" fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={2} />
    <path d="M -64 70 q 14 -6 28 0 q 14 6 28 0" fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.6} />
    <ellipse cx={-42} cy={80} rx={26} ry={5} fill={withAlpha(p.paperBase, 0.4)} />
    <ellipse cx={44} cy={84} rx={30} ry={5} fill={withAlpha(p.paperBase, 0.3)} />
  </g>
);

const Snowflake: ObjectArt = ({ palette: p }) => (
  <g>
    <circle cx={0} cy={0} r={52} fill={p.skyTop} opacity={0.16} />
    {Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      const ax = Math.cos(a);
      const ay = Math.sin(a);
      return (
        <g key={i}>
          <line x1={0} y1={0} x2={ax * 62} y2={ay * 62} stroke={p.accentSecondary} strokeWidth={3.4} strokeLinecap="round" />
          {[0.42, 0.66, 0.84].map((t, k) => {
            const bx = ax * 62 * t;
            const by = ay * 62 * t;
            const len = 18 - k * 4;
            const da = a + Math.PI / 3;
            const db = a - Math.PI / 3;
            return (
              <g key={k}>
                <line x1={bx} y1={by} x2={bx + Math.cos(da) * len} y2={by + Math.sin(da) * len} stroke={p.accentSecondary} strokeWidth={2.4} strokeLinecap="round" />
                <line x1={bx} y1={by} x2={bx + Math.cos(db) * len} y2={by + Math.sin(db) * len} stroke={p.accentSecondary} strokeWidth={2.4} strokeLinecap="round" />
              </g>
            );
          })}
          <circle cx={ax * 62} cy={ay * 62} r={3} fill={p.goldHighlight} />
        </g>
      );
    })}
    <circle cx={0} cy={0} r={7} fill={p.paperBase} stroke={p.accentSecondary} strokeWidth={2} />
    <circle cx={0} cy={0} r={3} fill={p.goldHighlight} />
  </g>
);

const Acorn: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={40} ry={6} opacity={0.14} />
    <Leaf p={p} x={26} y={-26} w={40} h={22} angle={28} />
    <path d="M 12 -34 Q 18 -46 12 -56" fill="none" stroke={p.paperDark} strokeWidth={2.4} strokeLinecap="round" />
    <path d="M -30 4 Q -30 52 0 56 Q 30 52 30 4 Z" fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={1} />
    <path d="M -18 10 Q -14 40 0 46" fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={3} strokeLinecap="round" />
    <path d="M -34 6 Q -34 -26 0 -28 Q 34 -26 34 6 Q 18 14 0 14 Q -18 14 -34 6 Z" fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={1} />
    {Array.from({ length: 5 }, (_, i) => (
      <path key={i} d={`M ${-26 + i * 13} -20 L ${-20 + i * 11} 8`} stroke={withAlpha(shade(p.paperDark, 0.3), 0.45)} strokeWidth={1.1} />
    ))}
    <path d="M -30 -2 Q 0 8 30 -2" fill="none" stroke={withAlpha(shade(p.paperDark, 0.4), 0.5)} strokeWidth={1.4} />
    <Grass p={p} x={-32} y={82} w={16} />
  </g>
);

const CoralReef: ObjectArt = ({ palette: p }) => (
  <g>
    <Ground p={p} rx={88} ry={8} opacity={0.1} />
    <ellipse cx={0} cy={86} rx={88} ry={12} fill={p.paperWarm} opacity={0.7} />
    <Wave p={p} x={0} y={62} w={176} h={26} fill={p.water} />
    {[[-52, 66], [-20, 72], [30, 68], [58, 74]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M ${x} ${y} L ${x - 6} ${y - 26} M ${x} ${y} L ${x + 4} ${y - 32} M ${x} ${y} L ${x + 12} ${y - 20} M ${x - 6} ${y - 26} L ${x - 14} ${y - 40} M ${x + 4} ${y - 32} L ${x + 2} ${y - 48}`} fill="none" stroke={i % 2 === 0 ? p.accentPrimary : shade(p.accentPrimary, 0.2)} strokeWidth={5} strokeLinecap="round" />
        <circle cx={x - 14} cy={y - 40} r={4} fill={shade(p.accentPrimary, 0.15)} />
        <circle cx={x + 2} cy={y - 48} r={4} fill={shade(p.accentPrimary, 0.1)} />
      </g>
    ))}
    <path d="M -6 80 Q -6 56 8 46 Q 22 38 20 56 Q 18 72 8 80 Z" fill={p.goldHighlight} opacity={0.85} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.8} />
    <path d="M 44 78 Q 44 58 54 50 Q 64 44 62 58 Q 60 70 54 78 Z" fill={p.accentSecondary} opacity={0.8} />
    {[[-34, 40], [40, 30], [62, 44]].map(([x, y], i) => (
      <g key={i}>
        <ellipse cx={x} cy={y} rx={7} ry={3.4} fill={p.goldHighlight} />
        <path d={`M ${x + 7} ${y} l 5 -4 l 0 8 Z`} fill={p.goldHighlight} />
        <circle cx={x - 2} cy={y - 1} r={0.9} fill={p.inkPrimary} />
      </g>
    ))}
    {[[-70, 50], [-58, 36], [-46, 24]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.4 - i * 0.4} fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={0.9} />
    ))}
  </g>
);

const DriftingCloud: ObjectArt = ({ palette: p }) => (
  <g>
    <circle cx={44} cy={-34} r={22} fill={p.goldHighlight} opacity={0.8} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <line key={i} x1={44 + Math.cos(a) * 28} y1={-34 + Math.sin(a) * 28} x2={44 + Math.cos(a) * 38} y2={-34 + Math.sin(a) * 38} stroke={p.goldHighlight} strokeWidth={2.4} strokeLinecap="round" opacity={0.5} />;
    })}
    <Cloud p={p} x={-34} y={6} w={86} h={38} />
    <Cloud p={p} x={18} y={-12} w={64} h={28} />
    <Cloud p={p} x={-46} y={-18} w={52} h={22} />
    <Cloud p={p} x={46} y={18} w={54} h={22} fill={shade(p.paperBase, -0.04)} />
    <path d="M -50 40 q 12 -6 24 0 q 12 6 24 0" fill="none" stroke={withAlpha(p.inkSecondary, 0.25)} strokeWidth={1.4} />
  </g>
);

const LightningBolt: ObjectArt = ({ palette: p }) => (
  <g>
    <Cloud p={p} x={-14} y={-40} w={96} h={40} fill={shade(p.paperBase, -0.12)} />
    <Cloud p={p} x={24} y={-52} w={66} h={30} fill={shade(p.paperBase, -0.06)} />
    <path d="M 8 -22 L -14 20 L 4 18 L -8 62 L 26 8 L 8 10 L 24 -22 Z" fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.45)} strokeWidth={1.2} />
    <path d="M 8 -22 L -6 8 L 6 6 L -2 40" fill="none" stroke={p.paperBase} strokeWidth={2} opacity={0.8} />
    <path d="M 8 -22 L -14 20 L 4 18 L -8 62 L 26 8 L 8 10 L 24 -22 Z" fill={p.goldHighlight} opacity={0.35} transform="scale(1.25)" transform-origin="6 20" />
    {Array.from({ length: 7 }, (_, i) => (
      <line key={i} x1={-40 + i * 14} y1={-18 - (i % 2) * 4} x2={-44 + i * 14} y2={-6} stroke={p.water} strokeWidth={1.8} strokeLinecap="round" opacity={0.6} />
    ))}
    <Ground p={p} rx={60} ry={7} opacity={0.12} />
    <Grass p={p} x={-40} y={88} w={22} />
    <Grass p={p} x={34} y={86} w={20} />
  </g>
);

const MoonCrescent: ObjectArt = ({ palette: p }) => (
  <g>
    <circle cx={0} cy={0} r={64} fill={p.goldHighlight} opacity={0.1} />
    <circle cx={0} cy={0} r={54} fill={p.goldHighlight} opacity={0.08} />
    <path d="M 18 -58 A 58 58 0 1 0 18 58 A 46 46 0 1 1 18 -58 Z" fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.42)} strokeWidth={1.2} />
    <path d="M 18 -58 A 46 46 0 1 1 18 58" fill="none" stroke={withAlpha(shade(p.goldHighlight, -0.25), 0.5)} strokeWidth={2.6} />
    <circle cx={-14} cy={-24} r={7} fill={shade(p.goldHighlight, -0.14)} opacity={0.8} />
    <circle cx={-22} cy={10} r={5} fill={shade(p.goldHighlight, -0.14)} opacity={0.8} />
    <circle cx={-6} cy={32} r={4} fill={shade(p.goldHighlight, -0.14)} opacity={0.8} />
    <circle cx={-30} cy={-4} r={3} fill={shade(p.goldHighlight, -0.16)} opacity={0.7} />
    {[[-52, -52, 4], [46, -34, 3], [52, 26, 4], [-44, 44, 3], [30, 58, 2.4], [-58, 20, 2.2]].map(([x, y, r], i) => (
      <StarShape key={i} p={p} x={x} y={y} r={r} fill={p.goldHighlight} />
    ))}
    <circle cx={-56} cy={-14} r={2} fill={p.goldHighlight} opacity={0.8} />
    <circle cx={-40} cy={-36} r={1.6} fill={p.goldHighlight} opacity={0.7} />
    <circle cx={40} cy={-8} r={1.4} fill={p.goldHighlight} opacity={0.6} />
  </g>
);

export const NATURE_ART: Record<string, ObjectArt> = {
  'oak-tree': OakTree,
  'pine-tree': PineTree,
  'willow-tree': WillowTree,
  'palm-tree': PalmTree,
  'birch-grove': BirchGrove,
  mushroom: Mushroom,
  fern: Fern,
  sunflower: Sunflower,
  'lotus-flower': LotusFlower,
  'rose-bush': RoseBush,
  cactus: Cactus,
  'wheat-sheaf': WheatSheaf,
  'mountain-peak': MountainPeak,
  volcano: Volcano,
  glacier: Glacier,
  waterfall: Waterfall,
  'river-bend': RiverBend,
  lake: Lake,
  'desert-dune': DesertDune,
  'sea-wave': SeaWave,
  snowflake: Snowflake,
  acorn: Acorn,
  'coral-reef': CoralReef,
  'drifting-cloud': DriftingCloud,
  'lightning-bolt': LightningBolt,
  'moon-crescent': MoonCrescent,
};
