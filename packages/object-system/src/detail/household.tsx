import React from 'react';
import {
  ClockDial,
  Ground,
  Piece,
  archPath,
  mix,
  polyPath,
  rectPath,
  shade,
  withAlpha,
} from './kit';
import type { ObjectArt } from './kit';

/* ------------------------------------------------------------------ */
/* Household — 19 hand-composed paper-craft objects                    */
/* ------------------------------------------------------------------ */

const Lantern: ObjectArt = ({ palette: p }) => {
  const frame = p.paperDark;
  const brass = p.goldHighlight;
  const glass = mix(p.goldHighlight, p.paperBase, 0.55);
  return (
    <g>
      <Ground p={p} rx={32} ry={7} opacity={0.18} />
      {/* bail handle */}
      <path d="M -23 -66 Q 0 -98 23 -66" fill="none" stroke={shade(frame, -0.25)} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M -23 -66 Q 0 -98 23 -66" fill="none" stroke={withAlpha(shade(brass, 0.25), 0.7)} strokeWidth={1.1} strokeLinecap="round" />
      <circle cx={-23} cy={-66} r={3.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <circle cx={23} cy={-66} r={3.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      {/* vented cap */}
      <Piece d={polyPath([[-13, -76], [13, -76], [31, -52], [-31, -52]])} fill={frame} depth={3} />
      <rect x={-15} y={-80} width={30} height={5} rx={2} fill={shade(frame, 0.12)} stroke={shade(frame, -0.4)} strokeWidth={0.6} />
      {[-16, 0, 16].map((x) => (
        <path key={x} d={`M ${x} -58 L ${x + (x > 0 ? -2 : 2)} -68`} stroke={withAlpha(p.inkPrimary, 0.55)} strokeWidth={2.2} strokeLinecap="round" />
      ))}
      <rect x={-33} y={-54} width={66} height={6} rx={2} fill={brass} stroke={shade(brass, -0.45)} strokeWidth={0.7} />
      {/* glass chamber */}
      <Piece d={rectPath(0, -17, 52, 62, 6)} fill={glass} depth={2} edge={withAlpha(frame, 0.75)} edgeWidth={1.2} />
      <ellipse cx={0} cy={-4} rx={17} ry={22} fill={p.goldHighlight} opacity={0.28} />
      <ellipse cx={0} cy={-2} rx={9} ry={14} fill={p.goldHighlight} opacity={0.35} />
      {/* flame */}
      <path d="M 0 6 Q 7 -4 3 -14 Q 1 -19 0 -22 Q -2 -16 -5 -10 Q -8 -1 0 6 Z" fill={p.accentPrimary} />
      <path d="M 0 3 Q 3 -3 1 -10 Q -1 -5 -2 0 Z" fill={p.paperBase} opacity={0.9} />
      {/* guard wires */}
      {[-17, 0, 17].map((x) => (
        <line key={x} x1={x} y1={-47} x2={x} y2={13} stroke={frame} strokeWidth={x === 0 ? 1.6 : 1.2} />
      ))}
      <line x1={-24} y1={-32} x2={24} y2={-32} stroke={withAlpha(frame, 0.55)} strokeWidth={0.9} />
      <path d="M -21 -42 Q -23 -14 -20 10" fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={3.2} strokeLinecap="round" />
      {/* lower frame + fuel font */}
      <rect x={-31} y={13} width={62} height={7} rx={2} fill={brass} stroke={shade(brass, -0.45)} strokeWidth={0.7} />
      <Piece d={polyPath([[-27, 20], [27, 20], [23, 47], [-23, 47]])} fill={frame} depth={3} />
      <rect x={-24} y={29} width={48} height={3} fill={withAlpha(brass, 0.85)} />
      <circle cx={24} cy={40} r={4.4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <line x1={24} y1={36} x2={24} y2={30} stroke={shade(brass, -0.5)} strokeWidth={1.2} />
      <rect x={-27} y={46} width={54} height={7} rx={2.5} fill={shade(frame, 0.1)} stroke={shade(frame, -0.4)} strokeWidth={0.7} />
      <rect x={-20} y={52} width={40} height={4} rx={1.5} fill={shade(frame, -0.15)} />
    </g>
  );
};

const OilLamp: ObjectArt = ({ palette: p }) => {
  const brass = p.goldHighlight;
  const glass = mix(p.skyTop, p.paperBase, 0.45);
  return (
    <g>
      <Ground p={p} rx={36} ry={7} opacity={0.18} />
      {/* glass chimney */}
      <Piece
        d="M -9 -86 Q -9 -72 -22 -58 Q -31 -45 -27 -30 L -11 -18 L 11 -18 L 27 -30 Q 31 -45 22 -58 Q 9 -72 9 -86 Z"
        fill={glass}
        depth={2}
        edge={withAlpha(p.paperDark, 0.55)}
        edgeWidth={1.1}
      />
      <ellipse cx={0} cy={-46} rx={17} ry={24} fill={p.goldHighlight} opacity={0.22} />
      <path d="M -16 -62 Q -20 -46 -17 -30" fill="none" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={2.6} strokeLinecap="round" />
      <rect x={-10} y={-88} width={20} height={3.4} rx={1.4} fill={shade(glass, -0.2)} stroke={withAlpha(p.paperDark, 0.4)} strokeWidth={0.5} />
      {/* flame */}
      <path d="M 0 -30 Q 8 -42 4 -54 Q 2 -61 0 -65 Q -3 -57 -5 -50 Q -8 -39 0 -30 Z" fill={p.goldHighlight} />
      <path d="M 0 -34 Q 4 -42 2 -50 Q 0 -54 -1 -48 Q -3 -41 0 -34 Z" fill={p.accentPrimary} />
      {/* collar + burner */}
      <rect x={-16} y={-19} width={32} height={9} rx={2} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <rect x={-12} y={-10} width={24} height={4} fill={shade(brass, -0.2)} />
      <circle cx={19} cy={-13} r={4} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      <line x1={19} y1={-17} x2={19} y2={-22} stroke={shade(brass, -0.55)} strokeWidth={1.4} strokeLinecap="round" />
      {/* squat font */}
      <Piece d="M -37 8 Q -37 -8 0 -8 Q 37 -8 37 8 Q 37 28 0 31 Q -37 28 -37 8 Z" fill={brass} depth={3} />
      <path d="M -33 8 Q -33 -4 0 -4 Q 33 -4 33 8" fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={2.4} />
      <rect x={-35} y={12} width={70} height={3} fill={shade(brass, -0.3)} opacity={0.55} />
      <circle cx={0} cy={16} r={7} fill="none" stroke={shade(brass, -0.32)} strokeWidth={1.3} />
      <circle cx={0} cy={16} r={2.4} fill={shade(brass, -0.4)} />
      <path d="M -26 24 Q 0 30 26 24" fill="none" stroke={withAlpha(shade(brass, 0.3), 0.5)} strokeWidth={1.4} />
      {/* stem + base */}
      <rect x={-8} y={30} width={16} height={13} fill={shade(brass, -0.1)} stroke={shade(brass, -0.45)} strokeWidth={0.6} />
      <ellipse cx={0} cy={45} rx={22} ry={6} fill={shade(brass, -0.15)} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <rect x={-31} y={46} width={62} height={7} rx={2.5} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <rect x={-34} y={52} width={68} height={5} rx={2} fill={shade(brass, -0.2)} stroke={shade(brass, -0.55)} strokeWidth={0.6} />
      <ellipse cx={0} cy={57} rx={32} ry={4} fill={shade(brass, -0.35)} opacity={0.7} />
    </g>
  );
};

const Candle: ObjectArt = ({ palette: p }) => {
  const wax = p.paperBase;
  return (
    <g>
      <Ground p={p} rx={28} ry={6} opacity={0.16} />
      <ellipse cx={0} cy={-52} rx={24} ry={24} fill={p.goldHighlight} opacity={0.1} />
      {/* flame */}
      <path d="M 0 -34 Q 9 -46 4 -58 Q 2 -65 0 -70 Q -3 -62 -6 -54 Q -10 -43 0 -34 Z" fill={p.goldHighlight} />
      <path d="M 0 -38 Q 4 -47 2 -56 Q 0 -60 -1 -54 Q -3 -46 0 -38 Z" fill={p.accentPrimary} />
      <path d="M 0 -42 Q 2 -48 0 -53 Q -1 -48 0 -42 Z" fill={p.paperBase} opacity={0.95} />
      {/* wick */}
      <path d="M 0 -24 L 0 -33" stroke={p.inkPrimary} strokeWidth={1.8} strokeLinecap="round" />
      {/* body */}
      <Piece d="M -14 -20 L 14 -20 L 12 74 Q 0 79 -12 74 Z" fill={wax} depth={3} edge={withAlpha(p.inkSecondary, 0.5)} />
      <ellipse cx={0} cy={-20} rx={14} ry={4.6} fill={shade(wax, 0.06)} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.7} />
      <ellipse cx={0} cy={-19} rx={9} ry={2.6} fill={shade(wax, -0.1)} />
      <ellipse cx={0} cy={-21} rx={3.6} ry={1.4} fill={p.inkSecondary} opacity={0.6} />
      {/* drips */}
      <path d="M -14 -17 Q -17 -6 -13 4 Q -10 9 -10 1 L -10 -16 Z" fill={shade(wax, 0.04)} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.6} />
      <path d="M 14 -16 Q 16 -8 13 -2 Q 11 1 11 -5 L 11 -15 Z" fill={shade(wax, -0.03)} stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={0.6} />
      <path d="M -14 6 Q -15 16 -12 22 Q -9 25 -9 18 L -9 6 Z" fill={shade(wax, 0.02)} />
      {/* wax ridges */}
      {[8, 28, 48].map((y) => (
        <path key={y} d={`M -12.5 ${y} Q 0 ${y + 2} 12.5 ${y}`} fill="none" stroke={withAlpha(p.inkSecondary, 0.22)} strokeWidth={0.9} />
      ))}
      <path d="M -10 -12 Q -12 18 -9 62" fill="none" stroke={withAlpha(p.paperBase, 0.85)} strokeWidth={3.4} strokeLinecap="round" />
      {/* base puddle */}
      <ellipse cx={0} cy={76} rx={20} ry={5} fill={shade(wax, 0.02)} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.7} />
      <ellipse cx={-6} cy={77} rx={8} ry={2.2} fill={shade(wax, 0.12)} opacity={0.8} />
    </g>
  );
};

