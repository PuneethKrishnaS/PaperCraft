import React from 'react';
import {
  Awning,
  Ground,
  Lantern,
  Piece,
  StarShape,
  polyPath,
  rectPath,
  shade,
  withAlpha,
} from './kit';
import type { ObjectArt } from './kit';

/* ------------------------------------------------------------------ */
/* Signage — 12 hand-composed paper-craft signs                        */
/* ------------------------------------------------------------------ */

const DirectionSign: ObjectArt = ({ palette: p }) => {
  const board = p.accentPrimary;
  const board2 = p.accentSecondary;
  const post = p.paperDark;
  const bolt = p.goldHighlight;
  const upper = polyPath([
    [-72, -76],
    [46, -76],
    [76, -58],
    [46, -40],
    [-72, -40],
  ]);
  const upperInset = polyPath([
    [-66, -70],
    [42, -70],
    [66, -58],
    [42, -46],
    [-66, -46],
  ]);
  const lower = polyPath([
    [72, -12],
    [-46, -12],
    [-76, 8],
    [-46, 28],
    [72, 28],
  ]);
  const lowerInset = polyPath([
    [66, -6],
    [-42, -6],
    [-66, 8],
    [-42, 22],
    [66, 22],
  ]);
  return (
    <g>
      <Ground p={p} rx={58} ry={8} opacity={0.16} />
      <Piece d={rectPath(0, 84, 64, 12, 3)} fill={post} depth={3} />
      <rect x={-28} y={80} width={56} height={3} fill={withAlpha(p.paperBase, 0.25)} />
      {[-24, -8, 8, 24].map((x) => (
        <circle key={x} cx={x} cy={84} r={2.4} fill={bolt} stroke={shade(bolt, -0.5)} strokeWidth={0.5} />
      ))}
      <Piece d={rectPath(0, 2, 14, 164, 3)} fill={post} depth={4} />
      <rect x={-4.6} y={-74} width={3} height={150} fill={withAlpha(shade(post, 0.35), 0.55)} />
      <rect x={-12} y={-80} width={24} height={7} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.45)} strokeWidth={0.6} />
      <circle cx={0} cy={-87} r={5} fill={bolt} stroke={shade(bolt, -0.5)} strokeWidth={0.7} />

      <Piece d={upper} fill={board} depth={4} />
      <path d={upperInset} fill={withAlpha(p.paperBase, 0.22)} />
      <path d="M -66 -70 H 42 L 66 -58 L 42 -46 H -66" fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1} />
      {[18, 32, 46].map((x) => (
        <path
          key={x}
          d={`M ${x - 9} -69 L ${x + 3} -58 L ${x - 9} -47`}
          fill="none"
          stroke={p.paperBase}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.9}
        />
      ))}
      {[-9, 9].map((x) => (
        <g key={`ub${x}`}>
          <circle cx={x} cy={-70} r={2.4} fill={bolt} stroke={shade(bolt, -0.55)} strokeWidth={0.5} />
          <circle cx={x} cy={-46} r={2.4} fill={bolt} stroke={shade(bolt, -0.55)} strokeWidth={0.5} />
        </g>
      ))}

      <Piece d={lower} fill={board2} depth={4} />
      <path d={lowerInset} fill={withAlpha(p.paperBase, 0.2)} />
      <path d="M 66 -6 H -42 L -66 8 L -42 22 H 66" fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1} />
      {[-18, -32, -46].map((x) => (
        <path
          key={x}
          d={`M ${x + 9} -3 L ${x - 3} 8 L ${x + 9} 19`}
          fill="none"
          stroke={p.paperBase}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.9}
        />
      ))}
      {[-9, 9].map((x) => (
        <g key={`lb${x}`}>
          <circle cx={x} cy={-6} r={2.4} fill={bolt} stroke={shade(bolt, -0.55)} strokeWidth={0.5} />
          <circle cx={x} cy={22} r={2.4} fill={bolt} stroke={shade(bolt, -0.55)} strokeWidth={0.5} />
        </g>
      ))}
      <path d="M -7 -40 L -20 -32 L -7 -32 Z" fill={post} />
      <path d="M 7 28 L 20 20 L 7 20 Z" fill={post} />
    </g>
  );
};

