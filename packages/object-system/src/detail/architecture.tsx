import React from 'react';
import {
  ArchRow,
  Awning,
  Barrel,
  BrickWall,
  Chimney,
  ClockDial,
  Column,
  ConeRoof,
  Crate,
  DomeRoof,
  Door,
  Funnel,
  GableRoof,
  Ground,
  HipRoof,
  Ladder,
  Lantern,
  PagodaRoof,
  Piece,
  Pipe,
  PlankLines,
  Rope,
  Rock,
  Smoke,
  SpokedWheel,
  StoneWall,
  ThatchRoof,
  Wave,
  Window,
  archPath,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
  type ArtProps,
  type ObjectArt,
} from './kit';

/* ------------------------------------------------------------------ */
/* Architecture — 24 detailed paper-craft buildings                    */
/* ------------------------------------------------------------------ */

const Lighthouse: ObjectArt = ({ palette: p }) => {
  const tower = p.paperBase;
  const band = p.accentPrimary;
  const bottom = 62;
  const top = -26;
  const wBottom = 54;
  const wTop = 30;
  const halfAt = (t: number) => (wBottom + (wTop - wBottom) * t) / 2;
  const yAt = (t: number) => bottom + (top - bottom) * t;
  const bands = [0.16, 0.42, 0.68].map((t0) => {
    const t1 = t0 + 0.14;
    const y0 = yAt(t0);
    const y1 = yAt(t1);
    return polyPath([
      [-halfAt(t0), y0],
      [halfAt(t0), y0],
      [halfAt(t1), y1],
      [-halfAt(t1), y1],
    ]);
  });
  return (
    <g>
      <Ground p={p} rx={54} ry={9} opacity={0.18} />
      <Rock p={p} x={-30} y={78} w={54} h={30} fill={p.paperWarm} />
      <Rock p={p} x={26} y={80} w={62} h={26} fill={shade(p.paperWarm, -0.1)} />
      <Piece
        d={polyPath([
          [-wBottom / 2, bottom],
          [-wTop / 2, top],
          [wTop / 2, top],
          [wBottom / 2, bottom],
        ])}
        fill={tower}
        depth={5}
      />
      {bands.map((d, i) => (
        <path key={i} d={d} fill={band} opacity={0.92} />
      ))}
      <path d={`M ${-halfAt(0) + 5} ${bottom} L ${-halfAt(1) + 4} ${top}`} stroke={withAlpha(shade(tower, -0.35), 0.3)} strokeWidth={2} />
      <Door p={p} x={0} y={56} w={13} h={20} arch fill={p.paperDark} panels={1} />
      <Window p={p} x={0} y={28} w={10} h={13} arch mullions={1} />
      <Window p={p} x={0} y={4} w={9} h={11} arch mullions={1} />
      <rect x={-23} y={-32} width={46} height={5.5} rx={1.5} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.7} />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={-20 + i * 6.6} y1={-32} x2={-20 + i * 6.6} y2={-38} stroke={p.paperDark} strokeWidth={1.2} />
      ))}
      <line x1={-21} y1={-38} x2={21} y2={-38} stroke={p.paperDark} strokeWidth={1.6} />
      <rect x={-14} y={-52} width={28} height={14} fill={p.goldHighlight} opacity={0.92} stroke={p.paperDark} strokeWidth={1.4} />
      <line x1={-4.6} y1={-52} x2={-4.6} y2={-38} stroke={p.paperDark} strokeWidth={0.9} />
      <line x1={4.6} y1={-52} x2={4.6} y2={-38} stroke={p.paperDark} strokeWidth={0.9} />
      <line x1={0} y1={-52} x2={0} y2={-38} stroke={p.paperDark} strokeWidth={0.9} />
      <ConeRoof p={p} x={0} y={-60} w={34} h={16} fill={p.paperDark} />
      <circle cx={0} cy={-70} r={2.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      <line x1={0} y1={-72} x2={0} y2={-78} stroke={p.paperDark} strokeWidth={1.2} />
      <path d={`M -14 -46 L -62 -62 L -62 -34 Z`} fill={p.goldHighlight} opacity={0.18} />
      <path d={`M 14 -46 L 62 -62 L 62 -34 Z`} fill={p.goldHighlight} opacity={0.18} />
    </g>
  );
};

const CoveredBridge: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const roof = p.accentPrimary;
  return (
    <g>
      <Ground p={p} rx={78} ry={8} opacity={0.16} />
      <Wave p={p} x={0} y={84} w={150} h={20} fill={p.water} />
      <StoneWall p={p} x={-74} y={62} w={26} h={44} fill={p.paperWarm} rows={4} />
      <StoneWall p={p} x={74} y={62} w={26} h={44} fill={p.paperWarm} rows={4} />
      <rect x={-78} y={40} width={156} height={9} rx={1.5} fill={wood} stroke={shade(wood, -0.4)} strokeWidth={0.8} />
      <rect x={-70} y={26} width={140} height={22} fill={p.paperWarm} stroke={withAlpha(shade(p.paperWarm, -0.5), 0.45)} strokeWidth={0.9} />
      <PlankLines p={p} x={0} y={37} w={140} h={20} step={5} fill={p.paperWarm} />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <rect x={-64 + i * 21} y={28} width={12} height={12} rx={5} fill={p.inkSecondary} opacity={0.75} />
        </g>
      ))}
      <GableRoof p={p} x={0} y={16} w={160} h={26} fill={roof} />
      <rect x={-82} y={26} width={164} height={3} fill={shade(roof, -0.4)} opacity={0.7} />
      <path d="M -70 40 L -70 74 M 70 40 L 70 74" stroke={wood} strokeWidth={3} opacity={0.7} />
      <path d="M -70 40 L 0 74 L 70 40" fill="none" stroke={wood} strokeWidth={2.4} opacity={0.55} />
      <path d="M -70 74 L 0 40 L 70 74" fill="none" stroke={wood} strokeWidth={2.4} opacity={0.55} />
    </g>
  );
};