const CandleHolder: ObjectArt = ({ palette: p }) => {
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={46} ry={7} opacity={0.16} />
      <ellipse cx={0} cy={-52} rx={17} ry={17} fill={p.goldHighlight} opacity={0.12} />
      {/* flame + wick */}
      <path d="M 0 -58 Q 7 -66 3 -74 Q 1 -79 0 -82 Q -3 -76 -5 -70 Q -8 -62 0 -58 Z" fill={p.goldHighlight} />
      <path d="M 0 -60 Q 3 -66 1 -72 Q 0 -75 -1 -70 Q -3 -64 0 -60 Z" fill={p.accentPrimary} />
      <line x1={0} y1={-50} x2={0} y2={-57} stroke={p.inkPrimary} strokeWidth={1.5} strokeLinecap="round" />
      {/* candle stub */}
      <Piece d={rectPath(0, -36, 21, 30, 2)} fill={p.paperBase} depth={2} edge={withAlpha(p.inkSecondary, 0.45)} />
      <ellipse cx={0} cy={-50} rx={10.5} ry={3.4} fill={shade(p.paperBase, 0.04)} stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={0.6} />
      <path d="M -10.5 -47 Q -12 -40 -10 -35 Q -8 -32 -8 -38 L -8 -47 Z" fill={shade(p.paperBase, 0.02)} />
      {/* socket cup */}
      <Piece d={polyPath([[-15, -18], [15, -18], [22, -34], [-22, -34]])} fill={brass} depth={2} />
      <rect x={-23} y={-38} width={46} height={6} rx={2} fill={shade(brass, 0.12)} stroke={shade(brass, -0.45)} strokeWidth={0.7} />
      <ellipse cx={0} cy={-38} rx={16} ry={4} fill={shade(brass, -0.15)} />
      {/* stem with knops */}
      <rect x={-7} y={-18} width={14} height={30} fill={shade(brass, -0.05)} stroke={shade(brass, -0.45)} strokeWidth={0.6} />
      <ellipse cx={0} cy={-6} rx={13} ry={6} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.7} />
      <ellipse cx={0} cy={10} rx={9} ry={4.6} fill={shade(brass, -0.08)} stroke={shade(brass, -0.45)} strokeWidth={0.6} />
      {/* drip pan */}
      <Piece d="M -48 34 Q -48 26 0 26 Q 48 26 48 34 Q 48 48 0 50 Q -48 48 -48 34 Z" fill={brass} depth={3} />
      <ellipse cx={0} cy={33} rx={39} ry={9} fill={shade(brass, -0.1)} stroke={shade(brass, -0.4)} strokeWidth={0.7} />
      <ellipse cx={0} cy={33} rx={30} ry={6} fill={shade(brass, -0.22)} />
      <path d="M -46 36 Q -40 44 0 46 Q 40 44 46 36" fill="none" stroke={withAlpha(shade(brass, 0.35), 0.6)} strokeWidth={1.6} />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 43} cy={36 + Math.sin(a) * 11} r={1.7} fill={shade(brass, -0.28)} />;
      })}
      {/* thumb loop */}
      <path d="M 34 30 Q 56 28 55 40 Q 52 50 36 48" fill="none" stroke={shade(brass, -0.2)} strokeWidth={7} strokeLinecap="round" />
      <path d="M 34 30 Q 56 28 55 40 Q 52 50 36 48" fill="none" stroke={withAlpha(shade(brass, 0.35), 0.6)} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
};

const Teapot: ObjectArt = ({ palette: p }) => {
  const body = p.paperBase;
  const band = p.accentPrimary;
  return (
    <g>
      <Ground p={p} rx={58} ry={8} opacity={0.17} />
      {/* spout */}
      <Piece d="M 40 -26 Q 62 -26 76 -44 L 85 -37 Q 70 -14 43 -7 Z" fill={body} depth={3} />
      <ellipse cx={83} cy={-41} rx={4.4} ry={2.4} fill={shade(body, -0.15)} stroke={shade(body, -0.35)} strokeWidth={0.6} transform="rotate(-28 83 -41)" />
      {/* handle */}
      <path d="M -45 -30 C -76 -34 -78 0 -43 4" fill="none" stroke={shade(body, -0.3)} strokeWidth={11} strokeLinecap="round" />
      <path d="M -45 -30 C -76 -34 -78 0 -43 4" fill="none" stroke={body} strokeWidth={7.5} strokeLinecap="round" />
      <path d="M -48 -27 C -68 -29 -70 -4 -47 0" fill="none" stroke={withAlpha(p.paperBase, 0.9)} strokeWidth={1.6} strokeLinecap="round" />
      {/* body */}
      <Piece
        d="M -50 -10 C -50 -40 -28 -54 0 -54 C 28 -54 50 -40 50 -10 C 50 26 30 42 0 42 C -30 42 -50 26 -50 -10 Z"
        fill={body}
        depth={4}
      />
      <path d="M -34 -38 C -22 -48 -6 -51 4 -51" fill="none" stroke={withAlpha(p.paperBase, 0.9)} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M -44 8 Q -44 26 -22 36" fill="none" stroke={withAlpha(shade(body, -0.12), 0.6)} strokeWidth={2} />
      {/* decorative band */}
      <path d="M -48 2 Q 0 12 48 2 L 48 10 Q 0 20 -48 10 Z" fill={band} opacity={0.92} />
      <path d="M -48 2 Q 0 12 48 2" fill="none" stroke={withAlpha(p.goldHighlight, 0.85)} strokeWidth={1.2} />
      {[-30, -10, 10, 30].map((x) => (
        <circle key={x} cx={x} cy={6 + Math.cos((x / 30) * 1.2) * 1.5} r={1.5} fill={p.goldHighlight} opacity={0.9} />
      ))}
      {/* foot */}
      <rect x={-26} y={40} width={52} height={7} rx={3} fill={shade(body, -0.16)} stroke={shade(body, -0.4)} strokeWidth={0.7} />
      {/* lid */}
      <path d="M -30 -52 Q 0 -66 30 -52 Z" fill={shade(body, 0.05)} stroke={shade(body, -0.3)} strokeWidth={0.9} />
      <path d="M -20 -55 Q 0 -62 20 -55" fill="none" stroke={withAlpha(p.paperBase, 0.8)} strokeWidth={2} />
      <rect x={-4} y={-70} width={8} height={7} rx={2} fill={shade(body, -0.05)} stroke={shade(body, -0.35)} strokeWidth={0.6} />
      <circle cx={0} cy={-74} r={5.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.5)} strokeWidth={0.8} />
      <circle cx={-1.5} cy={-75.5} r={1.6} fill={withAlpha(p.paperBase, 0.7)} />
      {/* glaze speckle */}
      {[-30, -14, 16, 32].map((x, i) => (
        <circle key={i} cx={x} cy={24 - (i % 2) * 6} r={1.1} fill={withAlpha(shade(body, -0.25), 0.5)} />
      ))}
    </g>
  );
};