const RailwaySign: ObjectArt = ({ palette: p }) => {
  const post = p.paperDark;
  const face = p.paperBase;
  const ring = p.accentPrimary;
  const gold = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={54} ry={8} opacity={0.16} />
      <Piece d={rectPath(0, 80, 62, 18, 4)} fill={p.paperWarm} depth={4} />
      <rect x={-26} y={74} width={52} height={3} fill={withAlpha(p.paperBase, 0.3)} />
      {[-20, 0, 20].map((x) => (
        <circle key={x} cx={x} cy={84} r={2.2} fill={gold} stroke={shade(gold, -0.5)} strokeWidth={0.5} />
      ))}
      <Piece d={rectPath(0, 39, 12, 90, 2)} fill={post} depth={3} />
      <rect x={-3.8} y={-4} width={2.6} height={82} fill={withAlpha(shade(post, 0.35), 0.5)} />
      <rect x={-11} y={-18} width={22} height={6} rx={2} fill={p.paperWarm} />
      <rect x={-52} y={-22} width={104} height={7} rx={3} fill={post} />
      <line x1={0} y1={4} x2={-40} y2={-18} stroke={post} strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={4} x2={40} y2={-18} stroke={post} strokeWidth={5} strokeLinecap="round" />
      <circle cx={-52} cy={-18} r={6} fill={post} stroke={shade(post, -0.4)} strokeWidth={0.6} />
      <circle cx={52} cy={-18} r={6} fill={post} stroke={shade(post, -0.4)} strokeWidth={0.6} />
      <circle cx={-52} cy={-18} r={2.2} fill={gold} />
      <circle cx={52} cy={-18} r={2.2} fill={gold} />

      <circle cx={3} cy={-45} r={42} fill={shade(ring, -0.55)} opacity={0.3} />
      <circle cx={0} cy={-48} r={42} fill={ring} stroke={shade(ring, -0.45)} strokeWidth={1.2} />
      <circle cx={0} cy={-48} r={36} fill={face} stroke={withAlpha(shade(face, -0.5), 0.4)} strokeWidth={0.8} />
      <circle cx={0} cy={-48} r={32.5} fill="none" stroke={ring} strokeWidth={2.6} />
      <path d="M -33 -62 Q -24 -76 -8 -80" fill="none" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={2.6} strokeLinecap="round" />
      {[-20, -10, 0, 10, 20].map((x) => (
        <rect key={x} x={x - 1.7} y={-64} width={3.4} height={24} rx={1} fill={p.accentSecondary} />
      ))}
      <rect x={-24} y={-61.5} width={48} height={3.6} rx={1.4} fill={post} />
      <rect x={-24} y={-45.5} width={48} height={3.6} rx={1.4} fill={post} />
      {[45, 135, 225, 315].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return <circle key={deg} cx={Math.cos(a) * 39} cy={-48 + Math.sin(a) * 39} r={2.2} fill={gold} stroke={shade(gold, -0.5)} strokeWidth={0.4} />;
      })}
      <line x1={0} y1={-90} x2={0} y2={-95} stroke={post} strokeWidth={2} />
      <circle cx={0} cy={-97} r={3} fill={gold} stroke={shade(gold, -0.5)} strokeWidth={0.5} />
    </g>
  );
};

const ShopAwningSign: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const trim = p.accentPrimary;
  return (
    <g>
      <Ground p={p} rx={62} ry={8} opacity={0.16} />
      <Piece d={rectPath(0, -60, 148, 26, 2)} fill={p.paperWarm} depth={4} />
      <rect x={-72} y={-68} width={144} height={3} fill={shade(p.paperWarm, -0.2)} />
      <rect x={-72} y={-50} width={144} height={3} fill={shade(p.paperWarm, -0.2)} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={-64 + i * 16} y1={-67} x2={-64 + i * 16} y2={-49} stroke={withAlpha(shade(p.paperWarm, -0.4), 0.25)} strokeWidth={0.7} />
      ))}
      {[-58, 58].map((x) => (
        <circle key={x} cx={x} cy={-60} r={2.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.5} />
      ))}
      <Awning p={p} x={0} y={-82} w={156} h={26} fill={trim} stripes={p.paperBase} />
      <rect x={-76} y={-70} width={152} height={3} fill={withAlpha(p.inkPrimary, 0.18)} />

      {[-34, 34].map((x) => (
        <g key={x}>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={x} cy={-44 + i * 7} rx={2.2} ry={3.4} fill="none" stroke={wood} strokeWidth={1.5} />
          ))}
          <circle cx={x} cy={-22} r={4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
        </g>
      ))}

      <Piece
        d={polyPath([
          [-48, -22],
          [48, -22],
          [48, 42],
          [0, 60],
          [-48, 42],
        ])}
        fill={p.paperBase}
        depth={5}
      />
      <path
        d={polyPath([
          [-41, -16],
          [41, -16],
          [41, 38],
          [0, 52],
          [-41, 38],
        ])}
        fill="none"
        stroke={trim}
        strokeWidth={2.4}
      />
      <circle cx={0} cy={2} r={20} fill={trim} stroke={shade(trim, -0.45)} strokeWidth={0.9} />
      <circle cx={0} cy={2} r={15} fill={withAlpha(p.paperBase, 0.18)} />
      <StarShape p={p} x={0} y={2} r={11} fill={p.goldHighlight} />
      {[-18, -6, 6, 18].map((x) => (
        <circle key={x} cx={x} cy={31} r={1.6} fill={p.accentSecondary} opacity={0.8} />
      ))}
      <rect x={-20} y={38} width={40} height={2.6} rx={1.2} fill={withAlpha(p.inkSecondary, 0.45)} />
      <path d="M -14 46 L 0 51 L 14 46" fill="none" stroke={p.accentSecondary} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