const Windmill: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  const body = p.paperBase;
  return (
    <g>
      <Ground p={p} rx={62} ry={9} opacity={0.16} />
      <StoneWall p={p} x={0} y={66} w={92} h={30} fill={stone} rows={4} />
      <Piece
        d={polyPath([
          [-34, 54],
          [-22, -24],
          [22, -24],
          [34, 54],
        ])}
        fill={body}
        depth={5}
      />
      <PlankLines p={p} x={0} y={15} w={54} h={70} step={7} fill={body} />
      <Door p={p} x={0} y={48} w={14} h={20} arch fill={p.paperDark} panels={1} />
      <Window p={p} x={0} y={20} w={9} h={11} arch mullions={1} />
      <Window p={p} x={0} y={-4} w={8} h={9} arch mullions={1} />
      <DomeRoof p={p} x={0} y={-28} w={50} h={18} fill={p.paperDark} ribs={false} />
      <circle cx={0} cy={-40} r={3.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.7} />
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 0 -40)`}>
          <rect x={-2.6} y={-104} width={5.2} height={66} rx={1.4} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
          <rect x={-11} y={-102} width={22} height={44} fill={p.paperBase} opacity={0.94} stroke={withAlpha(shade(p.paperBase, -0.5), 0.5)} strokeWidth={0.8} />
          {Array.from({ length: 4 }, (_, i) => (
            <line key={i} x1={-11} y1={-94 + i * 10} x2={11} y2={-94 + i * 10} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.7} />
          ))}
          <line x1={0} y1={-102} x2={0} y2={-58} stroke={p.paperDark} strokeWidth={0.8} opacity={0.6} />
        </g>
      ))}
      <path d="M 26 40 L 56 74" stroke={p.paperDark} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M 34 42 L 54 66" stroke={p.paperDark} strokeWidth={2} opacity={0.6} />
    </g>
  );
};

const ClockTower: ObjectArt = ({ palette: p }) => {
  const brick = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={44} ry={8} opacity={0.18} />
      <BrickWall p={p} x={0} y={70} w={76} h={36} fill={brick} rows={5} />
      <BrickWall p={p} x={0} y={16} w={54} h={72} fill={shade(brick, 0.05)} rows={11} />
      <Door p={p} x={0} y={62} w={20} h={30} arch fill={p.paperDark} panels={2} />
      <Window p={p} x={-16} y={70} w={9} h={13} arch mullions={1} />
      <Window p={p} x={16} y={70} w={9} h={13} arch mullions={1} />
      <rect x={-32} y={-22} width={64} height={6} fill={shade(brick, -0.18)} stroke={withAlpha(shade(brick, -0.5), 0.45)} strokeWidth={0.7} />
      <BrickWall p={p} x={0} y={-40} w={62} h={30} fill={shade(brick, 0.08)} rows={4} />
      <ArchRow p={p} x={0} y={-40} w={46} h={20} bays={3} fill={shade(brick, 0.08)} recess={p.inkSecondary} />
      <ClockDial p={p} x={0} y={4} r={17} hands={[10, 2]} ring={p.paperDark} />
      <rect x={-38} y={-56} width={76} height={5} fill={shade(brick, -0.2)} stroke={withAlpha(shade(brick, -0.5), 0.45)} strokeWidth={0.6} />
      <Piece d={polyPath([[-38, -56], [0, -96], [38, -56]])} fill={p.paperDark} depth={4} />
      <path d="M 0 -96 L 0 -106" stroke={p.paperDark} strokeWidth={2} />
      <circle cx={0} cy={-107} r={2.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
      <path d="M -30 -58 L -30 -84" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.4} />
      <path d="M 30 -58 L 30 -84" stroke={withAlpha(p.paperBase, 0.2)} strokeWidth={1.4} />
    </g>
  );
};

const GothicCathedral: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={86} ry={9} opacity={0.16} />
      <rect x={-92} y={82} width={184} height={10} rx={2} fill={shade(stone, -0.18)} />
      <BrickWall p={p} x={0} y={40} w={120} h={86} fill={stone} rows={12} />
      <StoneWall p={p} x={-70} y={10} w={40} h={148} fill={shade(stone, 0.05)} rows={12} />
      <StoneWall p={p} x={70} y={10} w={40} h={148} fill={shade(stone, 0.05)} rows={12} />
      <Piece d={polyPath([[-92, -64], [-70, -108], [-48, -64]])} fill={p.paperDark} depth={4} />
      <Piece d={polyPath([[48, -64], [70, -108], [92, -64]])} fill={p.paperDark} depth={4} />
      <line x1={-70} y1={-108} x2={-70} y2={-116} stroke={p.paperDark} strokeWidth={1.8} />
      <line x1={70} y1={-108} x2={70} y2={-116} stroke={p.paperDark} strokeWidth={1.8} />
      <circle cx={0} cy={-30} r={19} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={1.2} />
      <circle cx={0} cy={-30} r={13} fill={p.skyTop} stroke={p.paperBase} strokeWidth={1.4} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={0} y1={-30} x2={Math.cos(a) * 13} y2={-30 + Math.sin(a) * 13} stroke={p.paperDark} strokeWidth={1} />;
      })}
      <path d={archPath(-17, 82, 34, 48)} fill={p.inkSecondary} stroke={p.paperDark} strokeWidth={1.6} />
      <path d={archPath(-13, 80, 26, 42)} fill={p.paperBase} opacity={0.25} />
      <line x1={0} y1={38} x2={0} y2={80} stroke={p.paperDark} strokeWidth={1.2} />
      {[-44, -24, 24, 44].map((x) => (
        <g key={x}>
          <path d={archPath(x - 5, 60, 10, 30)} fill={p.skyTop} stroke={p.paperDark} strokeWidth={1.1} />
          <line x1={x} y1={30} x2={x} y2={60} stroke={p.paperDark} strokeWidth={0.8} />
        </g>
      ))}
      {[-70, 70].map((x) => (
        <g key={x}>
          <path d={archPath(x - 6, -30, 12, 34)} fill={p.skyTop} stroke={p.paperDark} strokeWidth={1.1} />
          <line x1={x} y1={-64} x2={x} y2={-30} stroke={p.paperDark} strokeWidth={0.8} />
        </g>
      ))}
      <rect x={-92} y={-64} width={184} height={5} fill={shade(stone, -0.22)} />
    </g>
  );
};

const RomanColosseum: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  const facade = 'M -96 62 L -96 -8 Q -96 -50 0 -54 Q 96 -50 96 -8 L 96 62 Z';
  const rows = [
    { base: 56, count: 9, h: 22, w: 12.5 },
    { base: 28, count: 9, h: 18, w: 12.5 },
    { base: 2, count: 8, h: 15, w: 13 },
  ];
  return (
    <g>
      <Ground p={p} rx={96} ry={9} opacity={0.16} />
      <Piece d={facade} fill={stone} depth={5} />
      <path d="M -96 -8 Q -96 -50 0 -54 Q 96 -50 96 -8 L 96 4 Q 96 -40 0 -44 Q -96 -40 -96 4 Z" fill={shade(stone, 0.1)} opacity={0.75} />
      {rows.map((row, ri) => (
        <g key={ri}>
          <path d={`M -96 ${row.base + 4} L 96 ${row.base + 4}`} stroke={shade(stone, -0.22)} strokeWidth={3} opacity={0.5} />
          {Array.from({ length: row.count }, (_, i) => {
            const span = 178;
            const x = -89 + (i + 0.5) * (span / row.count);
            const top = row.base - row.h;
            return (
              <g key={i}>
                <path d={archPath(x - row.w / 2, row.base, row.w, row.h)} fill={p.inkSecondary} opacity={0.88} />
                <path d={archPath(x - row.w / 2 + 1.6, row.base - 1, row.w - 3.2, row.h - 2)} fill={p.inkPrimary} opacity={0.3} />
                <path d={archPath(x - row.w / 2, row.base, row.w, row.h)} fill="none" stroke={shade(stone, -0.35)} strokeWidth={1.5} />
                <rect x={x + row.w / 2 + 1} y={top + 2} width={2.4} height={row.h - 2} fill={shade(stone, 0.12)} />
                <rect x={x - row.w / 2 - 3.4} y={top + 2} width={2.4} height={row.h - 2} fill={shade(stone, 0.12)} />
              </g>
            );
          })}
        </g>
      ))}
      <path d="M -96 -8 Q -96 -50 0 -54 Q 96 -50 96 -8" fill="none" stroke={shade(stone, -0.12)} strokeWidth={5} opacity={0.65} />
      <path d="M -96 62 H 96" stroke={shade(stone, -0.3)} strokeWidth={2} opacity={0.6} />
      <rect x={-100} y={62} width={200} height={7} fill={shade(stone, -0.14)} />
      <rect x={-100} y={69} width={200} height={5} fill={shade(stone, -0.06)} />
      <path d="M -88 -46 L -82 -54 L -74 -48 L -70 -56 L -62 -50" fill="none" stroke={shade(stone, 0.16)} strokeWidth={2} opacity={0.8} />
      <path d="M 40 -50 L 48 -58 L 56 -52 L 64 -58" fill="none" stroke={shade(stone, 0.16)} strokeWidth={2} opacity={0.8} />
      <Rock p={p} x={-86} y={72} w={18} h={10} fill={shade(stone, 0.08)} />
      <Rock p={p} x={84} y={73} w={20} h={9} fill={shade(stone, 0.04)} />
    </g>
  );
};

const SuspensionBridge: ObjectArt = ({ palette: p }) => {
  const steel = p.paperDark;
  const deckY = 30;
  const towerTop = -58;
  const q = (p0: [number, number], p1: [number, number], p2: [number, number], t: number): [number, number] => {
    const u = 1 - t;
    return [
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ];
  };
  const spans: Array<[[number, number], [number, number], [number, number]]> = [
    [[-58, towerTop], [-29, 18], [0, 18]],
    [[0, 18], [29, 18], [58, towerTop]],
  ];
  return (
    <g>
      <Ground p={p} rx={96} ry={7} opacity={0.12} />
      <Wave p={p} x={0} y={88} w={190} h={18} fill={p.water} />
      <path d="M -96 74 Q -50 60 0 66 Q 52 72 96 62 L 96 78 L -96 78 Z" fill={shade(p.foliage, -0.05)} opacity={0.35} />
      {[-58, 58].map((tx) => (
        <g key={tx}>
          <Piece d={polyPath([[tx - 7, deckY + 4], [tx - 4, towerTop], [tx + 4, towerTop], [tx + 7, deckY + 4]])} fill={steel} depth={3} />
          <rect x={tx - 10} y={towerTop - 4} width={20} height={5} rx={1.5} fill={shade(steel, 0.12)} />
          <rect x={tx - 9} y={-34} width={18} height={4} fill={shade(steel, 0.08)} />
          <rect x={tx - 8} y={-10} width={16} height={4} fill={shade(steel, 0.08)} />
          <path d={`M ${tx - 5} ${deckY} L ${tx + 5} ${towerTop + 2}`} stroke={withAlpha(p.paperBase, 0.22)} strokeWidth={1.4} />
          <circle cx={tx} cy={towerTop - 6} r={2} fill={p.goldHighlight} />
        </g>
      ))}
      {spans.map((span, si) => (
        <g key={si}>
          {Array.from({ length: 7 }, (_, i) => {
            const t = (i + 0.6) / 7;
            const [hx, hy] = q(span[0], span[1], span[2], t);
            return <line key={i} x1={hx} y1={hy} x2={hx} y2={deckY - 2} stroke={withAlpha(steel, 0.6)} strokeWidth={1} />;
          })}
        </g>
      ))}
      <path d="M -96 24 Q -77 towerTop -58 towerTop Q -29 18 0 18 Q 29 18 58 towerTop Q 77 towerTop 96 24" fill="none" stroke={steel} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M -96 29 Q -77 -52 -58 -52 Q -29 24 0 24 Q 29 24 58 -52 Q 77 -52 96 29" fill="none" stroke={withAlpha(steel, 0.45)} strokeWidth={1.3} />
      {[-96, 96].map((ax) => (
        <rect key={ax} x={ax - 5} y={20} width={10} height={14} rx={2} fill={shade(p.paperWarm, -0.1)} stroke={shade(p.paperWarm, -0.45)} strokeWidth={0.7} />
      ))}
      <rect x={-96} y={deckY - 1} width={192} height={8} rx={1.5} fill={steel} stroke={shade(steel, -0.4)} strokeWidth={0.9} />
      {Array.from({ length: 25 }, (_, i) => (
        <line key={i} x1={-92 + i * 7.7} y1={deckY - 1} x2={-92 + i * 7.7} y2={deckY + 7} stroke={withAlpha(p.paperBase, 0.22)} strokeWidth={0.8} />
      ))}
      <line x1={-96} y1={deckY - 12} x2={96} y2={deckY - 12} stroke={withAlpha(steel, 0.8)} strokeWidth={1.2} />
      {Array.from({ length: 13 }, (_, i) => (
        <line key={i} x1={-92 + i * 15.4} y1={deckY - 12} x2={-92 + i * 15.4} y2={deckY - 1} stroke={withAlpha(steel, 0.55)} strokeWidth={0.9} />
      ))}
    </g>
  );
};

const Watermill: ObjectArt = ({ palette: p }) => {
  const wall = p.paperBase;
  return (
    <g>
      <Ground p={p} rx={86} ry={9} opacity={0.14} />
      <Wave p={p} x={30} y={82} w={130} h={22} fill={p.water} />
      <rect x={-64} y={30} width={96} height={62} fill={wall} stroke={withAlpha(shade(wall, -0.5), 0.45)} strokeWidth={0.9} />
      <PlankLines p={p} x={-16} y={61} w={96} h={62} step={8} fill={wall} />
      <GableRoof p={p} x={-16} y={16} w={112} h={30} fill={p.accentPrimary} />
      <Chimney p={p} x={-48} y={-4} w={14} h={34} fill={p.paperWarm} />
      <Smoke p={p} x={-48} y={-26} scale={0.8} opacity={0.4} />
      <Door p={p} x={-36} y={68} w={15} h={22} arch fill={p.paperDark} panels={1} />
      <Window p={p} x={-6} y={58} w={13} h={15} mullions={2} />
      <Window p={p} x={24} y={58} w={13} h={15} mullions={2} />
      <SpokedWheel p={p} x={58} y={62} r={40} spokes={10} rim={p.paperDark} tire={p.paperDark} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <rect
            key={i}
            x={58 + Math.cos(a) * 34 - 4}
            y={62 + Math.sin(a) * 34 - 6}
            width={8}
            height={12}
            rx={1}
            fill={p.paperWarm}
            stroke={shade(p.paperWarm, -0.45)}
            strokeWidth={0.6}
            transform={`rotate(${(a * 180) / Math.PI + 90} ${58 + Math.cos(a) * 34} ${62 + Math.sin(a) * 34})`}
          />
        );
      })}
      <rect x={20} y={34} width={10} height={18} fill={p.paperDark} opacity={0.8} />
      <path d="M 30 38 L 44 30 L 44 42 Z" fill={p.paperDark} opacity={0.5} />
    </g>
  );
};

const WaterTower: ObjectArt = ({ palette: p }) => {
  const steel = p.accentSecondary;
  return (
    <g>
      <Ground p={p} rx={52} ry={8} opacity={0.18} />
      <rect x={-40} y={74} width={80} height={10} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      {[-34, 34].map((x) => (
        <g key={x}>
          <path d={`M ${x} 76 L ${x * 0.62} -8`} stroke={steel} strokeWidth={4} strokeLinecap="round" />
          <path d={`M ${x * 0.62} -8 L ${x * 0.34} -30`} stroke={steel} strokeWidth={3.4} strokeLinecap="round" />
        </g>
      ))}
      {[0.2, 0.45, 0.7].map((t) => {
        const halfW = 34 - 34 * 0.38 * t;
        const y = 76 - 84 * t;
        return (
          <g key={t}>
            <line x1={-halfW} y1={y} x2={halfW} y2={y} stroke={withAlpha(steel, 0.8)} strokeWidth={1.6} />
            <line x1={-halfW} y1={y} x2={halfW} y2={y + 18} stroke={withAlpha(steel, 0.45)} strokeWidth={1} />
            <line x1={halfW} y1={y} x2={-halfW} y2={y + 18} stroke={withAlpha(steel, 0.45)} strokeWidth={1} />
          </g>
        );
      })}
      <rect x={-34} y={-62} width={68} height={34} rx={5} fill={steel} stroke={shade(steel, -0.5)} strokeWidth={1.2} />
      <rect x={-34} y={-62} width={68} height={34} rx={5} fill="none" stroke={withAlpha(shade(steel, 0.35), 0.4)} strokeWidth={0.9} />
      {[-50, -40, -30].map((y) => (
        <g key={y}>
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={-28 + i * 7} cy={y} r={1.1} fill={withAlpha(shade(steel, -0.55), 0.6)} />
          ))}
        </g>
      ))}
      <DomeRoof p={p} x={0} y={-70} w={72} h={16} fill={p.paperDark} ribs={false} />
      <Ladder p={p} x={40} y={-20} w={8} h={80} fill={p.paperWarm} rungs={9} />
      <Pipe p={p} points={[[0, -28], [0, 10], [30, 10], [30, 76]]} width={6} fill={p.accentSecondary} />
    </g>
  );
};

const GrainSilo: ObjectArt = ({ palette: p }) => {
  const bin = p.paperWarm;
  const bins = [
    { x: -44, w: 38, h: 116, tone: 0.06 },
    { x: 0, w: 44, h: 136, tone: 0 },
    { x: 44, w: 36, h: 106, tone: -0.05 },
  ];
  return (
    <g>
      <Ground p={p} rx={74} ry={9} opacity={0.16} />
      <rect x={-70} y={74} width={140} height={14} rx={2} fill={shade(p.paperWarm, -0.16)} />
      <rect x={-70} y={74} width={140} height={4} fill={shade(p.paperWarm, 0.08)} />
      {bins.map((b, i) => {
        const tone = shade(bin, b.tone);
        const top = 76 - b.h;
        return (
          <g key={i}>
            <rect x={b.x - b.w / 2} y={top} width={b.w} height={b.h} fill={tone} stroke={withAlpha(shade(tone, -0.5), 0.45)} strokeWidth={0.9} />
            <ellipse cx={b.x} cy={top} rx={b.w / 2} ry={b.w * 0.16} fill={shade(tone, 0.1)} stroke={withAlpha(shade(tone, -0.45), 0.4)} strokeWidth={0.9} />
            <DomeRoof p={p} x={b.x} y={top - b.w * 0.13} w={b.w} h={b.w * 0.3} fill={shade(bin, -0.08)} ribs={false} />
            {Array.from({ length: Math.round(b.h / 11) }, (_, r) => (
              <line
                key={r}
                x1={b.x - b.w / 2 + 1}
                y1={top + 9 + r * 11}
                x2={b.x + b.w / 2 - 1}
                y2={top + 9 + r * 11}
                stroke={withAlpha(shade(tone, -0.42), 0.34)}
                strokeWidth={0.8}
              />
            ))}
            <rect x={b.x + b.w / 2 - 6} y={top + 4} width={2} height={b.h - 6} fill={withAlpha(shade(tone, -0.4), 0.3)} />
            <rect x={b.x - b.w / 2 + 2} y={top + 4} width={2} height={b.h - 6} fill={withAlpha(shade(tone, 0.35), 0.35)} />
          </g>
        );
      })}
      <rect x={-58} y={-72} width={116} height={6} rx={1.5} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.45)} strokeWidth={0.7} />
      {[-46, -12, 12, 46].map((x) => (
        <rect key={x} x={x - 1.6} y={-72} width={3.2} height={8} fill={p.paperDark} opacity={0.55} />
      ))}
      <Pipe p={p} points={[[-58, -68], [-70, -68], [-70, 20]]} width={4.6} fill={p.accentSecondary} />
      <path d="M 6 -72 L 48 -48 L 48 -40 L 6 -64 Z" fill={p.accentSecondary} opacity={0.9} stroke={shade(p.accentSecondary, -0.45)} strokeWidth={0.7} />
      <Ladder p={p} x={16} y={-34} w={9} h={104} fill={p.paperBase} rungs={13} />
      <rect x={-64} y={48} width={30} height={28} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.45)} strokeWidth={0.9} />
      <path d="M -64 48 L -49 34 L -34 48 Z" fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.8} />
      <Window p={p} x={-49} y={58} w={11} h={10} mullions={1} />
      <Crate p={p} x={-50} y={70} w={18} h={12} fill={p.paperDark} />
    </g>
  );
};

const RailwayStation: ObjectArt = ({ palette: p }) => {
  const wall = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={96} ry={8} opacity={0.14} />
      <rect x={-94} y={74} width={188} height={12} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.35)} strokeWidth={0.8} />
      <BrickWall p={p} x={-38} y={36} w={74} h={76} fill={wall} rows={8} />
      <HipRoof p={p} x={-38} y={-6} w={86} h={30} fill={p.accentPrimary} ridge={0.5} />
      <ClockDial p={p} x={-38} y={10} r={13} hands={[9, 12]} />
      <Door p={p} x={-38} y={64} w={18} h={26} arch fill={p.paperDark} panels={2} />
      <Window p={p} x={-62} y={50} w={11} h={16} arch mullions={2} />
      <Window p={p} x={-14} y={50} w={11} h={16} arch mullions={2} />
      <rect x={-94} y={30} width={58} height={7} rx={1} fill={p.paperDark} />
      {[-88, -64].map((x) => (
        <Column key={x} p={p} x={x} y={54} w={6} h={46} fill={p.paperBase} />
      ))}
      <Awning p={p} x={-64} y={24} w={54} h={12} fill={p.accentPrimary} stripes={p.paperBase} />
      <rect x={30} y={40} width={64} height={6} rx={1} fill={p.paperDark} />
      {[38, 66, 88].map((x) => (
        <rect key={x} x={x} y={46} width={3.4} height={28} fill={p.paperDark} opacity={0.75} />
      ))}
      <Awning p={p} x={62} y={34} w={64} h={11} fill={p.accentSecondary} stripes={p.paperBase} />
      <rect x={-94} y={84} width={188} height={4} fill={p.inkSecondary} opacity={0.5} />
      <rect x={-94} y={88} width={188} height={3} fill={p.inkSecondary} opacity={0.3} />
    </g>
  );
};

const UniversityHall: ObjectArt = ({ palette: p }) => {
  const stone = p.paperBase;
  return (
    <g>
      <Ground p={p} rx={92} ry={9} opacity={0.15} />
      <rect x={-92} y={76} width={184} height={16} fill={shade(stone, -0.12)} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-92 + i * 4} y={76 + i * 5} width={184 - i * 8} height={5} fill={shade(stone, -0.04 - i * 0.04)} />
      ))}
      <BrickWall p={p} x={0} y={26} w={150} h={86} fill={stone} rows={10} />
      <Piece d={polyPath([[-92, -18], [0, -54], [92, -18]])} fill={p.paperWarm} depth={4} />
      <path d="M -80 -20 L 0 -50 L 80 -20 Z" fill="none" stroke={withAlpha(shade(p.paperWarm, -0.4), 0.5)} strokeWidth={1} />
      <DomeRoof p={p} x={0} y={-30} w={34} h={16} fill={p.accentSecondary} ribs />
      <rect x={-17} y={-18} width={34} height={5} fill={shade(p.paperWarm, -0.2)} />
      <circle cx={0} cy={-46} r={2} fill={p.goldHighlight} />
      {[-54, -30, -6, 18, 42].map((x) => (
        <Column key={x} p={p} x={x} y={48} w={11} h={54} fill={p.paperBase} />
      ))}
      <rect x={-64} y={20} width={112} height={6} fill={shade(stone, -0.1)} stroke={withAlpha(shade(stone, -0.45), 0.4)} strokeWidth={0.7} />
      <Door p={p} x={-6} y={70} w={22} h={30} arch fill={p.paperDark} panels={2} />
      <Window p={p} x={-40} y={44} w={10} h={16} arch mullions={1} />
      <Window p={p} x={28} y={44} w={10} h={16} arch mullions={1} />
      <Window p={p} x={-40} y={14} w={10} h={14} arch mullions={1} />
      <Window p={p} x={28} y={14} w={10} h={14} arch mullions={1} />
      <rect x={-92} y={-18} width={184} height={5} fill={shade(stone, -0.2)} />
    </g>
  );
};

const TownHall: ObjectArt = ({ palette: p }) => {
  const brick = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={84} ry={9} opacity={0.16} />
      <BrickWall p={p} x={0} y={40} w={140} h={70} fill={brick} rows={9} />
      <Piece d={polyPath([[-70, 6], [-70, -14], [-52, -14], [-52, -28], [-34, -28], [-34, -42], [0, -58], [34, -42], [34, -28], [52, -28], [52, -14], [70, -14], [70, 6]])} fill={shade(brick, 0.05)} depth={4} />
      <DomeRoof p={p} x={0} y={-62} w={26} h={14} fill={p.accentSecondary} />
      <rect x={-14} y={-52} width={28} height={6} fill={shade(brick, -0.15)} />
      <ClockDial p={p} x={0} y={-34} r={9} hands={[11, 1]} />
      <rect x={-70} y={4} width={140} height={5} fill={shade(brick, -0.2)} />
      {[-48, -24, 0, 24, 48].map((x) => (
        <Window key={x} p={p} x={x} y={30} w={13} h={18} arch mullions={2} />
      ))}
      <Door p={p} x={0} y={64} w={26} h={34} arch fill={p.paperDark} panels={2} />
      <Column p={p} x={-18} y={56} w={7} h={34} fill={p.paperBase} />
      <Column p={p} x={18} y={56} w={7} h={34} fill={p.paperBase} />
      <rect x={-70} y={72} width={140} height={6} fill={shade(brick, -0.12)} />
      <path d="M -66 78 H 66" stroke={withAlpha(shade(brick, -0.4), 0.4)} strokeWidth={1} />
    </g>
  );
};

const RopeBridge: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={96} ry={7} opacity={0.1} />
      <path d="M -96 88 Q -60 60 -20 66 Q 30 74 96 88 L 96 100 L -96 100 Z" fill={shade(p.foliage, -0.1)} opacity={0.5} />
      <path d="M -88 84 Q -60 40 -24 52 Q 20 66 88 84" fill="none" stroke={p.water} strokeWidth={10} opacity={0.5} />
      {[-86, 86].map((x) => (
        <g key={x}>
          <rect x={x - 4} y={-10} width={8} height={86} rx={2} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.7} />
          <rect x={x - 8} y={-14} width={16} height={6} rx={2} fill={shade(p.paperDark, 0.12)} />
        </g>
      ))}
      <Rope p={p} x1={-86} y1={-6} x2={86} y2={-6} sag={34} width={2.6} />
      <Rope p={p} x1={-86} y1={40} x2={86} y2={40} sag={34} width={2.6} />
      {Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const x = -82 + t * 164;
        const sag = Math.sin(t * Math.PI) * 34;
        return (
          <g key={i}>
            <line x1={x} y1={-6 + sag * 0.94} x2={x} y2={40 + sag * 0.94} stroke={withAlpha(p.paperDark, 0.6)} strokeWidth={1} />
            <rect x={x - 7} y={40 + sag * 0.94} width={14} height={4} rx={1} fill={wood} stroke={shade(wood, -0.45)} strokeWidth={0.5} />
          </g>
        );
      })}
    </g>
  );
};

const StoneAqueduct: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={98} ry={8} opacity={0.14} />
      <BrickWall p={p} x={0} y={22} w={192} h={92} fill={stone} rows={11} />
      <ArchRow p={p} x={0} y={44} w={168} h={48} bays={6} fill={stone} recess={p.inkSecondary} />
      <rect x={-96} y={-32} width={192} height={16} fill={shade(stone, 0.06)} stroke={withAlpha(shade(stone, -0.45), 0.4)} strokeWidth={0.9} />
      <ArchRow p={p} x={0} y={-8} w={140} h={22} bays={5} fill={shade(stone, 0.02)} recess={p.inkSecondary} />
      <rect x={-96} y={-40} width={192} height={8} rx={1} fill={shade(stone, -0.12)} />
      <rect x={-88} y={-38} width={176} height={4} fill={p.water} opacity={0.75} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={-88 + i * 22} y1={-38} x2={-88 + i * 22} y2={-34} stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={0.8} />
      ))}
      <rect x={-96} y={66} width={192} height={8} fill={shade(stone, -0.2)} />
      <rect x={-96} y={76} width={192} height={6} fill={shade(stone, -0.1)} />
    </g>
  );
};

const Pagoda: ObjectArt = ({ palette: p }) => {
  const wall = p.paperBase;
  const roof = p.accentPrimary;
  const tiers = [
    { y: 70, w: 94 },
    { y: 42, w: 82 },
    { y: 14, w: 70 },
    { y: -14, w: 56 },
    { y: -42, w: 42 },
  ];
  return (
    <g>
      <Ground p={p} rx={64} ry={8} opacity={0.16} />
      <rect x={-54} y={78} width={108} height={9} rx={2} fill={shade(wall, -0.14)} stroke={shade(wall, -0.4)} strokeWidth={0.7} />
      <rect x={-48} y={70} width={96} height={9} rx={1.5} fill={shade(wall, -0.06)} />
      {tiers.map((t, i) => (
        <g key={i}>
          <rect x={-t.w * 0.34} y={t.y - 24} width={t.w * 0.68} height={25} fill={wall} stroke={withAlpha(shade(wall, -0.45), 0.45)} strokeWidth={0.9} />
          <PlankLines p={p} x={0} y={t.y - 12} w={t.w * 0.68} h={24} step={6} fill={wall} />
          <rect x={-t.w * 0.4} y={t.y - 1} width={t.w * 0.8} height={3} fill={shade(wall, -0.2)} />
          <Door p={p} x={0} y={t.y - 5} w={9} h={13} arch fill={p.paperDark} panels={1} />
          <Window p={p} x={-t.w * 0.23} y={t.y - 13} w={6.5} h={8} mullions={1} />
          <Window p={p} x={t.w * 0.23} y={t.y - 13} w={6.5} h={8} mullions={1} />
          <PagodaRoof p={p} x={0} y={t.y - 34} w={t.w + 14} h={20} fill={i % 2 === 0 ? roof : shade(roof, -0.07)} />
          <path d={`M ${-(t.w + 14) / 2 + 6} ${t.y - 25} H ${(t.w + 14) / 2 - 6}`} stroke={withAlpha(shade(roof, -0.5), 0.4)} strokeWidth={1.2} />
        </g>
      ))}
      <line x1={0} y1={-78} x2={0} y2={-96} stroke={p.paperDark} strokeWidth={2.4} />
      {[-88, -92, -96].map((y, i) => (
        <ellipse key={y} cx={0} cy={y} rx={4 - i * 0.8} ry={1.6} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.5} />
      ))}
      <circle cx={0} cy={-100} r={3} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.6} />
    </g>
  );
};

const DomeObservatory: ObjectArt = ({ palette: p }) => {
  const wall = p.paperBase;
  return (
    <g>
      <Ground p={p} rx={62} ry={8} opacity={0.16} />
      <rect x={-52} y={62} width={104} height={26} rx={3} fill={shade(wall, -0.1)} stroke={withAlpha(shade(wall, -0.5), 0.4)} strokeWidth={0.9} />
      <BrickWall p={p} x={0} y={42} w={76} h={44} fill={wall} rows={6} />
      <Door p={p} x={0} y={54} w={18} h={26} arch fill={p.paperDark} panels={2} />
      <Window p={p} x={-24} y={36} w={10} h={13} arch mullions={1} />
      <Window p={p} x={24} y={36} w={10} h={13} arch mullions={1} />
      <rect x={-44} y={16} width={88} height={8} rx={2} fill={shade(wall, -0.15)} />
      <DomeRoof p={p} x={0} y={-6} w={88} h={44} fill={p.paperBase} ribs />
      <path d="M -8 -24 L 12 -50 L 20 -46 L 2 -18 Z" fill={p.inkSecondary} stroke={shade(p.inkSecondary, -0.4)} strokeWidth={0.8} />
      <rect x={12} y={-56} width={12} height={8} rx={2} fill={p.accentSecondary} transform="rotate(-24 18 -52)" />
      <path d="M -30 -6 Q 0 -46 30 -6" fill="none" stroke={withAlpha(shade(p.paperBase, -0.4), 0.45)} strokeWidth={1.2} />
      {[-44, -22, 0, 22, 44].map((x) => (
        <line key={x} x1={x} y1={-2} x2={x * 0.5} y2={-40} stroke={withAlpha(shade(p.paperBase, -0.35), 0.3)} strokeWidth={0.8} />
      ))}
    </g>
  );
};

const FortressGate: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={92} ry={9} opacity={0.16} />
      <StoneWall p={p} x={0} y={44} w={170} h={72} fill={stone} rows={8} />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={-82 + i * 16} y={4} width={9} height={10} fill={shade(stone, 0.05)} stroke={withAlpha(shade(stone, -0.45), 0.4)} strokeWidth={0.6} />
      ))}
      {[-70, 70].map((x) => (
        <g key={x}>
          <StoneWall p={p} x={x} y={26} w={40} h={108} fill={shade(stone, 0.06)} rows={12} />
          {[-1, 0, 1].map((k) => (
            <rect key={k} x={x - 14 + k * 14} y={-32} width={9} height={12} fill={shade(stone, 0.05)} stroke={withAlpha(shade(stone, -0.45), 0.4)} strokeWidth={0.6} />
          ))}
          <Window p={p} x={x} y={-4} w={9} h={14} arch mullions={1} />
        </g>
      ))}
      <path d={archPath(-26, 80, 52, 58)} fill={p.inkSecondary} stroke={p.paperDark} strokeWidth={2} />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={-26 + i * 8.6} y={26} width={3} height={54} fill={p.inkPrimary} opacity={0.7} />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <rect key={`c${i}`} x={-24} y={34 + i * 12} width={48} height={2.4} fill={p.inkPrimary} opacity={0.65} />
      ))}
      <path d="M -26 80 L 26 80" stroke={p.paperDark} strokeWidth={3} />
      <rect x={-92} y={-14} width={184} height={6} fill={shade(stone, -0.18)} />
    </g>
  );
};

const FactoryChimney: ObjectArt = ({ palette: p }) => {
  const brick = p.accentPrimary;
  return (
    <g>
      <Ground p={p} rx={72} ry={8} opacity={0.16} />
      <rect x={-72} y={56} width={144} height={38} rx={2} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <rect x={-72} y={46} width={144} height={12} fill={p.paperDark} opacity={0.85} />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={-64 + i * 22} y={58} width={13} height={13} rx={5} fill={p.inkSecondary} opacity={0.75} />
      ))}
      <BrickWall p={p} x={0} y={-6} w={40} h={116} fill={brick} rows={16} />
      {[0.15, 0.4, 0.65, 0.88].map((t) => (
        <rect key={t} x={-21} y={52 - 116 * t} width={42} height={4} fill={shade(brick, -0.25)} opacity={0.7} />
      ))}
      <rect x={-24} y={-68} width={48} height={9} rx={2} fill={shade(brick, -0.15)} stroke={shade(brick, -0.5)} strokeWidth={0.7} />
      <rect x={-17} y={-74} width={34} height={7} rx={2} fill={shade(brick, -0.25)} />
      <Smoke p={p} x={-6} y={-92} scale={1.2} opacity={0.42} />
      <Smoke p={p} x={10} y={-110} scale={0.9} opacity={0.3} />
      <Pipe p={p} points={[[40, 40], [56, 40], [56, 70]]} width={5} fill={p.accentSecondary} />
      <Window p={p} x={-46} y={48} w={11} h={9} mullions={1} />
      <Door p={p} x={30} y={62} w={14} h={20} fill={p.paperDark} panels={1} />
    </g>
  );
};

const ThatchedCottage: ObjectArt = ({ palette: p }) => {
  const wall = p.paperBase;
  return (
    <g>
      <Ground p={p} rx={80} ry={9} opacity={0.15} />
      <rect x={-64} y={52} width={128} height={42} fill={wall} stroke={withAlpha(shade(wall, -0.5), 0.4)} strokeWidth={0.9} />
      <StoneWall p={p} x={0} y={66} w={128} h={16} fill={shade(wall, -0.04)} rows={3} />
      <ThatchRoof p={p} x={0} y={22} w={150} h={46} fill={p.goldHighlight} />
      <Chimney p={p} x={38} y={-4} w={16} h={40} fill={p.accentPrimary} />
      <Smoke p={p} x={38} y={-30} scale={0.7} opacity={0.32} />
      <Door p={p} x={-18} y={66} w={17} h={26} arch fill={p.paperDark} panels={1} />
      <Window p={p} x={12} y={54} w={14} h={14} mullions={2} />
      <Window p={p} x={-46} y={54} w={13} h={14} mullions={2} />
      <rect x={-52} y={47} width={13} height={2} fill={p.foliage} opacity={0.7} />
      <FlowerBed palette={p} x={52} y={82} />
      <path d="M 44 84 L 44 60" stroke={p.paperDark} strokeWidth={1.4} />
      <circle cx={44} cy={58} r={4} fill={p.foliage} />
    </g>
  );
};

const FlowerBed: React.FC<ArtProps & { x: number; y: number }> = ({ palette: p, x, y }) => (
  <g>
    <ellipse cx={x} cy={y} rx={22} ry={5} fill={p.foliage} opacity={0.7} />
    {[-14, -6, 2, 10].map((dx, i) => (
      <g key={dx}>
        <line x1={x + dx} y1={y} x2={x + dx} y2={y - 9} stroke={p.foliage} strokeWidth={1.2} />
        <circle cx={x + dx} cy={y - 11} r={2.6} fill={i % 2 === 0 ? p.accentPrimary : p.goldHighlight} />
      </g>
    ))}
  </g>
);

const CableCarStation: ObjectArt = ({ palette: p }) => {
  const wall = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={78} ry={8} opacity={0.14} />
      <path d="M -80 88 L -50 40 L 80 40 L 80 88 Z" fill={p.foliage} opacity={0.35} />
      <rect x={-60} y={46} width={104} height={46} fill={wall} stroke={shade(wall, -0.4)} strokeWidth={0.9} />
      <PlankLines p={p} x={-8} y={69} w={104} h={46} step={7} fill={wall} />
      <GableRoof p={p} x={-8} y={20} w={124} h={32} fill={p.accentSecondary} />
      <rect x={-60} y={40} width={104} height={7} fill={p.paperDark} />
      <Door p={p} x={-34} y={64} w={16} h={22} arch fill={p.paperDark} panels={1} />
      <Window p={p} x={6} y={58} w={18} h={14} mullions={3} />
      <Window p={p} x={32} y={58} w={14} h={14} mullions={2} />
      <rect x={-70} y={30} width={44} height={5} rx={1} fill={p.paperDark} />
      <SpokedWheel p={p} x={-52} y={26} r={12} spokes={6} rim={p.paperDark} tire={p.paperDark} />
      <Rope p={p} x1={-52} y1={14} x2={96} y2={-58} sag={-6} width={2.4} />
      <Rope p={p} x1={-52} y1={-6} x2={96} y2={-78} sag={-6} width={2.4} />
      <rect x={-64} y={-10} width={30} height={22} rx={3} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.45)} strokeWidth={0.9} />
      <rect x={-60} y={-6} width={22} height={9} rx={2} fill={p.skyTop} />
      <path d="M -64 8 L -74 16 M -34 8 L -24 16" stroke={p.paperDark} strokeWidth={2} />
    </g>
  );
};

const CoalMineHeadframe: ObjectArt = ({ palette: p }) => {
  const steel = p.paperDark;
  return (
    <g>
      <Ground p={p} rx={72} ry={8} opacity={0.16} />
      <path d="M -72 88 Q -40 66 0 70 Q 46 74 72 88 L 72 100 L -72 100 Z" fill={shade(p.paperDark, 0.1)} opacity={0.4} />
      <path d="M -40 82 L -14 -64 M 40 82 L 14 -64" stroke={steel} strokeWidth={5} strokeLinecap="round" />
      <path d="M -28 82 L -8 -64 M 28 82 L 8 -64" stroke={withAlpha(steel, 0.7)} strokeWidth={3} strokeLinecap="round" />
      {[0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((t) => {
        const y = 82 - 146 * t;
        const halfW = 40 - 26 * t;
        return (
          <g key={t}>
            <line x1={-halfW} y1={y} x2={halfW} y2={y} stroke={withAlpha(steel, 0.75)} strokeWidth={1.6} />
            <line x1={-halfW} y1={y} x2={halfW} y2={y + 22} stroke={withAlpha(steel, 0.4)} strokeWidth={1} />
          </g>
        );
      })}
      <rect x={-24} y={-70} width={48} height={7} fill={steel} />
      <SpokedWheel p={p} x={0} y={-78} r={16} spokes={6} rim={p.paperDark} tire={p.paperDark} />
      <Rope p={p} x1={-8} y1={-78} x2={-8} y2={52} sag={0} width={1.6} />
      <Rope p={p} x1={8} y1={-78} x2={8} y2={52} sag={0} width={1.6} />
      <rect x={-12} y={46} width={24} height={18} rx={2} fill={p.paperWarm} stroke={p.paperDark} strokeWidth={1.2} />
      <rect x={-9} y={50} width={18} height={3} fill={p.accentPrimary} />
      <rect x={-52} y={54} width={36} height={30} fill={p.paperWarm} stroke={shade(p.paperWarm, -0.4)} strokeWidth={0.8} />
      <path d="M -52 54 L -34 38 L -16 54 Z" fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.8} />
      <Window p={p} x={-34} y={64} w={10} h={9} mullions={1} />
    </g>
  );
};

const ArtDecoSkyscraper: ObjectArt = ({ palette: p }) => {
  const wall = p.paperBase;
  const trim = p.goldHighlight;
  const tiers = [
    { y: 70, w: 92, h: 40 },
    { y: 30, w: 78, h: 40 },
    { y: -6, w: 64, h: 34 },
    { y: -38, w: 50, h: 30 },
    { y: -64, w: 36, h: 24 },
  ];
  return (
    <g>
      <Ground p={p} rx={62} ry={8} opacity={0.16} />
      <rect x={-56} y={78} width={112} height={14} fill={shade(wall, -0.1)} />
      {tiers.map((t, i) => (
        <g key={i}>
          <rect x={-t.w / 2} y={t.y - t.h} width={t.w} height={t.h} fill={i % 2 === 0 ? wall : shade(wall, 0.04)} stroke={withAlpha(shade(wall, -0.45), 0.45)} strokeWidth={0.9} />
          {Array.from({ length: Math.max(2, Math.round(t.w / 14)) }, (_, k) => (
            <line key={k} x1={-t.w / 2 + 6 + k * ((t.w - 12) / Math.max(1, Math.round(t.w / 14) - 1))} y1={t.y - t.h + 4} x2={-t.w / 2 + 6 + k * ((t.w - 12) / Math.max(1, Math.round(t.w / 14) - 1))} y2={t.y - 3} stroke={withAlpha(shade(wall, -0.35), 0.28)} strokeWidth={0.8} />
          ))}
          <rect x={-t.w / 2} y={t.y - 4} width={t.w} height={4} fill={trim} opacity={0.85} />
          <rect x={-t.w / 2} y={t.y - t.h} width={t.w} height={2.4} fill={trim} opacity={0.6} />
        </g>
      ))}
      <rect x={-26} y={-94} width={52} height={30} fill={shade(wall, 0.03)} stroke={withAlpha(shade(wall, -0.45), 0.45)} strokeWidth={0.9} />
      <path d="M 0 -94 L 0 -116" stroke={trim} strokeWidth={2.6} />
      <path d="M -10 -92 L 0 -104 L 10 -92 Z" fill={trim} />
      <Door p={p} x={0} y={72} w={22} h={24} arch fill={p.paperDark} panels={2} />
      <Window p={p} x={-26} y={66} w={9} h={13} arch mullions={1} />
      <Window p={p} x={26} y={66} w={9} h={13} arch mullions={1} />
      <rect x={-46} y={58} width={92} height={3} fill={trim} opacity={0.7} />
      <path d="M -56 78 H 56" stroke={trim} strokeWidth={1.6} opacity={0.6} />
    </g>
  );
};

const CoveredMarket: ObjectArt = ({ palette: p }) => {
  const stone = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={96} ry={8} opacity={0.14} />
      <BrickWall p={p} x={0} y={40} w={180} h={62} fill={stone} rows={7} />
      <ArchRow p={p} x={0} y={44} w={160} h={44} bays={5} fill={stone} recess={p.inkSecondary} />
      <GableRoof p={p} x={0} y={-4} w={196} h={34} fill={p.accentPrimary} />
      <rect x={-90} y={12} width={180} height={6} fill={shade(stone, -0.18)} />
      <Awning p={p} x={-58} y={40} w={48} h={12} fill={p.accentSecondary} stripes={p.paperBase} />
      <Awning p={p} x={0} y={40} w={48} h={12} fill={p.accentPrimary} stripes={p.paperBase} />
      <Awning p={p} x={58} y={40} w={48} h={12} fill={p.accentSecondary} stripes={p.paperBase} />
      {[-58, 0, 58].map((x) => (
        <g key={x}>
          <rect x={x - 16} y={52} width={32} height={12} rx={1} fill={p.paperDark} opacity={0.85} />
          <Crate p={p} x={x - 9} y={48} w={14} h={9} fill={p.goldHighlight} />
          <Barrel p={p} x={x + 9} y={47} w={12} h={12} fill={p.paperDark} />
        </g>
      ))}
      <rect x={-90} y={70} width={180} height={6} fill={shade(stone, -0.12)} />
      <path d="M -90 78 H 90" stroke={withAlpha(shade(stone, -0.4), 0.4)} strokeWidth={1} />
      <Lantern p={p} x={-58} y={26} w={9} h={13} />
      <Lantern p={p} x={58} y={26} w={9} h={13} />
    </g>
  );
};

export const ARCHITECTURE_ART: Record<string, ObjectArt> = {
  lighthouse: Lighthouse,
  'covered-bridge': CoveredBridge,
  windmill: Windmill,
  'clock-tower': ClockTower,
  'gothic-cathedral': GothicCathedral,
  'roman-colosseum': RomanColosseum,
  'suspension-bridge': SuspensionBridge,
  watermill: Watermill,
  'water-tower': WaterTower,
  'grain-silo': GrainSilo,
  'railway-station': RailwayStation,
  'university-hall': UniversityHall,
  'town-hall': TownHall,
  'rope-bridge': RopeBridge,
  'stone-aqueduct': StoneAqueduct,
  pagoda: Pagoda,
  'dome-observatory': DomeObservatory,
  'fortress-gate': FortressGate,
  'factory-chimney': FactoryChimney,
  'thatched-cottage': ThatchedCottage,
  'cable-car-station': CableCarStation,
  'coal-mine-headframe': CoalMineHeadframe,
  'art-deco-skyscraper': ArtDecoSkyscraper,
  'covered-market': CoveredMarket,
};

export { FlowerBed };