const Kettle: ObjectArt = ({ palette: p }) => {
  const enamel = p.accentSecondary;
  const trim = p.paperBase;
  return (
    <g>
      <Ground p={p} rx={56} ry={8} opacity={0.17} />
      {/* spout */}
      <Piece d="M -40 -18 Q -58 -26 -64 -46 L -77 -42 Q -70 -12 -44 -2 Z" fill={enamel} depth={3} />
      <ellipse cx={-70} cy={-45} rx={3.6} ry={5.2} fill={shade(enamel, -0.35)} stroke={shade(enamel, -0.5)} strokeWidth={0.6} transform="rotate(24 -70 -45)" />
      {/* bail handle */}
      <path d="M -38 -24 Q 0 -80 38 -24" fill="none" stroke={shade(p.paperDark, 0.05)} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M -38 -24 Q 0 -80 38 -24" fill="none" stroke={withAlpha(trim, 0.35)} strokeWidth={1.1} strokeLinecap="round" />
      <rect x={-9} y={-61} width={18} height={7} rx={3} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} transform="rotate(6 0 -58)" />
      <circle cx={-38} cy={-24} r={3.6} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
      <circle cx={38} cy={-24} r={3.6} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} />
      {/* body */}
      <Piece
        d="M -47 8 C -49 -20 -26 -32 0 -32 C 26 -32 49 -20 47 8 L 43 37 L -43 37 Z"
        fill={enamel}
        depth={4}
      />
      <path d="M -39 -18 C -35 -27 -20 -30 -8 -30" fill="none" stroke={withAlpha(trim, 0.5)} strokeWidth={4} strokeLinecap="round" />
      <path d="M -40 30 Q 0 36 40 30" fill="none" stroke={withAlpha(shade(enamel, -0.4), 0.5)} strokeWidth={1.4} />
      {/* enamel band */}
      <path d="M -45 20 Q 0 27 45 20 L 44 27 Q 0 34 -44 27 Z" fill={trim} opacity={0.9} />
      <path d="M -45 20 Q 0 27 45 20" fill="none" stroke={withAlpha(p.goldHighlight, 0.7)} strokeWidth={1} />
      {/* rivets */}
      {[-32, -16, 0, 16, 32].map((x) => (
        <circle key={x} cx={x} cy={-14 + Math.abs(x) * 0.06} r={1.5} fill={withAlpha(shade(enamel, -0.55), 0.65)} />
      ))}
      {/* lid */}
      <path d="M -30 -30 Q 0 -44 30 -30 Z" fill={shade(enamel, 0.1)} stroke={shade(enamel, -0.45)} strokeWidth={0.9} />
      <path d="M -18 -34 Q 0 -40 18 -34" fill="none" stroke={withAlpha(trim, 0.6)} strokeWidth={2} />
      <rect x={-4} y={-49} width={8} height={7} rx={2} fill={shade(enamel, -0.15)} stroke={shade(enamel, -0.5)} strokeWidth={0.6} />
      <circle cx={0} cy={-53} r={5} fill={p.paperDark} stroke={shade(p.paperDark, -0.45)} strokeWidth={0.7} />
      <circle cx={-1.5} cy={-54.5} r={1.4} fill={withAlpha(trim, 0.6)} />
      {/* base */}
      <rect x={-44} y={36} width={88} height={8} rx={2.5} fill={shade(enamel, -0.18)} stroke={shade(enamel, -0.5)} strokeWidth={0.8} />
      <rect x={-40} y={43} width={80} height={4} rx={1.5} fill={shade(enamel, -0.3)} />
    </g>
  );
};

const CeramicJug: ObjectArt = ({ palette: p }) => {
  const clay = p.paperWarm;
  const glaze = p.water;
  return (
    <g>
      <Ground p={p} rx={38} ry={7} opacity={0.17} />
      {/* handle */}
      <path d="M 31 -34 C 62 -32 64 6 27 13" fill="none" stroke={shade(clay, -0.28)} strokeWidth={11} strokeLinecap="round" />
      <path d="M 31 -34 C 62 -32 64 6 27 13" fill="none" stroke={clay} strokeWidth={7.5} strokeLinecap="round" />
      <path d="M 34 -30 C 56 -28 57 2 30 8" fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={1.6} strokeLinecap="round" />
      {/* body */}
      <Piece
        d="M -26 -46 L -34 -30 C -45 -2 -46 26 -32 44 C -22 56 22 56 32 44 C 46 26 45 -2 34 -30 L 26 -46 Z"
        fill={clay}
        depth={4}
      />
      <path d="M -30 -20 Q -37 6 -28 34" fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={5} strokeLinecap="round" />
      <path d="M 30 -14 Q 37 10 28 32" fill="none" stroke={withAlpha(shade(clay, -0.22), 0.5)} strokeWidth={3} />
      {/* glaze band */}
      <path d="M -43 12 Q 0 20 42 12 L 41 21 Q 0 29 -42 21 Z" fill={glaze} opacity={0.8} />
      <path d="M -43 12 Q 0 20 42 12" fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={1} />
      {[-24, -8, 8, 24].map((x) => (
        <circle key={x} cx={x} cy={17} r={1.8} fill={withAlpha(p.paperBase, 0.75)} />
      ))}
      {/* lip + spout */}
      <path d="M -26 -46 L -42 -56 L -22 -52 Z" fill={clay} stroke={shade(clay, -0.35)} strokeWidth={0.8} />
      <ellipse cx={0} cy={-46} rx={27} ry={7} fill={shade(clay, 0.05)} stroke={shade(clay, -0.35)} strokeWidth={0.8} />
      <ellipse cx={0} cy={-46} rx={20} ry={4.6} fill={shade(clay, -0.32)} />
      <path d="M -20 -47 Q 0 -43 20 -47" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.2} />
      {/* foot */}
      <ellipse cx={0} cy={55} rx={29} ry={6} fill={shade(clay, -0.2)} stroke={shade(clay, -0.4)} strokeWidth={0.7} />
      <ellipse cx={0} cy={54} rx={22} ry={3.6} fill={shade(clay, -0.3)} opacity={0.7} />
      {/* kiln speckle */}
      {[[-18, 32], [12, 36], [26, 26], [-8, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.9} fill={withAlpha(shade(clay, -0.4), 0.5)} />
      ))}
    </g>
  );
};