const MileMarker: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  const body = polyPath([
    [-34, 80],
    [-38, 34],
    [-33, -14],
    [-27, -48],
    [-16, -68],
    [-4, -76],
    [10, -75],
    [22, -66],
    [30, -44],
    [35, -8],
    [38, 38],
    [34, 80],
  ]);
  return (
    <g>
      <Ground p={p} rx={56} ry={9} opacity={0.17} />
      <Piece d={rectPath(0, 82, 82, 14, 3)} fill={shade(stone, -0.18)} depth={4} />
      <rect x={-32} y={77} width={64} height={3} fill={withAlpha(p.paperBase, 0.28)} />
      <Piece d={body} fill={stone} depth={5} />
      <path d="M -33 74 L -37 34 L -32 -14 L -26 -47 L -15 -66 L -4 -73 L -4 74 Z" fill={shade(stone, 0.09)} opacity={0.8} />
      <path d="M 30 -44 L 34 -8 L 37 38 L 33 74 L 12 74 L 12 -70 Z" fill={shade(stone, -0.1)} opacity={0.6} />
      <path d="M -16 -68 Q -4 -80 10 -75 Q 22 -68 30 -46 L 24 -50 Q 14 -70 2 -71 Q -8 -70 -22 -60 Z" fill={shade(stone, 0.12)} />
      <path
        d="M -26 70 L -30 30 L -25 -12 L -20 -42 L -10 -60 L 2 -64 L 14 -58 L 22 -40 L 27 -8 L 30 34 L 26 70"
        fill="none"
        stroke={withAlpha(shade(stone, -0.35), 0.5)}
        strokeWidth={1.4}
      />
      <rect x={-24} y={-14} width={48} height={38} rx={3} fill={shade(stone, -0.16)} stroke={withAlpha(shade(stone, -0.5), 0.6)} strokeWidth={1} />
      <rect x={-20} y={-10} width={40} height={30} rx={2} fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={0.8} />
      {[-12, -4, 4, 12].map((x) => (
        <rect key={x} x={x - 1.4} y={-6} width={2.8} height={22} rx={1} fill={withAlpha(p.paperBase, 0.55)} />
      ))}
      <path d="M 0 -34 L 9 -26 L 3 -26 L 3 -18 L -3 -18 L -3 -26 L -9 -26 Z" fill={withAlpha(p.paperBase, 0.6)} />
      <circle cx={0} cy={40} r={7} fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={2} />
      <path d="M -38 18 L -32 21 L -34 26 L -39 24 Z" fill={shade(stone, -0.3)} opacity={0.5} />
      <path d="M 34 -2 L 39 2 L 35 6 Z" fill={shade(stone, -0.3)} opacity={0.5} />
      <path d="M -30 -34 L -26 -28 L -32 -27 Z" fill={shade(stone, -0.28)} opacity={0.45} />
      <ellipse cx={-30} cy={78} rx={12} ry={4} fill={p.foliage} opacity={0.55} />
      <path d="M -40 80 q 3 -10 7 -1 q 2 -12 6 -2 q 3 -9 6 1" fill="none" stroke={p.foliage} strokeWidth={2} strokeLinecap="round" opacity={0.8} />
      <path d="M 24 80 q 2 -9 6 -1 q 2 -11 5 -2 q 3 -8 5 1" fill="none" stroke={p.foliage} strokeWidth={1.8} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

const NoticeBoard: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const cork = p.paperWarm;
  const sheets = [
    { x: -38, y: -20, w: 44, h: 52, r: -7, fill: p.paperBase },
    { x: 6, y: -14, w: 40, h: 46, r: 5, fill: shade(p.paperBase, 0.03) },
    { x: 32, y: 4, w: 36, h: 36, r: -3, fill: shade(p.paperBase, -0.04) },
  ];
  return (
    <g>
      <Ground p={p} rx={76} ry={9} opacity={0.16} />
      <Piece d={rectPath(-58, 56, 10, 56, 2)} fill={wood} depth={3} />
      <Piece d={rectPath(58, 56, 10, 56, 2)} fill={wood} depth={3} />
      <rect x={-72} y={82} width={28} height={7} rx={2} fill={shade(wood, 0.08)} />
      <rect x={44} y={82} width={28} height={7} rx={2} fill={shade(wood, 0.08)} />
      <Piece d={rectPath(0, -76, 172, 18, 3)} fill={p.accentPrimary} depth={4} />
      {[-40, 0, 40].map((x) => (
        <path key={x} d={`M ${x - 8} -80 L ${x} -72 L ${x + 8} -80`} fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={2} strokeLinecap="round" />
      ))}
      <Piece d={rectPath(0, -16, 168, 112, 5)} fill={wood} depth={5} />
      <rect x={-76} y={-68} width={152} height={96} rx={2} fill={cork} />
      {Array.from({ length: 60 }, (_, i) => {
        const x = -72 + ((i * 37) % 145);
        const y = -64 + ((i * 53) % 90);
        return <circle key={i} cx={x} cy={y} r={0.7 + ((i * 7) % 10) / 12} fill={withAlpha(shade(cork, -0.4), 0.32)} />;
      })}
      {sheets.map((s, i) => (
        <g key={i} transform={`rotate(${s.r} ${s.x} ${s.y})`}>
          <rect x={s.x - s.w / 2 + 2} y={s.y - s.h / 2 + 3} width={s.w} height={s.h} fill={withAlpha(p.inkPrimary, 0.18)} />
          <rect x={s.x - s.w / 2} y={s.y - s.h / 2} width={s.w} height={s.h} fill={s.fill} stroke={withAlpha(shade(s.fill, -0.5), 0.5)} strokeWidth={0.7} />
          <rect x={s.x - s.w / 2 + 6} y={s.y - s.h / 2 + 8} width={s.w * 0.5} height={2.6} fill={withAlpha(p.inkSecondary, 0.55)} />
          {[0, 1, 2, 3].map((l) => (
            <line
              key={l}
              x1={s.x - s.w / 2 + 6}
              y1={s.y - s.h / 2 + 16 + l * 6}
              x2={s.x + s.w / 2 - 6 - (l === 3 ? 6 : 0)}
              y2={s.y - s.h / 2 + 16 + l * 6}
              stroke={withAlpha(p.inkSecondary, 0.3)}
              strokeWidth={0.8}
            />
          ))}
          <circle cx={s.x} cy={s.y - s.h / 2 + 4} r={3} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
          <circle cx={s.x - 1} cy={s.y - s.h / 2 + 3} r={1} fill={withAlpha(p.paperBase, 0.7)} />
        </g>
      ))}
      {[
        [-74, -64],
        [74, -64],
        [-74, 30],
        [74, 30],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.5} />
      ))}
      <rect x={-80} y={36} width={160} height={7} rx={2} fill={shade(wood, -0.1)} />
      <g transform="rotate(6 52 20)">
        <rect x={42} y={12} width={22} height={16} rx={2} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.5)} strokeWidth={0.6} />
        <path d="M 46 20 L 52 20 M 46 24 L 58 24" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={1.4} />
      </g>
    </g>
  );
};