const WoodenBucket: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const hoop = p.inkSecondary;
  const staves = [-42, -28, -14, 0, 14, 28, 42];
  const halfAt = (y: number) => 42 - ((y + 40) / 90) * 9;
  return (
    <g>
      <Ground p={p} rx={42} ry={7} opacity={0.18} />
      {/* bail */}
      <path d="M -37 -44 Q 0 -88 37 -44" fill="none" stroke={shade(hoop, -0.15)} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M -37 -44 Q 0 -88 37 -44" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1} strokeLinecap="round" />
      <circle cx={-37} cy={-44} r={3} fill={hoop} stroke={shade(hoop, -0.4)} strokeWidth={0.6} />
      <circle cx={37} cy={-44} r={3} fill={hoop} stroke={shade(hoop, -0.4)} strokeWidth={0.6} />
      {/* body */}
      <Piece d={polyPath([[-42, -40], [42, -40], [33, 50], [-33, 50]])} fill={wood} depth={4} />
      {/* stave shading */}
      {staves.slice(0, -1).map((x, i) => {
        const nx = staves[i + 1];
        return (
          <path
            key={x}
            d={polyPath([
              [x, -40],
              [nx, -40],
              [nx * 0.786, 50],
              [x * 0.786, 50],
            ])}
            fill={shade(wood, i % 2 === 0 ? 0.05 : -0.05)}
            opacity={0.55}
          />
        );
      })}
      {/* stave seams */}
      {staves.slice(1, -1).map((x) => (
        <line key={x} x1={x} y1={-40} x2={x * 0.786} y2={50} stroke={withAlpha(shade(wood, -0.55), 0.55)} strokeWidth={0.9} />
      ))}
      <path d="M -34 -30 Q -30 0 -27 34" fill="none" stroke={withAlpha(shade(wood, 0.28), 0.35)} strokeWidth={2} />
      {/* hoops */}
      {[
        { y: -28, h: 9 },
        { y: 30, h: 9 },
      ].map(({ y, h }) => {
        const hw = halfAt(y);
        const hw2 = halfAt(y + h);
        return (
          <g key={y}>
            <path d={polyPath([[-hw, y], [hw, y], [hw2, y + h], [-hw2, y + h]])} fill={hoop} opacity={0.92} />
            <path d={polyPath([[-hw, y], [hw, y], [hw2, y + h], [-hw2, y + h]])} fill="none" stroke={shade(hoop, -0.4)} strokeWidth={0.8} />
            <line x1={-hw + 1} y1={y + 1.6} x2={hw - 1} y2={y + 1.6} stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.1} />
            {[-30, -10, 10, 30].map((rx) => (
              <circle key={rx} cx={rx * (y < 0 ? 1 : 0.94)} cy={y + h / 2} r={1.6} fill={shade(hoop, 0.18)} stroke={shade(hoop, -0.45)} strokeWidth={0.4} />
            ))}
          </g>
        );
      })}
      {/* rim + interior */}
      <ellipse cx={0} cy={-40} rx={42} ry={10} fill={shade(wood, 0.1)} stroke={shade(wood, -0.4)} strokeWidth={0.9} />
      <ellipse cx={0} cy={-40} rx={34} ry={6.6} fill={shade(wood, -0.42)} />
      <ellipse cx={0} cy={-40} rx={34} ry={6.6} fill="none" stroke={withAlpha(p.paperBase, 0.2)} strokeWidth={1} />
      <path d="M -38 -42 Q -20 -48 0 -48 Q 20 -48 38 -42" fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={1.6} />
      {/* bottom */}
      <ellipse cx={0} cy={50} rx={33} ry={6} fill={shade(wood, -0.25)} stroke={shade(wood, -0.45)} strokeWidth={0.8} />
    </g>
  );
};

const IronKey: ObjectArt = ({ palette: p }) => {
  const iron = p.paperDark;
  const brass = p.goldHighlight;
  return (
    <g transform="rotate(-9 0 0)">
      <Ground p={p} x={0} y={58} rx={56} ry={7} opacity={0.16} />
      {/* bow */}
      <circle cx={-48} cy={0} r={25} fill="none" stroke={iron} strokeWidth={11} />
      <circle cx={-48} cy={0} r={25} fill="none" stroke={withAlpha(shade(iron, 0.35), 0.45)} strokeWidth={2} />
      <circle cx={-48} cy={0} r={25} fill="none" stroke={shade(iron, -0.45)} strokeWidth={0.9} />
      <circle cx={-48} cy={0} r={13} fill="none" stroke={withAlpha(shade(iron, -0.5), 0.6)} strokeWidth={1} />
      {[0, 90, 180, 270].map((deg) => (
        <circle
          key={deg}
          cx={-48 + Math.cos((deg * Math.PI) / 180) * 25}
          cy={Math.sin((deg * Math.PI) / 180) * 25}
          r={3.2}
          fill={brass}
          stroke={shade(brass, -0.5)}
          strokeWidth={0.6}
        />
      ))}
      <path d="M -60 -9 Q -53 -14 -46 -9" fill="none" stroke={withAlpha(shade(iron, 0.3), 0.5)} strokeWidth={1.4} />
      {/* collar */}
      <rect x={-30} y={-7} width={10} height={14} rx={2} fill={shade(iron, 0.08)} stroke={shade(iron, -0.45)} strokeWidth={0.7} />
      <rect x={-21} y={-5} width={5} height={10} rx={1.5} fill={shade(iron, -0.1)} stroke={shade(iron, -0.5)} strokeWidth={0.6} />
      {/* shaft */}
      <Piece d={rectPath(12, 0, 40, 9, 3)} fill={iron} depth={3} />
      <line x1={-5} y1={-2.4} x2={31} y2={-2.4} stroke={withAlpha(shade(iron, 0.4), 0.55)} strokeWidth={1.6} />
      <line x1={-5} y1={2.6} x2={31} y2={2.6} stroke={shade(iron, -0.5)} strokeWidth={0.9} />
      {/* bit */}
      <Piece
        d={polyPath([
          [30, 3],
          [47, 3],
          [47, 33],
          [39, 33],
          [39, 22],
          [34, 22],
          [34, 30],
          [30, 30],
        ])}
        fill={iron}
        depth={3}
      />
      <path d="M 33 8 L 44 8 L 44 28" fill="none" stroke={withAlpha(shade(iron, 0.3), 0.45)} strokeWidth={1.2} />
      <circle cx={34} cy={12} r={1.7} fill={brass} opacity={0.85} />
      <circle cx={34} cy={-3} r={1.7} fill={brass} opacity={0.85} />
      {/* decorative ferrule near bit */}
      <rect x={27} y={-8} width={6} height={16} rx={2} fill={brass} opacity={0.9} stroke={shade(brass, -0.45)} strokeWidth={0.6} />
    </g>
  );
};

const PocketKnife: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const brass = p.goldHighlight;
  const steel = mix(p.skyTop, p.paperBase, 0.45);
  return (
    <g transform="rotate(-12 0 0)">
      <Ground p={p} x={0} y={40} rx={58} ry={6} opacity={0.15} />
      {/* blade */}
      <Piece d="M 10 -9 L 56 -11 Q 72 -9 78 0 Q 72 9 12 8 Z" fill={steel} depth={2} edge={withAlpha(p.inkSecondary, 0.65)} />
      <path d="M 14 -6 L 55 -8 Q 66 -7 72 -2" fill="none" stroke={withAlpha(p.paperBase, 0.85)} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M 16 5 L 54 5 Q 64 4 70 1" fill="none" stroke={withAlpha(shade(steel, -0.3), 0.7)} strokeWidth={1.2} />
      <path d="M 22 -2 L 58 -3" fill="none" stroke={withAlpha(p.inkSecondary, 0.35)} strokeWidth={1.4} />
      {/* nail nick */}
      <path d="M 30 -7 L 38 -7.6" stroke={shade(steel, -0.45)} strokeWidth={1.6} strokeLinecap="round" />
      {/* handle */}
      <Piece d="M -74 -12 Q -81 0 -74 12 L 4 12 Q 13 12 13 0 Q 13 -12 4 -12 Z" fill={wood} depth={4} />
      <path d="M -70 -8 Q -75 0 -70 8" fill="none" stroke={withAlpha(shade(wood, 0.3), 0.4)} strokeWidth={2} />
      <path d="M -66 -9 L 0 -9" fill="none" stroke={withAlpha(shade(wood, 0.28), 0.35)} strokeWidth={1.4} />
      <path d="M -66 9 L 0 9" fill="none" stroke={shade(wood, -0.45)} strokeWidth={1.2} />
      {/* bolsters */}
      <path d="M -74 -12 Q -81 0 -74 12 L -62 12 L -62 -12 Z" fill={brass} stroke={shade(brass, -0.45)} strokeWidth={0.7} />
      <path d="M 2 -12 L 13 -12 Q 20 0 13 12 L 2 12 Z" fill={brass} stroke={shade(brass, -0.45)} strokeWidth={0.7} />
      {/* rivets */}
      {[-52, -34, -16].map((x) => (
        <circle key={x} cx={x} cy={0} r={3.2} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
      ))}
      <circle cx={-52} cy={0} r={1.1} fill={shade(wood, -0.3)} />
      <circle cx={-34} cy={0} r={1.1} fill={shade(wood, -0.3)} />
      <circle cx={-16} cy={0} r={1.1} fill={shade(wood, -0.3)} />
      {/* pivot */}
      <circle cx={9} cy={0} r={4.6} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.8} />
      <circle cx={9} cy={0} r={1.8} fill={shade(wood, -0.15)} />
      <path d="M 9 -4.6 L 9 4.6" stroke={withAlpha(shade(brass, -0.4), 0.6)} strokeWidth={0.8} />
    </g>
  );
};