const RoadSignpost: ObjectArt = ({ palette: p }) => {
  const post = p.paperDark;
  const plates = [
    { y: -54, dir: 1, fill: p.accentPrimary, w: 120 },
    { y: -22, dir: -1, fill: p.paperBase, w: 112 },
    { y: 10, dir: 1, fill: p.accentSecondary, w: 104 },
  ];
  const platePath = (cy: number, dir: number, w: number) => {
    const left = -w / 2;
    const right = w / 2;
    const tip = 14;
    return dir === 1
      ? polyPath([
          [left, cy - 13],
          [right - tip, cy - 13],
          [right, cy],
          [right - tip, cy + 13],
          [left, cy + 13],
        ])
      : polyPath([
          [right, cy - 13],
          [left + tip, cy - 13],
          [left, cy],
          [left + tip, cy + 13],
          [right, cy + 13],
        ]);
  };
  return (
    <g>
      <Ground p={p} rx={52} ry={8} opacity={0.16} />
      <Piece d={polyPath([[-28, 84], [28, 84], [24, 72], [-24, 72]])} fill={p.paperWarm} depth={4} />
      <rect x={-30} y={70} width={60} height={5} rx={1.5} fill={shade(p.paperWarm, -0.15)} />
      <Piece d={rectPath(0, 4, 12, 148, 2)} fill={post} depth={4} />
      <rect x={-3.8} y={-68} width={2.6} height={140} fill={withAlpha(shade(post, 0.4), 0.5)} />
      <rect x={-9} y={-76} width={18} height={6} rx={2} fill={p.paperWarm} />
      <circle cx={0} cy={-83} r={6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.7} />
      <line x1={0} y1={-89} x2={0} y2={-95} stroke={post} strokeWidth={2} />
      <circle cx={0} cy={-96} r={2.2} fill={p.goldHighlight} />
      {plates.map((pl, i) => {
        const d = platePath(pl.y, pl.dir, pl.w);
        const barTone = i === 1 ? withAlpha(p.inkSecondary, 0.45) : withAlpha(p.paperBase, 0.55);
        const chevTone = i === 1 ? p.inkSecondary : p.paperBase;
        return (
          <g key={i}>
            <Piece d={d} fill={pl.fill} depth={3} />
            <path d={d} fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1} />
            <rect x={pl.dir === 1 ? -pl.w / 2 + 12 : -pl.w / 2 + 28} y={pl.y - 6} width={pl.w * 0.3} height={2.8} rx={1} fill={barTone} />
            <rect x={pl.dir === 1 ? -pl.w / 2 + 12 : -pl.w / 2 + 28} y={pl.y + 3} width={pl.w * 0.2} height={2.4} rx={1} fill={barTone} opacity={0.75} />
            <path
              d={
                pl.dir === 1
                  ? `M ${pl.w / 2 - 24} ${pl.y - 8} L ${pl.w / 2 - 14} ${pl.y} L ${pl.w / 2 - 24} ${pl.y + 8}`
                  : `M ${-pl.w / 2 + 24} ${pl.y - 8} L ${-pl.w / 2 + 14} ${pl.y} L ${-pl.w / 2 + 24} ${pl.y + 8}`
              }
              fill="none"
              stroke={chevTone}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={-9} cy={pl.y} r={2} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.4} />
            <circle cx={9} cy={pl.y} r={2} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.4} />
            <path d={`M -6 ${pl.y + 13} L -16 ${pl.y + 22} L -6 ${pl.y + 22} Z`} fill={post} opacity={0.85} />
          </g>
        );
      })}
    </g>
  );
};