const SewingBasket: ObjectArt = ({ palette: p }) => {
  const wicker = p.paperWarm;
  const threadA = p.accentPrimary;
  const threadB = p.goldHighlight;
  const threadC = p.water;
  return (
    <g>
      <Ground p={p} rx={58} ry={8} opacity={0.17} />
      {/* handle */}
      <path d="M -46 -4 Q 0 -78 46 -4" fill="none" stroke={shade(wicker, -0.28)} strokeWidth={7.5} strokeLinecap="round" />
      <path d="M -46 -4 Q 0 -78 46 -4" fill="none" stroke={withAlpha(shade(wicker, 0.35), 0.6)} strokeWidth={2} strokeLinecap="round" />
      {/* basket back */}
      <path d="M -56 -8 L 56 -8 L 50 46 L -50 46 Z" fill={shade(wicker, -0.12)} stroke={shade(wicker, -0.4)} strokeWidth={0.9} />
      {/* contents */}
      <path d="M -56 -6 Q -40 -26 -16 -18 Q -4 -12 -8 0 Q -26 10 -42 4 Z" fill={p.paperBase} stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={0.7} />
      {[-30, -22, -14].map((x, i) => (
        <line key={x} x1={x} y1={-16 + i * 2} x2={x + 12} y2={-10 + i * 3} stroke={withAlpha(p.inkSecondary, 0.3)} strokeWidth={0.7} strokeDasharray="2 2" />
      ))}
      {/* scissors */}
      <g transform="rotate(-18 -16 -14)">
        <path d="M -26 -18 L -4 -8" stroke={p.inkSecondary} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M -26 -8 L -4 -18" stroke={shade(p.inkSecondary, 0.15)} strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={-29} cy={-20} r={4} fill="none" stroke={p.inkSecondary} strokeWidth={2} />
        <circle cx={-29} cy={-6} r={4} fill="none" stroke={p.inkSecondary} strokeWidth={2} />
        <circle cx={-9} cy={-13} r={1.6} fill={p.inkSecondary} />
      </g>
      {/* thread spools */}
      {[
        { x: 2, h: 26, tone: threadA },
        { x: 20, h: 30, tone: threadB },
        { x: 38, h: 24, tone: threadC },
      ].map(({ x, h, tone }) => (
        <g key={x}>
          <rect x={x - 6} y={-h} width={12} height={h} rx={1.5} fill={tone} stroke={shade(tone, -0.45)} strokeWidth={0.7} />
          {Array.from({ length: 4 }, (_, i) => (
            <line key={i} x1={x - 6} y1={-h + 4 + i * (h / 5)} x2={x + 6} y2={-h + 4 + i * (h / 5)} stroke={withAlpha(shade(tone, -0.4), 0.45)} strokeWidth={0.7} />
          ))}
          <ellipse cx={x} cy={-h} rx={6} ry={2.4} fill={shade(wicker, 0.05)} stroke={shade(wicker, -0.4)} strokeWidth={0.6} />
          <ellipse cx={x} cy={0} rx={6} ry={2.2} fill={shade(wicker, -0.1)} />
        </g>
      ))}
      {/* needle + thread */}
      <path d="M 44 -24 Q 58 -40 66 -22 Q 70 -10 58 -6" fill="none" stroke={threadA} strokeWidth={1.4} strokeLinecap="round" />
      <line x1={46} y1={-26} x2={60} y2={-44} stroke={p.inkSecondary} strokeWidth={1.4} strokeLinecap="round" />
      <circle cx={60} cy={-44} r={1.1} fill={p.paperBase} stroke={p.inkSecondary} strokeWidth={0.5} />
      {/* front wall */}
      <path d="M -58 6 L 58 6 L 48 48 L -48 48 Z" fill={wicker} stroke={shade(wicker, -0.4)} strokeWidth={1} />
      <path d="M -60 2 L 60 2 L 58 10 L -58 10 Z" fill={shade(wicker, -0.2)} stroke={shade(wicker, -0.45)} strokeWidth={0.8} />
      {[14, 22, 30, 38, 46].map((y) => (
        <g key={y}>
          <line x1={-58 + (y - 6) * 0.12} y1={y} x2={58 - (y - 6) * 0.12} y2={y} stroke={withAlpha(shade(wicker, -0.4), 0.4)} strokeWidth={1} />
          {Array.from({ length: 13 }, (_, i) => {
            const t = i / 12;
            const lx = -56 + (y - 6) * 0.12 + t * (112 - (y - 6) * 0.24);
            return <line key={i} x1={lx} y1={y - 3} x2={lx + 3} y2={y + 3} stroke={withAlpha(shade(wicker, -0.32), 0.32)} strokeWidth={1} />;
          })}
        </g>
      ))}
      <path d="M -46 8 Q -40 26 -44 44" fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={2.4} />
    </g>
  );
};

const RockingChair: ObjectArt = ({ palette: p }) => {
  const wood = p.paperDark;
  const seatTone = p.paperWarm;
  return (
    <g>
      <Ground p={p} rx={54} ry={8} opacity={0.16} />
      {/* rear rocker */}
      <path d="M -50 58 Q 0 78 50 58" fill="none" stroke={withAlpha(wood, 0.55)} strokeWidth={5} strokeLinecap="round" />
      {/* back stiles */}
      <path d="M -37 20 L -31 -68" stroke={wood} strokeWidth={7} strokeLinecap="round" />
      <path d="M 37 20 L 31 -68" stroke={wood} strokeWidth={7} strokeLinecap="round" />
      <path d="M -37 20 L -31 -68" stroke={withAlpha(shade(wood, 0.35), 0.4)} strokeWidth={1.6} strokeLinecap="round" />
      {/* back spindles */}
      {[-22, -11, 0, 11, 22].map((x) => (
        <line key={x} x1={x * 0.9} y1={16} x2={x} y2={-56} stroke={shade(wood, -0.05)} strokeWidth={3} strokeLinecap="round" />
      ))}
      {/* top rail */}
      <Piece d="M -40 -74 Q 0 -86 40 -74 L 38 -60 Q 0 -71 -38 -60 Z" fill={wood} depth={3} />
      <path d="M -34 -72 Q 0 -82 34 -72" fill="none" stroke={withAlpha(shade(wood, 0.4), 0.45)} strokeWidth={1.8} />
      {/* seat */}
      <Piece d={rectPath(0, 22, 84, 12, 3)} fill={seatTone} depth={4} />
      <path d="M -40 20 L 40 20" stroke={withAlpha(shade(seatTone, -0.35), 0.4)} strokeWidth={1.2} />
      <path d="M -40 25 L 40 25" stroke={withAlpha(shade(seatTone, -0.35), 0.3)} strokeWidth={1} />
      <path d="M -38 18 Q 0 15 38 18" fill="none" stroke={withAlpha(p.paperBase, 0.7)} strokeWidth={2} />
      {/* legs */}
      {[
        [-34, 27, -40, 68],
        [34, 27, 40, 68],
        [-27, 27, -33, 64],
        [27, 27, 33, 64],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i < 2 ? wood : shade(wood, -0.1)} strokeWidth={5} strokeLinecap="round" />
      ))}
      {/* front rocker */}
      <path d="M -56 62 Q 0 88 56 62" fill="none" stroke={wood} strokeWidth={7} strokeLinecap="round" />
      <path d="M -54 59 Q 0 84 54 59" fill="none" stroke={withAlpha(shade(wood, 0.4), 0.4)} strokeWidth={1.6} strokeLinecap="round" />
      {/* armrests */}
      <path d="M -33 -26 Q -44 -22 -48 2" fill="none" stroke={wood} strokeWidth={5} strokeLinecap="round" />
      <path d="M 33 -26 Q 44 -22 48 2" fill="none" stroke={wood} strokeWidth={5} strokeLinecap="round" />
      <path d="M -46 4 L -46 22 M 46 4 L 46 22" stroke={wood} strokeWidth={4.4} strokeLinecap="round" />
      <circle cx={-33} cy={-26} r={2.4} fill={p.goldHighlight} opacity={0.75} />
      <circle cx={33} cy={-26} r={2.4} fill={p.goldHighlight} opacity={0.75} />
      {/* grain */}
      {[-14, 6, 26].map((x) => (
        <path key={x} d={`M ${x} 17 Q ${x + 3} 22 ${x} 27`} fill="none" stroke={withAlpha(shade(seatTone, -0.4), 0.35)} strokeWidth={0.8} />
      ))}
    </g>
  );
};

const GrandfatherClock: ObjectArt = ({ palette: p }) => {
  const caseTone = p.paperDark;
  const trim = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={40} ry={8} opacity={0.18} />
      {/* feet */}
      <rect x={-33} y={78} width={17} height={12} rx={2} fill={shade(caseTone, -0.15)} stroke={shade(caseTone, -0.45)} strokeWidth={0.6} />
      <rect x={16} y={78} width={17} height={12} rx={2} fill={shade(caseTone, -0.15)} stroke={shade(caseTone, -0.45)} strokeWidth={0.6} />
      {/* plinth */}
      <Piece d={rectPath(0, 71, 82, 15, 2)} fill={shade(caseTone, 0.1)} depth={3} />
      <rect x={-38} y={64} width={76} height={5} fill={shade(caseTone, -0.2)} />
      {/* waist */}
      <Piece d={rectPath(0, 18, 66, 88, 2)} fill={caseTone} depth={4} />
      <rect x={-33} y={-24} width={7} height={84} fill={withAlpha(shade(caseTone, 0.18), 0.6)} />
      <rect x={26} y={-24} width={7} height={84} fill={withAlpha(shade(caseTone, -0.35), 0.5)} />
      <rect x={-27} y={-20} width={3} height={76} fill={withAlpha(trim, 0.35)} />
      <rect x={24} y={-20} width={3} height={76} fill={withAlpha(trim, 0.25)} />
      {/* pendulum window */}
      <path d={archPath(-19, 48, 38, 58)} fill={p.skyTop} opacity={0.28} stroke={shade(caseTone, -0.4)} strokeWidth={1} />
      <path d={archPath(-19, 48, 38, 58)} fill="none" stroke={trim} strokeWidth={2.4} opacity={0.85} />
      <line x1={-19} y1={16} x2={19} y2={16} stroke={trim} strokeWidth={2} opacity={0.7} />
      <line x1={0} y1={16} x2={0} y2={32} stroke={shade(trim, -0.35)} strokeWidth={2} />
      <circle cx={0} cy={38} r={8.5} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.9} />
      <circle cx={-2} cy={36} r={2.6} fill={withAlpha(p.paperBase, 0.55)} />
      <path d="M -13 12 L -9 8 M 13 12 L 9 8" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.4} />
      {/* keyhole */}
      <circle cx={0} cy={56} r={2.6} fill={shade(trim, -0.2)} stroke={shade(caseTone, -0.5)} strokeWidth={0.6} />
      <path d="M -1.4 57 L -2.4 62 L 2.4 62 L 1.4 57 Z" fill={shade(trim, -0.2)} />
      {/* hood base */}
      <rect x={-45} y={-27} width={90} height={9} rx={2} fill={shade(caseTone, 0.12)} stroke={shade(caseTone, -0.45)} strokeWidth={0.8} />
      {/* hood */}
      <Piece d={rectPath(0, -49, 80, 42, 2)} fill={shade(caseTone, 0.05)} depth={4} />
      {/* columns */}
      {[-35, 35].map((x) => (
        <g key={x}>
          <rect x={x - 4} y={-66} width={8} height={36} fill={shade(caseTone, 0.16)} stroke={shade(caseTone, -0.4)} strokeWidth={0.6} />
          <rect x={x - 6} y={-68} width={12} height={5} rx={1.5} fill={trim} opacity={0.9} />
          <rect x={x - 6} y={-34} width={12} height={5} rx={1.5} fill={trim} opacity={0.9} />
        </g>
      ))}
      {/* dial */}
      <ClockDial p={p} x={0} y={-48} r={21} hands={[10, 2]} ring={trim} face={p.paperBase} />
      {/* crown */}
      <Piece d="M -46 -66 Q 0 -88 46 -66 Z" fill={shade(caseTone, 0.1)} depth={3} />
      <path d="M -40 -68 Q 0 -86 40 -68" fill="none" stroke={withAlpha(trim, 0.8)} strokeWidth={2} />
      <circle cx={-34} cy={-70} r={4} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.6} />
      <circle cx={34} cy={-70} r={4} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.6} />
      <line x1={0} y1={-84} x2={0} y2={-92} stroke={trim} strokeWidth={2.2} />
      <circle cx={0} cy={-94} r={3.2} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.6} />
      {/* glass shine */}
      <path d="M -13 40 Q -16 24 -11 12" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={2.4} />
    </g>
  );
};

const WoodenCrate: ObjectArt = ({ palette: p }) => {
  const wood = p.paperWarm;
  const dark = shade(wood, -0.28);
  const nail = p.inkSecondary;
  return (
    <g>
      <Ground p={p} rx={58} ry={8} opacity={0.17} />
      {/* top face */}
      <Piece d={polyPath([[-60, -22], [54, -22], [72, -38], [-42, -38]])} fill={shade(wood, 0.08)} depth={2} />
      {[-32, -27].map((y, i) => (
        <line key={y} x1={-56 + i * 8} y1={y} x2={58 + i * 8} y2={y} stroke={withAlpha(shade(wood, -0.42), 0.4)} strokeWidth={1} />
      ))}
      <path d="M -52 -25 L 60 -25 M -44 -35 L 68 -35" stroke={withAlpha(shade(wood, -0.3), 0.4)} strokeWidth={0.9} />
      {/* side face */}
      <Piece d={polyPath([[54, -22], [72, -38], [72, 36], [54, 52]])} fill={shade(wood, -0.14)} depth={2} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={56} y1={-12 + i * 22} x2={70} y2={-20 + i * 22} stroke={withAlpha(shade(wood, -0.45), 0.4)} strokeWidth={1} />
      ))}
      <line x1={63} y1={-30} x2={63} y2={44} stroke={withAlpha(shade(wood, -0.3), 0.5)} strokeWidth={1.4} />
      {/* front face */}
      <Piece d={rectPath(-3, 15, 114, 74, 1)} fill={wood} depth={3} />
      {/* slats */}
      {[-15, -1, 13, 27, 41].map((y, i) => (
        <g key={y}>
          <rect x={-58} y={y - 5.5} width={110} height={11} rx={1} fill={i % 2 === 0 ? wood : shade(wood, 0.03)} stroke={withAlpha(shade(wood, -0.42), 0.4)} strokeWidth={0.7} />
          <line x1={-56} y1={y - 3.6} x2={50} y2={y - 3.6} stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={0.9} />
        </g>
      ))}
      {/* corner posts */}
      <rect x={-60} y={-22} width={9} height={74} fill={dark} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
      <rect x={48} y={-22} width={9} height={74} fill={dark} stroke={shade(wood, -0.5)} strokeWidth={0.7} />
      <rect x={-60} y={-22} width={9} height={4} fill={withAlpha(p.paperBase, 0.25)} />
      {/* diagonal brace */}
      <path d="M -50 44 L 44 -16" stroke={shade(wood, 0.12)} strokeWidth={9} strokeLinecap="round" />
      <path d="M -50 44 L 44 -16" stroke={withAlpha(shade(wood, -0.35), 0.45)} strokeWidth={1.2} />
      <path d="M -46 40 L 40 -14" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.4} />
      {/* nails */}
      {[[-50, 44], [44, -16], [-54, -18], [52, -18], [-54, 48], [52, 48], [0, 44], [0, -16]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.8} fill={nail} stroke={withAlpha(p.inkPrimary, 0.5)} strokeWidth={0.4} />
      ))}
      {/* wood grain */}
      {[-8, 20, 34].map((y) => (
        <path key={y} d={`M -40 ${y} q 14 ${y % 2 === 0 ? -2 : 2} 26 0 q 12 2 24 0`} fill="none" stroke={withAlpha(shade(wood, -0.38), 0.35)} strokeWidth={0.8} />
      ))}
    </g>
  );
};