const TheaterMarquee: ObjectArt = ({ palette: p }) => {
  const gold = p.goldHighlight;
  const bulb = (x: number, y: number, key: string) => (
    <g key={key}>
      <circle cx={x} cy={y} r={4.4} fill={withAlpha(gold, 0.25)} />
      <circle cx={x} cy={y} r={2.8} fill={gold} stroke={shade(gold, -0.5)} strokeWidth={0.5} />
      <circle cx={x - 1} cy={y - 1} r={0.9} fill={p.paperBase} />
    </g>
  );
  return (
    <g>
      <Ground p={p} rx={82} ry={9} opacity={0.16} />
      <Piece d={rectPath(0, 40, 176, 100, 4)} fill={p.paperDark} depth={5} />
      <rect x={-82} y={-8} width={164} height={4} fill={shade(p.paperDark, 0.12)} />
      <path d="M -44 82 L -44 30 Q -44 12 0 12 Q 44 12 44 30 L 44 82 Z" fill={p.inkPrimary} stroke={p.paperWarm} strokeWidth={3} />
      <path d="M -36 80 L -36 32 Q -36 20 0 20 Q 36 20 36 32 L 36 80 Z" fill={p.accentSecondary} opacity={0.45} />
      <path d="M -28 78 L -28 34 Q -28 26 0 26 Q 28 26 28 34 L 28 78 Z" fill={p.goldHighlight} opacity={0.22} />
      <line x1={0} y1={26} x2={0} y2={78} stroke={p.paperDark} strokeWidth={2.4} />
      <rect x={-28} y={46} width={56} height={3} fill={p.paperDark} opacity={0.6} />
      {[-14, 14].map((x) => (
        <circle key={x} cx={x} cy={66} r={2} fill={gold} />
      ))}
      <rect x={-46} y={80} width={92} height={6} rx={2} fill={p.paperWarm} />

      <Piece d={polyPath([[-88, -76], [88, -76], [80, -58], [-80, -58]])} fill={p.accentPrimary} depth={4} />
      <path d="M -88 -76 H 88" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.4} />
      <path d="M -88 -76 L -80 -58 M 88 -76 L 80 -58" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1} />
      <Piece d={rectPath(0, -34, 184, 48, 3)} fill={p.paperWarm} depth={5} />
      <rect x={-90} y={-55} width={180} height={4} fill={shade(p.paperWarm, -0.18)} />
      <rect x={-90} y={-17} width={180} height={4} fill={shade(p.paperWarm, -0.18)} />
      <path d="M -93 -55 L -80 -58 L -80 -12 L -93 -12 Z" fill={shade(p.accentPrimary, -0.2)} />
      <path d="M 93 -55 L 80 -58 L 80 -12 L 93 -12 Z" fill={shade(p.accentPrimary, -0.2)} />
      <rect x={-52} y={-48} width={104} height={28} rx={2} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.4)} strokeWidth={0.8} />
      <StarShape p={p} x={0} y={-37} r={9} fill={gold} />
      <rect x={-36} y={-27} width={30} height={2.4} rx={1} fill={withAlpha(p.paperBase, 0.7)} />
      <rect x={6} y={-27} width={30} height={2.4} rx={1} fill={withAlpha(p.paperBase, 0.7)} />
      {Array.from({ length: 11 }, (_, i) => bulb(-82 + i * 16.4, -52, `t${i}`))}
      {Array.from({ length: 11 }, (_, i) => bulb(-82 + i * 16.4, -16, `b${i}`))}
      <rect x={-80} y={-12} width={160} height={8} fill={shade(p.paperWarm, -0.22)} />
      {Array.from({ length: 9 }, (_, i) => bulb(-64 + i * 16, -8, `s${i}`))}
      <path d="M -72 2 Q -64 -8 -56 -12" fill="none" stroke={p.paperDark} strokeWidth={5} strokeLinecap="round" />
      <path d="M 72 2 Q 64 -8 56 -12" fill="none" stroke={p.paperDark} strokeWidth={5} strokeLinecap="round" />
      <circle cx={-72} cy={2} r={3.2} fill={gold} />
      <circle cx={72} cy={2} r={3.2} fill={gold} />
    </g>
  );
};