const WateringCan: ObjectArt = ({ palette: p }) => {
  const metal = p.accentSecondary;
  const trim = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={56} ry={8} opacity={0.17} />
      {/* spout */}
      <Piece d="M 33 4 Q 62 0 76 -24 L 88 -19 Q 75 12 37 24 Z" fill={metal} depth={3} />
      <path d="M 38 8 Q 60 2 74 -18" fill="none" stroke={withAlpha(shade(metal, 0.4), 0.45)} strokeWidth={2} />
      {/* rose head */}
      <g transform="rotate(-32 88 -22)">
        <ellipse cx={88} cy={-22} rx={11} ry={14} fill={trim} stroke={shade(trim, -0.5)} strokeWidth={0.9} />
        <ellipse cx={88} cy={-22} rx={7} ry={10} fill={shade(trim, -0.12)} />
        {[
          [0, -8],
          [-4, -4],
          [4, -4],
          [0, 0],
          [-4, 4],
          [4, 4],
          [0, 8],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={88 + dx} cy={-22 + dy} r={1.15} fill={shade(trim, -0.55)} />
        ))}
      </g>
      {/* body */}
      <Piece d="M -37 -22 L -41 26 Q -41 40 -27 40 L 27 40 Q 41 40 41 26 L 37 -22 Z" fill={metal} depth={4} />
      <path d="M -30 -18 Q -34 10 -27 32" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={5} strokeLinecap="round" />
      <path d="M 30 -16 Q 34 12 27 32" fill="none" stroke={withAlpha(shade(metal, -0.35), 0.6)} strokeWidth={3} />
      {/* top rim + lid */}
      <ellipse cx={0} cy={-22} rx={37} ry={9} fill={shade(metal, 0.08)} stroke={shade(metal, -0.45)} strokeWidth={0.9} />
      <ellipse cx={0} cy={-23} rx={14} ry={4.5} fill={shade(metal, -0.2)} stroke={shade(metal, -0.5)} strokeWidth={0.7} />
      <path d="M -6 -26 Q 0 -31 6 -26" fill="none" stroke={shade(trim, -0.15)} strokeWidth={2} strokeLinecap="round" />
      {/* seam bands */}
      <path d="M -40 6 Q 0 12 40 6" fill="none" stroke={withAlpha(shade(metal, -0.4), 0.55)} strokeWidth={1.4} />
      <path d="M -40 14 Q 0 20 40 14" fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.4} />
      <path d="M -36 34 Q 0 39 36 34" fill="none" stroke={withAlpha(shade(metal, -0.4), 0.5)} strokeWidth={1.2} />
      {/* rivets */}
      {[-24, -8, 8, 24].map((x) => (
        <circle key={x} cx={x} cy={2 + Math.abs(x) * 0.02} r={1.5} fill={withAlpha(shade(metal, -0.55), 0.6)} />
      ))}
      {/* top handle */}
      <path d="M -26 -28 Q 0 -66 26 -28" fill="none" stroke={shade(metal, -0.28)} strokeWidth={5.5} strokeLinecap="round" />
      <path d="M -26 -28 Q 0 -66 26 -28" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.4} strokeLinecap="round" />
      <rect x={-8} y={-57} width={16} height={7} rx={3} fill={p.paperDark} stroke={shade(p.paperDark, -0.4)} strokeWidth={0.6} transform="rotate(4 0 -54)" />
      {/* back handle */}
      <path d="M -38 -16 C -64 -14 -64 12 -36 14" fill="none" stroke={shade(metal, -0.25)} strokeWidth={8} strokeLinecap="round" />
      <path d="M -38 -16 C -64 -14 -64 12 -36 14" fill="none" stroke={withAlpha(shade(metal, 0.3), 0.4)} strokeWidth={1.8} strokeLinecap="round" />
      {/* base */}
      <rect x={-38} y={38} width={76} height={7} rx={2} fill={shade(metal, -0.2)} stroke={shade(metal, -0.5)} strokeWidth={0.8} />
      <rect x={-34} y={44} width={68} height={4} rx={1.5} fill={shade(metal, -0.32)} />
    </g>
  );
};

const AlarmClock: ObjectArt = ({ palette: p }) => {
  const shell = p.goldHighlight;
  const metal = p.paperDark;
  return (
    <g>
      <Ground p={p} rx={42} ry={7} opacity={0.17} />
      {/* handle */}
      <path d="M -12 -54 Q 0 -68 12 -54" fill="none" stroke={metal} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M -12 -54 Q 0 -68 12 -54" fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1} strokeLinecap="round" />
      {/* bells */}
      {[-26, 26].map((x) => (
        <g key={x}>
          <path d={`M ${x - 20} -32 A 20 20 0 0 1 ${x + 20} -32 Z`} fill={shell} stroke={shade(shell, -0.5)} strokeWidth={1} />
          <path d={`M ${x - 14} -36 A 14 14 0 0 1 ${x + 14} -36`} fill="none" stroke={withAlpha(p.paperBase, 0.55)} strokeWidth={1.6} />
          <path d={`M ${x - 16} -30 A 16 16 0 0 1 ${x + 16} -30`} fill="none" stroke={withAlpha(shade(shell, -0.35), 0.5)} strokeWidth={0.9} />
          <circle cx={x} cy={-52} r={2.6} fill={shade(shell, -0.25)} stroke={shade(shell, -0.55)} strokeWidth={0.6} />
        </g>
      ))}
      {/* hammer */}
      <line x1={0} y1={-36} x2={0} y2={-54} stroke={metal} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={0} cy={-56} r={3.4} fill={metal} stroke={shade(metal, -0.4)} strokeWidth={0.6} />
      {/* legs */}
      <path d="M -26 42 L -36 56 L -30 58 L -19 46 Z" fill={metal} stroke={shade(metal, -0.4)} strokeWidth={0.7} />
      <path d="M 26 42 L 36 56 L 30 58 L 19 46 Z" fill={metal} stroke={shade(metal, -0.4)} strokeWidth={0.7} />
      {/* body ring */}
      <circle cx={0} cy={2} r={44} fill={shell} stroke={shade(shell, -0.5)} strokeWidth={1.2} />
      <circle cx={0} cy={2} r={38.5} fill={shade(shell, -0.08)} stroke={withAlpha(shade(shell, -0.45), 0.6)} strokeWidth={0.9} />
      <path d="M -31 -28 A 41 41 0 0 1 -6 -38" fill="none" stroke={withAlpha(p.paperBase, 0.65)} strokeWidth={3.4} strokeLinecap="round" />
      {/* dial */}
      <ClockDial p={p} x={0} y={2} r={34} hands={[7, 2]} ring={shade(shell, -0.18)} face={p.paperBase} />
      <circle cx={0} cy={2} r={2.6} fill={p.accentPrimary} />
      {/* winding keys */}
      {[-42, 42].map((x) => (
        <g key={x}>
          <circle cx={x} cy={10} r={6} fill={shade(shell, -0.1)} stroke={shade(shell, -0.5)} strokeWidth={0.8} />
          <rect x={x - 1.6} y={4} width={3.2} height={12} rx={1} fill={metal} opacity={0.8} />
        </g>
      ))}
    </g>
  );
};

const HandMirror: ObjectArt = ({ palette: p }) => {
  const frame = p.goldHighlight;
  const glass = mix(p.skyTop, p.paperBase, 0.55);
  return (
    <g>
      <Ground p={p} rx={24} ry={6} opacity={0.16} />
      {/* crest */}
      <path d="M -12 -78 Q 0 -90 12 -78 Q 6 -74 0 -78 Q -6 -74 -12 -78 Z" fill={frame} stroke={shade(frame, -0.45)} strokeWidth={0.8} />
      <circle cx={0} cy={-82} r={2.6} fill={frame} stroke={shade(frame, -0.5)} strokeWidth={0.5} />
      {/* handle */}
      <Piece d="M -7 8 L 7 8 L 9 56 Q 0 64 -9 56 Z" fill={frame} depth={3} />
      <path d="M -4 14 L -5 52" fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={2.4} strokeLinecap="round" />
      <rect x={-10} y={4} width={20} height={8} rx={3} fill={shade(frame, 0.1)} stroke={shade(frame, -0.45)} strokeWidth={0.7} />
      <rect x={-9} y={50} width={18} height={6} rx={2.5} fill={shade(frame, -0.1)} stroke={shade(frame, -0.45)} strokeWidth={0.6} />
      <circle cx={0} cy={60} r={4.6} fill={frame} stroke={shade(frame, -0.5)} strokeWidth={0.7} />
      <circle cx={-1.2} cy={58.8} r={1.4} fill={withAlpha(p.paperBase, 0.6)} />
      {/* frame oval */}
      <ellipse cx={0} cy={-28} rx={40} ry={46} fill={frame} stroke={shade(frame, -0.5)} strokeWidth={1.2} />
      <ellipse cx={0} cy={-28} rx={34} ry={40} fill={shade(frame, -0.08)} stroke={withAlpha(shade(frame, -0.4), 0.5)} strokeWidth={0.8} />
      {/* beaded rim */}
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 37} cy={-28 + Math.sin(a) * 43} r={1.5} fill={shade(frame, -0.22)} />;
      })}
      {/* glass */}
      <ellipse cx={0} cy={-28} rx={30} ry={36} fill={glass} stroke={shade(frame, -0.3)} strokeWidth={1} />
      <path d="M -18 -50 Q -4 -60 10 -52 L -2 -34 Q -14 -34 -18 -50 Z" fill={withAlpha(p.paperBase, 0.65)} />
      <path d="M 4 -34 L 18 -44 L 20 -34 L 10 -24 Z" fill={withAlpha(p.paperBase, 0.35)} />
      <path d="M -10 -20 Q 2 -14 12 -22" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={2} />
      <path d="M -22 -46 Q -26 -28 -20 -10" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={2.4} />
      <ellipse cx={0} cy={-28} rx={30} ry={36} fill="none" stroke={withAlpha(shade(glass, -0.45), 0.4)} strokeWidth={0.8} />
    </g>
  );
};

const FireplaceBellows: ObjectArt = ({ palette: p }) => {
  const board = p.paperWarm;
  const leather = p.accentPrimary;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={58} ry={7} opacity={0.15} />
      <g transform="rotate(-14 0 0)">
        {/* lower board (thickness) */}
        <path d="M -62 -20 Q -80 4 -58 28 L 18 22 Q 38 16 46 4 Q 38 -8 18 -14 Z" fill={shade(board, -0.32)} stroke={shade(board, -0.5)} strokeWidth={0.8} transform="translate(0 6)" />
        {/* pleated leather bag */}
        <path d="M -54 18 L 16 14 L 16 22 L -54 26 Z" fill={leather} stroke={shade(leather, -0.5)} strokeWidth={0.8} />
        {Array.from({ length: 11 }, (_, i) => {
          const x = -52 + i * 6.2;
          return <path key={i} d={`M ${x} 20 L ${x + 3} 15 L ${x + 6} 20`} fill="none" stroke={shade(leather, -0.4)} strokeWidth={1} />;
        })}
        {/* top board */}
        <Piece d="M -62 -24 Q -80 0 -58 22 L 18 16 Q 38 10 46 -2 Q 38 -14 18 -20 Z" fill={board} depth={3} />
        <path d="M -52 -16 Q -64 0 -50 14" fill="none" stroke={withAlpha(p.paperBase, 0.6)} strokeWidth={3.4} strokeLinecap="round" />
        {/* board grain */}
        {[-8, 2, 12].map((y, i) => (
          <path key={y} d={`M -46 ${y} Q -20 ${y - 3} 8 ${y - 6 + i}`} fill="none" stroke={withAlpha(shade(board, -0.38), 0.35)} strokeWidth={0.8} />
        ))}
        {/* hinge strap */}
        <path d="M -26 -16 L -20 8" stroke={brass} strokeWidth={4} strokeLinecap="round" opacity={0.9} />
        <circle cx={-26} cy={-16} r={1.8} fill={shade(brass, -0.35)} />
        <circle cx={-20} cy={8} r={1.8} fill={shade(brass, -0.35)} />
        {/* rivets */}
        {[
          [-56, -12],
          [-44, -18],
          [-28, -20],
          [-10, -18],
          [8, -14],
          [22, -10],
          [-56, 14],
          [-42, 18],
          [-24, 19],
          [-6, 17],
          [10, 13],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.7} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.4} />
        ))}
        {/* nozzle */}
        <Piece d={polyPath([[44, -8], [74, -12], [76, -3], [44, 4]])} fill={brass} depth={2} />
        <rect x={42} y={-10} width={6} height={16} rx={2} fill={shade(brass, -0.15)} stroke={shade(brass, -0.5)} strokeWidth={0.6} />
        <line x1={48} y1={-9} x2={72} y2={-11.5} stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={1.2} />
        {/* handle */}
        <path d="M -62 -20 L -84 -22 L -88 -8 L -82 4 L -58 6" fill="none" stroke={shade(p.paperDark, 0.1)} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -62 -20 L -84 -22 L -88 -8 L -82 4 L -58 6" fill="none" stroke={withAlpha(p.paperBase, 0.3)} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={-92} y={-16} width={9} height={18} rx={4} fill={p.paperDark} stroke={shade(p.paperDark, -0.45)} strokeWidth={0.6} />
      </g>
    </g>
  );
};

const ClothesIron: ObjectArt = ({ palette: p }) => {
  const iron = p.paperDark;
  const brass = p.goldHighlight;
  return (
    <g>
      <Ground p={p} rx={50} ry={7} opacity={0.17} />
      {/* handle */}
      <path d="M -30 2 Q -34 -32 0 -35 Q 34 -32 30 2" fill="none" stroke={shade(iron, 0.05)} strokeWidth={9} strokeLinecap="round" />
      <path d="M -30 2 Q -34 -32 0 -35 Q 34 -32 30 2" fill="none" stroke={withAlpha(p.paperBase, 0.35)} strokeWidth={1.8} strokeLinecap="round" />
      <rect x={-14} y={-42} width={28} height={9} rx={4} fill={shade(iron, 0.18)} stroke={shade(iron, -0.4)} strokeWidth={0.7} />
      <path d="M -9 -40 Q 0 -38 9 -40" fill="none" stroke={withAlpha(p.paperBase, 0.45)} strokeWidth={1.4} />
      <rect x={-27} y={-6} width={7} height={12} rx={2} fill={brass} opacity={0.9} />
      <rect x={20} y={-6} width={7} height={12} rx={2} fill={brass} opacity={0.9} />
      {/* body */}
      <Piece d="M -52 18 L 44 18 L 50 8 Q 34 -4 6 -4 L -40 0 Q -54 6 -52 18 Z" fill={iron} depth={4} />
      <path d="M -46 12 Q -34 4 -12 4" fill="none" stroke={withAlpha(shade(iron, 0.35), 0.45)} strokeWidth={3} strokeLinecap="round" />
      <path d="M -48 16 L 42 16" stroke={withAlpha(shade(iron, -0.4), 0.5)} strokeWidth={1.2} />
      {/* dial */}
      <circle cx={33} cy={9} r={6.6} fill={brass} stroke={shade(brass, -0.5)} strokeWidth={0.8} />
      <circle cx={33} cy={9} r={4.4} fill={shade(brass, -0.18)} />
      <line x1={33} y1={9} x2={36.4} y2={5.6} stroke={p.inkPrimary} strokeWidth={1.3} strokeLinecap="round" />
      <circle cx={33} cy={9} r={1.1} fill={p.inkPrimary} />
      {/* rivets */}
      {[-34, -18, 0, 16].map((x) => (
        <circle key={x} cx={x} cy={14} r={1.4} fill={withAlpha(shade(iron, 0.3), 0.7)} />
      ))}
      {/* sole plate */}
      <Piece d={polyPath([[-70, 24], [-50, 18], [48, 18], [56, 24], [56, 34], [-52, 34]])} fill={shade(iron, -0.2)} depth={3} />
      <path d="M -66 27 L 50 27" stroke={withAlpha(shade(iron, 0.45), 0.55)} strokeWidth={2} />
      <path d="M -64 32 L 52 32" stroke={withAlpha(shade(iron, -0.5), 0.6)} strokeWidth={1.2} />
      <path d="M -68 25 Q -60 20 -48 20 L 44 20" fill="none" stroke={withAlpha(brass, 0.65)} strokeWidth={1.4} />
      {/* steam vents */}
      {[-14, 0, 14].map((x) => (
        <circle key={x} cx={x} cy={31} r={1.3} fill={shade(iron, -0.45)} />
      ))}
    </g>
  );
};

export const HOUSEHOLD_ART: Record<string, ObjectArt> = {
  lantern: Lantern,
  'oil-lamp': OilLamp,
  candle: Candle,
  'candle-holder': CandleHolder,
  teapot: Teapot,
  kettle: Kettle,
  'ceramic-jug': CeramicJug,
  'wooden-bucket': WoodenBucket,
  'iron-key': IronKey,
  'pocket-knife': PocketKnife,
  'sewing-basket': SewingBasket,
  'rocking-chair': RockingChair,
  'grandfather-clock': GrandfatherClock,
  'wooden-crate': WoodenCrate,
  'watering-can': WateringCan,
  'alarm-clock': AlarmClock,
  'hand-mirror': HandMirror,
  'fireplace-bellows': FireplaceBellows,
  'clothes-iron': ClothesIron,
};