const StreetLampSign: ObjectArt = ({ palette: p }) => {
  const iron = p.paperDark;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={48} ry={8} opacity={0.17} />
      <ellipse cx={0} cy={82} rx={30} ry={7} fill={shade(iron, -0.15)} />
      <rect x={-26} y={74} width={52} height={9} rx={3} fill={shade(iron, 0.06)} stroke={shade(iron, -0.4)} strokeWidth={0.7} />
      <rect x={-19} y={66} width={38} height={9} rx={2.5} fill={iron} />
      <Piece d={polyPath([[-8, 68], [-5, -30], [5, -30], [8, 68]])} fill={iron} depth={4} />
      {[-3, 0, 3].map((x) => (
        <line key={x} x1={x * 0.7} y1={62} x2={x} y2={-26} stroke={withAlpha(shade(iron, 0.35), 0.4)} strokeWidth={1} />
      ))}
      <ellipse cx={0} cy={-30} rx={11} ry={4} fill={p.paperWarm} />
      <rect x={-9} y={-36} width={18} height={7} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.6} />
      <circle cx={0} cy={-44} r={5} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      <path d="M 0 -30 Q 26 -52 54 -48" fill="none" stroke={iron} strokeWidth={5} strokeLinecap="round" />
      <path d="M 0 -30 Q 26 -52 54 -48" fill="none" stroke={withAlpha(shade(iron, 0.4), 0.5)} strokeWidth={1.2} />
      <path d="M 8 -34 q 10 -10 18 -9" fill="none" stroke={iron} strokeWidth={2.5} opacity={0.7} />
      <circle cx={54} cy={-48} r={4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      <line x1={54} y1={-44} x2={54} y2={-40} stroke={iron} strokeWidth={1.6} />
      <ellipse cx={56} cy={-20} rx={26} ry={30} fill={brass} opacity={0.1} />
      <Lantern p={p} x={56} y={-20} w={26} h={38} lit />
      <path d="M -4 4 Q -30 0 -44 -6" fill="none" stroke={iron} strokeWidth={4} strokeLinecap="round" />
      <path d="M -4 4 Q -30 0 -44 -6" fill="none" stroke={withAlpha(shade(iron, 0.35), 0.5)} strokeWidth={1} />
      <circle cx={-44} cy={-6} r={3.4} fill={brass} />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={-44} cy={-1 + i * 6} rx={2} ry={3} fill="none" stroke={iron} strokeWidth={1.4} />
      ))}
      <Piece d={rectPath(-44, 32, 58, 40, 3)} fill={p.paperBase} depth={4} />
      <rect x={-69} y={16} width={50} height={32} rx={2} fill="none" stroke={p.accentPrimary} strokeWidth={2} />
      <rect x={-64} y={22} width={30} height={2.6} rx={1} fill={withAlpha(p.inkSecondary, 0.55)} />
      <rect x={-64} y={28} width={38} height={2.6} rx={1} fill={withAlpha(p.inkSecondary, 0.4)} />
      <rect x={-64} y={34} width={24} height={2.6} rx={1} fill={withAlpha(p.inkSecondary, 0.4)} />
      <path d="M -64 41 L -56 46 L -64 51" fill="none" stroke={p.accentSecondary} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-44} cy={12} r={2.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.5} />
      <circle cx={-68} cy={12} r={2.2} fill={brass} />
    </g>
  );
};

const WarningBeacon: ObjectArt = ({ palette: p }) => {
  const dark = p.inkPrimary;
  const amber = p.goldHighlight;
  const sign = p.accentPrimary;
  const ray = (deg: number, i: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return (
      <line
        key={i}
        x1={Math.cos(a) * 17}
        y1={-90 + Math.sin(a) * 17}
        x2={Math.cos(a) * 27}
        y2={-90 + Math.sin(a) * 27}
        stroke={amber}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.55}
      />
    );
  };
  return (
    <g>
      <Ground p={p} rx={54} ry={8} opacity={0.17} />
      <Piece d={polyPath([[-40, 84], [40, 84], [34, 68], [-34, 68]])} fill={p.paperDark} depth={4} />
      <rect x={-36} y={70} width={72} height={10} fill={amber} />
      {[-32, -20, -8, 4, 16, 28].map((x, i) => (
        <path key={i} d={polyPath([[x, 70], [x + 8, 70], [x + 2, 80], [x - 6, 80]])} fill={dark} opacity={0.85} />
      ))}
      <rect x={-40} y={83} width={80} height={4} fill={shade(p.paperDark, -0.2)} />
      <Piece d={rectPath(0, 30, 16, 78, 2)} fill={p.paperDark} depth={3} />
      <rect x={-11} y={-6} width={22} height={6} rx={2} fill={p.paperWarm} />
      <rect x={-11} y={54} width={22} height={6} rx={2} fill={p.paperWarm} />
      <Piece d={polyPath([[-54, -8], [54, -8], [0, -80]])} fill={sign} depth={4} />
      <path d={polyPath([[-45, -13], [45, -13], [0, -71]])} fill={p.paperBase} opacity={0.92} />
      <path d={polyPath([[-37, -16], [37, -16], [0, -64]])} fill={sign} opacity={0.9} />
      <rect x={-4} y={-54} width={8} height={24} rx={3} fill={p.paperBase} />
      <circle cx={0} cy={-24} r={4.6} fill={p.paperBase} />
      {[
        [-44, -10],
        [44, -10],
        [0, -73],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.4} fill={amber} stroke={shade(amber, -0.5)} strokeWidth={0.5} />
      ))}
      <circle cx={0} cy={-92} r={20} fill={amber} opacity={0.12} />
      <rect x={-13} y={-88} width={26} height={9} rx={2} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
      <path d="M -12 -88 Q -12 -99 0 -99 Q 12 -99 12 -88 Z" fill={amber} stroke={shade(amber, -0.45)} strokeWidth={0.8} />
      <ellipse cx={0} cy={-92} rx={7} ry={4} fill={withAlpha(p.paperBase, 0.6)} />
      {[-60, -30, 0, 30, 60].map((deg, i) => ray(deg, i))}
    </g>
  );
};

const PostalSign: ObjectArt = ({ palette: p }) => {
  const red = p.accentPrimary;
  const dark = p.paperDark;
  return (
    <g>
      <Ground p={p} rx={48} ry={8} opacity={0.17} />
      <Piece d={rectPath(0, 82, 80, 12, 3)} fill={dark} depth={4} />
      <rect x={-30} y={78} width={60} height={3} fill={withAlpha(p.paperBase, 0.2)} />
      <Piece d="M -32 78 L -32 -8 Q -32 -24 0 -24 Q 32 -24 32 -8 L 32 78 Z" fill={red} depth={5} />
      <path d="M -27 74 L -27 -8 Q -27 -19 0 -19 Q 27 -19 27 -8 L 27 74 Z" fill={shade(red, 0.05)} opacity={0.5} />
      <rect x={-30} y={8} width={60} height={5} fill={shade(red, -0.25)} />
      <rect x={-30} y={50} width={60} height={4} fill={shade(red, -0.25)} />
      <path d="M -34 -14 Q -34 -40 0 -40 Q 34 -40 34 -14 Z" fill={shade(red, -0.15)} stroke={shade(red, -0.45)} strokeWidth={1} />
      <path d="M -28 -16 Q -28 -34 0 -34 Q 28 -34 28 -16" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.4} />
      <rect x={-35} y={-17} width={70} height={6} rx={2} fill={dark} />
      <circle cx={0} cy={-46} r={4.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      <line x1={0} y1={-42} x2={0} y2={-38} stroke={dark} strokeWidth={1.6} />
      <rect x={-19} y={-2} width={38} height={6} rx={1.5} fill={p.inkPrimary} />
      <rect x={-23} y={-6} width={46} height={4} rx={1.5} fill={shade(red, -0.3)} />
      <rect x={-24} y={20} width={48} height={26} rx={2} fill={p.paperBase} stroke={shade(p.paperBase, -0.4)} strokeWidth={0.8} />
      <rect x={-20} y={24} width={40} height={18} rx={1} fill="none" stroke={p.accentSecondary} strokeWidth={1.2} />
      <rect x={-12} y={28} width={24} height={12} rx={1} fill={p.paperWarm} stroke={p.accentSecondary} strokeWidth={1} />
      <path d="M -12 28 L 0 35 L 12 28" fill="none" stroke={p.accentSecondary} strokeWidth={1.2} />
      <path d="M -12 40 L -2 34 M 12 40 L 2 34" fill="none" stroke={withAlpha(p.accentSecondary, 0.6)} strokeWidth={0.8} />
      <rect x={-16} y={58} width={32} height={12} rx={2} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      <rect x={-11} y={62} width={22} height={2} fill={withAlpha(p.inkSecondary, 0.5)} />
      <rect x={-8} y={66} width={16} height={2} fill={withAlpha(p.inkSecondary, 0.35)} />
      {[
        [-24, 14],
        [24, 14],
        [-24, 50],
        [24, 50],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.8} fill={dark} opacity={0.6} />
      ))}
    </g>
  );
};

const MarketPriceBoard: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const board = p.inkPrimary;
  return (
    <g>
      <Ground p={p} rx={64} ry={8} opacity={0.17} />
      <Piece d={rectPath(-30, 56, 9, 56, 2)} fill={shade(wood, -0.12)} depth={2} />
      <Piece d={rectPath(30, 56, 9, 56, 2)} fill={shade(wood, -0.12)} depth={2} />
      <Piece d={polyPath([[-56, 30], [-46, 30], [-38, 84], [-50, 84]])} fill={wood} depth={3} />
      <Piece d={polyPath([[56, 30], [46, 30], [38, 84], [50, 84]])} fill={wood} depth={3} />
      <rect x={-58} y={82} width={22} height={6} rx={2} fill={shade(wood, 0.08)} />
      <rect x={36} y={82} width={22} height={6} rx={2} fill={shade(wood, 0.08)} />
      <rect x={-40} y={54} width={80} height={6} rx={2} fill={wood} stroke={shade(wood, -0.4)} strokeWidth={0.6} />
      <Piece d={rectPath(0, -20, 128, 108, 3)} fill={wood} depth={5} />
      <rect x={-57} y={-64} width={114} height={88} rx={2} fill={board} />
      <rect x={-57} y={-64} width={114} height={88} rx={2} fill="none" stroke={withAlpha(p.paperBase, 0.15)} strokeWidth={1} />
      <rect x={-46} y={-54} width={46} height={4} rx={2} fill={withAlpha(p.paperBase, 0.85)} />
      {[
        [-42, 72],
        [-33, 54],
        [-24, 64],
        [-15, 40],
      ].map(([y, w], i) => (
        <line key={i} x1={-46} y1={y} x2={-46 + w} y2={y} stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={2.6} strokeLinecap="round" />
      ))}
      <circle cx={28} cy={-30} r={11} fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={2} />
      <path d="M -6 18 L 2 12 L 10 18" fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <g transform="rotate(-6 -30 10)">
        <rect x={-42} y={3} width={24} height={15} rx={2} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.5)} strokeWidth={0.6} />
        <path d="M -37 8 L -30 8 M -37 12 L -33 12" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={1.4} />
        <circle cx={-30} cy={4} r={2} fill={p.goldHighlight} />
      </g>
      <g transform="rotate(5 24 10)">
        <rect x={12} y={3} width={24} height={15} rx={2} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.5)} strokeWidth={0.6} />
        <path d="M 17 8 L 24 8 M 17 12 L 31 12" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={1.4} />
        <circle cx={24} cy={4} r={2} fill={p.goldHighlight} />
      </g>
      <Piece d={rectPath(0, -72, 136, 14, 3)} fill={p.accentPrimary} depth={4} />
      {[-58, 58].map((x) => (
        <circle key={x} cx={x} cy={-72} r={2.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.5} />
      ))}
    </g>
  );
};

const BoundaryPlaque: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={62} ry={9} opacity={0.17} />
      <Piece d={polyPath([[-50, 84], [-54, -36], [-46, -48], [46, -48], [54, -36], [50, 84]])} fill={stone} depth={5} />
      <path d="M -46 -44 L -50 -36 L -46 80 L -20 80 L -20 -44 Z" fill={shade(stone, 0.09)} opacity={0.7} />
      <path d="M 30 -44 L 46 -44 L 50 -36 L 46 80 L 30 80 Z" fill={shade(stone, -0.1)} opacity={0.6} />
      <rect x={-58} y={-52} width={116} height={12} rx={3} fill={shade(stone, 0.06)} stroke={shade(stone, -0.35)} strokeWidth={0.8} />
      <rect x={-52} y={-54} width={104} height={4} rx={2} fill={shade(stone, 0.16)} />
      {[8, 44, 72].map((y) => (
        <line key={y} x1={-48} y1={y} x2={48} y2={y} stroke={withAlpha(shade(stone, -0.4), 0.35)} strokeWidth={1} />
      ))}
      <rect x={-39} y={-24} width={84} height={62} rx={6} fill={withAlpha(p.inkPrimary, 0.22)} />
      <rect x={-42} y={-28} width={84} height={62} rx={6} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={1.2} />
      <rect x={-36} y={-22} width={72} height={50} rx={4} fill="none" stroke={shade(brass, -0.32)} strokeWidth={1.4} />
      <rect x={-32} y={-18} width={64} height={42} rx={3} fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={0.8} />
      <circle cx={0} cy={-2} r={16} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.45)} strokeWidth={1} />
      <circle cx={0} cy={-2} r={12} fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1} />
      <StarShape p={p} x={0} y={-2} r={8} fill={p.paperBase} />
      <rect x={-22} y={16} width={44} height={2.4} rx={1} fill={withAlpha(p.inkSecondary, 0.55)} />
      <rect x={-14} y={21} width={28} height={2} rx={1} fill={withAlpha(p.inkSecondary, 0.4)} />
      {[
        [-35, -21],
        [35, -21],
        [-35, 27],
        [35, 27],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={3.2} fill={shade(brass, -0.18)} stroke={shade(brass, -0.55)} strokeWidth={0.6} />
          <line x1={x - 1.6} y1={y} x2={x + 1.6} y2={y} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
        </g>
      ))}
      <ellipse cx={-38} cy={82} rx={16} ry={5} fill={p.foliage} opacity={0.5} />
      <path d="M -48 80 q 3 -10 7 -1 q 2 -12 6 -2 q 3 -9 6 1" fill="none" stroke={p.foliage} strokeWidth={2} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

export const SIGNAGE_ART: Record<string, ObjectArt> = {
  'direction-sign': DirectionSign,
  'railway-sign': RailwaySign,
  'shop-awning-sign': ShopAwningSign,
  'mile-marker': MileMarker,
  'notice-board': NoticeBoard,
  'road-signpost': RoadSignpost,
  'theater-marquee': TheaterMarquee,
  'street-lamp-sign': StreetLampSign,
  'warning-beacon': WarningBeacon,
  'postal-sign': PostalSign,
  'market-price-board': MarketPriceBoard,
  'boundary-plaque': BoundaryPlaque,
};
