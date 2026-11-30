import React from 'react';
import type { ColorPalette } from '@papercraft/project-schema';
import { mix, shade, withAlpha } from './color';
import { CharacterMotif, CharacterProp, type MotifStyle, type PropStyle } from './props';

/**
 * Detailed paper-craft portrait kit.
 *
 * Portraits are composed inside a 200 x 200 art box centred on the origin
 * (x: -100..100, y: -100..100, negative y is up). A figure is a head-and-
 * shoulders bust: layered paper cut-outs with a warm skin tone, period hair,
 * facial hair, glasses, hat, clothing and a small held prop. A faint motif
 * behind the shoulders hints at the figure's era.
 */

export type SkinTone = 'fair' | 'light' | 'medium' | 'tan' | 'deep';

export type HairStyle =
  | 'short'
  | 'side-part'
  | 'slick'
  | 'curly'
  | 'short-curly'
  | 'long-wavy'
  | 'long-straight'
  | 'bob'
  | 'bun'
  | 'updo'
  | 'ponytail'
  | 'afro'
  | 'bald'
  | 'receding'
  | 'wild'
  | 'pageboy'
  | 'pixie'
  | 'shoulder';

export type BeardStyle =
  | 'none'
  | 'moustache'
  | 'goatee'
  | 'full'
  | 'long'
  | 'stubble'
  | 'sideburns'
  | 'muttonchops'
  | 'van-dyke';

export type GlassesStyle =
  | 'none'
  | 'round'
  | 'rect'
  | 'pince-nez'
  | 'aviator'
  | 'cateye'
  | 'thick';

export type HatStyle = 'none' | 'top-hat' | 'bowler' | 'cap' | 'beret' | 'bonnet' | 'wizard';

export type OutfitStyle =
  | 'suit'
  | 'tweed'
  | 'lab-coat'
  | 'dress'
  | 'uniform'
  | 'turtleneck'
  | 'sweater'
  | 'blouse'
  | 'robe'
  | 'jacket'
  | 'waistcoat';

export type CollarStyle = 'tie' | 'bow-tie' | 'necklace' | 'scarf' | 'open' | 'cravat' | 'none';

export type Expression = 'neutral' | 'smile' | 'stern' | 'thoughtful' | 'amazed';

export type FaceShape = 'oval' | 'round' | 'long' | 'square' | 'heart';

export type HairColorName =
  | 'black'
  | 'dark-brown'
  | 'brown'
  | 'auburn'
  | 'blonde'
  | 'grey'
  | 'white'
  | 'silver'
  | 'red';

export type OutfitColorKey =
  | 'paperBase'
  | 'paperWarm'
  | 'paperDark'
  | 'inkPrimary'
  | 'inkSecondary'
  | 'accentPrimary'
  | 'accentSecondary'
  | 'skyTop'
  | 'skyBottom'
  | 'foliage'
  | 'water'
  | 'goldHighlight';

export interface CharacterLook {
  face?: FaceShape;
  skin?: SkinTone;
  hair: HairStyle;
  hairColor?: HairColorName;
  beard?: BeardStyle;
  glasses?: GlassesStyle;
  hat?: HatStyle;
  outfit: OutfitStyle;
  outfitColor?: OutfitColorKey;
  trimColor?: OutfitColorKey;
  collar?: CollarStyle;
  expression?: Expression;
  prop?: PropStyle;
  motif?: MotifStyle;
  age?: 'young' | 'middle' | 'old';
}

export interface PortraitProps {
  look: CharacterLook;
  palette: ColorPalette;
  /** Unique id used to scope clip paths when several portraits share a page. */
  uid: string;
}

const FACE: Record<FaceShape, { w: number; h: number; jaw: number }> = {
  oval: { w: 35, h: 45, jaw: 1 },
  round: { w: 38, h: 42, jaw: 0.9 },
  long: { w: 32, h: 47, jaw: 0.96 },
  square: { w: 37, h: 43, jaw: 1.12 },
  heart: { w: 36, h: 45, jaw: 0.82 },
};

const SKIN_AMOUNT: Record<SkinTone, number> = {
  fair: 0.08,
  light: 0.16,
  medium: 0.34,
  tan: 0.52,
  deep: 0.74,
};

const HAIR: Record<HairColorName, (p: ColorPalette) => string> = {
  black: (p) => shade(p.inkPrimary, 0.04),
  'dark-brown': (p) => mix(p.inkPrimary, p.paperDark, 0.42),
  brown: (p) => mix(p.paperDark, p.inkPrimary, 0.28),
  auburn: (p) => mix(p.accentPrimary, p.inkPrimary, 0.5),
  blonde: (p) => mix(p.goldHighlight, p.paperBase, 0.32),
  grey: (p) => mix(p.inkSecondary, p.paperDark, 0.42),
  white: (p) => mix(p.paperBase, p.inkSecondary, 0.2),
  silver: (p) => mix(p.skyTop, p.inkSecondary, 0.34),
  red: (p) => mix(p.accentPrimary, p.paperDark, 0.12),
};

function facePath(w: number, h: number, jaw: number): string {
  const cy = -18;
  const top = cy - h;
  const bottom = cy + h;
  return [
    `M 0 ${top}`,
    `C ${w * 0.56} ${top} ${w} ${cy - h * 0.5} ${w} ${cy - h * 0.06}`,
    `C ${w} ${cy + h * 0.4} ${w * 0.78 * jaw} ${cy + h * 0.82} 0 ${bottom}`,
    `C ${-w * 0.78 * jaw} ${cy + h * 0.82} ${-w} ${cy + h * 0.4} ${-w} ${cy - h * 0.06}`,
    `C ${-w} ${cy - h * 0.5} ${-w * 0.56} ${top} 0 ${top} Z`,
  ].join(' ');
}

/* ------------------------------------------------------------------ */
/* Hair                                                               */
/* ------------------------------------------------------------------ */

const HairBack: React.FC<{ style: HairStyle; w: number; h: number; fill: string; dark: string }> = ({
  style,
  w,
  h,
  fill,
  dark,
}) => {
  const cy = -18;
  const top = cy - h;
  switch (style) {
    case 'long-wavy':
      return (
        <g>
          <path
            d={`M ${-w - 1} ${cy - h * 0.5} C ${-w - 12} ${cy - h * 0.1} ${-w - 16} ${cy + h * 0.8} ${-w - 10} ${cy + h * 1.75} Q ${-w * 0.55} ${cy + h * 1.92} ${-w * 0.2} ${cy + h * 1.7} Q 0 ${cy + h * 1.86} ${w * 0.2} ${cy + h * 1.7} Q ${w * 0.55} ${cy + h * 1.92} ${w + 10} ${cy + h * 1.75} C ${w + 16} ${cy + h * 0.8} ${w + 12} ${cy - h * 0.1} ${w + 1} ${cy - h * 0.5} Q 0 ${cy - h * 0.78} ${-w - 1} ${cy - h * 0.5} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={1}
          />
          {[-0.72, -0.3, 0.3, 0.72].map((t, i) => (
            <path
              key={i}
              d={`M ${w * t} ${cy + h * 0.2} Q ${w * (t + 0.08)} ${cy + h * 0.8} ${w * (t - 0.04)} ${cy + h * 1.2}`}
              fill="none"
              stroke={withAlpha(dark, 0.35)}
              strokeWidth={1.3}
            />
          ))}
          <path d={`M ${-w - 6} ${cy - h * 0.2} Q ${-w - 10} ${cy + h * 0.5} ${-w - 4} ${cy + h * 1.05}`} fill="none" stroke={withAlpha(shade(fill, 0.24), 0.35)} strokeWidth={2} />
          <path d={`M ${w + 6} ${cy - h * 0.2} Q ${w + 10} ${cy + h * 0.5} ${w + 4} ${cy + h * 1.05}`} fill="none" stroke={withAlpha(shade(fill, 0.24), 0.3)} strokeWidth={2} />
        </g>
      );
    case 'long-straight':
      return (
        <g>
          <path
            d={`M ${-w - 3} ${top + 20} L ${-w - 14} 86 L ${-w + 10} 86 L ${-w + 8} ${cy + 8} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={1}
          />
          <path
            d={`M ${w + 3} ${top + 20} L ${w + 14} 86 L ${w - 10} 86 L ${w - 8} ${cy + 8} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={1}
          />
        </g>
      );
    case 'bob':
      return (
        <path
          d={`M ${-w - 6} ${top + 26} Q ${-w - 16} ${cy + 20} ${-w - 2} ${cy + h * 0.7} Q 0 ${cy + h * 0.9} ${w + 2} ${cy + h * 0.7} Q ${w + 16} ${cy + 20} ${w + 6} ${top + 26} Z`}
          fill={fill}
          stroke={dark}
          strokeWidth={1}
        />
      );
    case 'bun':
      return (
        <g>
          <circle cx={w * 0.35} cy={top + 2} r={15} fill={fill} stroke={dark} strokeWidth={1} />
          <circle cx={w * 0.35} cy={top + 2} r={8} fill={withAlpha(dark, 0.35)} />
        </g>
      );
    case 'updo':
      return (
        <g>
          <path d={`M ${-w * 0.8} ${top + 16} Q 0 ${top - 34} ${w * 0.8} ${top + 16} Q 0 ${top - 4} ${-w * 0.8} ${top + 16} Z`} fill={fill} stroke={dark} strokeWidth={1} />
          <circle cx={0} cy={top - 8} r={16} fill={fill} stroke={dark} strokeWidth={1} />
        </g>
      );
    case 'ponytail':
      return (
        <path
          d={`M ${w * 0.6} ${top + 12} Q ${w + 26} ${cy} ${w + 20} ${cy + 40} Q ${w + 14} ${cy + 58} ${w + 4} ${cy + 46} Q ${w + 12} ${cy + 14} ${w * 0.5} ${top + 20} Z`}
          fill={fill}
          stroke={dark}
          strokeWidth={1}
        />
      );
    case 'afro':
      return (
        <g fill={fill} stroke={dark} strokeWidth={0.8}>
          {[
            [-w * 0.75, top + 18, 20],
            [-w * 0.3, top - 2, 22],
            [w * 0.3, top - 2, 22],
            [w * 0.75, top + 18, 20],
            [-w - 4, cy - 10, 16],
            [w + 4, cy - 10, 16],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
        </g>
      );
    case 'shoulder':
      return (
        <path
          d={`M ${-w - 4} ${top + 24} Q ${-w - 14} ${cy + 24} ${-w - 6} ${cy + 54} Q 0 ${cy + 64} ${w + 6} ${cy + 54} Q ${w + 14} ${cy + 24} ${w + 4} ${top + 24} Z`}
          fill={fill}
          stroke={dark}
          strokeWidth={1}
        />
      );
    default:
      return null;
  }
};

const HairFront: React.FC<{ style: HairStyle; w: number; h: number; fill: string; light: string; dark: string }> = ({
  style,
  w,
  h,
  fill,
  light,
  dark,
}) => {
  const cy = -18;
  const top = cy - h;
  const hairline = cy - h * 0.56;

  const dome = `M ${-w - 1} ${cy - h * 0.05} C ${-w - 3} ${top - 2} ${w + 3} ${top - 2} ${w + 1} ${cy - h * 0.05} C ${w * 0.62} ${hairline - 5} ${w * 0.22} ${hairline + 6} 0 ${hairline + 4} C ${-w * 0.22} ${hairline + 6} ${-w * 0.62} ${hairline - 5} ${-w - 1} ${cy - h * 0.05} Z`;

  const sideburns = (
    <g fill={fill}>
      <path d={`M ${-w + 1} ${cy - h * 0.14} Q ${-w - 3} ${cy + h * 0.06} ${-w + 2} ${cy + h * 0.2} L ${-w + 8} ${cy + h * 0.17} Q ${-w + 6} ${cy + h * 0.02} ${-w + 6} ${cy - h * 0.12} Z`} />
      <path d={`M ${w - 1} ${cy - h * 0.14} Q ${w + 3} ${cy + h * 0.06} ${w - 2} ${cy + h * 0.2} L ${w - 8} ${cy + h * 0.17} Q ${w - 6} ${cy + h * 0.02} ${w - 6} ${cy - h * 0.12} Z`} />
    </g>
  );

  switch (style) {
    case 'bald':
      return (
        <g fill={fill} stroke={dark} strokeWidth={0.8}>
          <path d={`M ${-w} ${cy - h * 0.18} Q ${-w - 4} ${cy - h * 0.05} ${-w + 3} ${cy + h * 0.12} L ${-w + 8} ${cy - h * 0.2} Z`} />
          <path d={`M ${w} ${cy - h * 0.18} Q ${w + 4} ${cy - h * 0.05} ${w - 3} ${cy + h * 0.12} L ${w - 8} ${cy - h * 0.2} Z`} />
        </g>
      );
    case 'receding':
      return (
        <g>
          <path
            d={`M ${-w - 2} ${cy - h * 0.18} C ${-w - 9} ${cy - h * 0.44} ${-w * 0.78} ${top + 8} ${-w * 0.5} ${top + 2} L ${-w * 0.54} ${hairline - 3} C ${-w * 0.74} ${hairline + 1} ${-w * 0.9} ${cy - h * 0.1} ${-w - 2} ${cy - h * 0.18} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={0.9}
          />
          <path
            d={`M ${w + 2} ${cy - h * 0.18} C ${w + 9} ${cy - h * 0.44} ${w * 0.78} ${top + 8} ${w * 0.5} ${top + 2} L ${w * 0.54} ${hairline - 3} C ${w * 0.74} ${hairline + 1} ${w * 0.9} ${cy - h * 0.1} ${w + 2} ${cy - h * 0.18} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={0.9}
          />
          <path d={`M ${-w * 0.9} ${cy - h * 0.12} Q ${-w * 0.74} ${top + 14} ${-w * 0.52} ${top + 8}`} fill="none" stroke={withAlpha(light, 0.45)} strokeWidth={2} />
          <path d={`M ${w * 0.9} ${cy - h * 0.12} Q ${w * 0.74} ${top + 14} ${w * 0.52} ${top + 8}`} fill="none" stroke={withAlpha(light, 0.35)} strokeWidth={2} />
          {sideburns}
        </g>
      );
    case 'curly':
    case 'short-curly':
    case 'afro':
      return (
        <g fill={fill} stroke={dark} strokeWidth={0.8}>
          {Array.from({ length: style === 'afro' ? 11 : 9 }, (_, i) => {
            const a = Math.PI + (i / (style === 'afro' ? 10 : 8)) * Math.PI;
            const rr = style === 'afro' ? 14 : 10;
            return (
              <circle
                key={i}
                cx={Math.cos(a) * (w + (style === 'afro' ? 3 : 0)) * 0.92}
                cy={cy - h * 0.12 + Math.sin(a) * h * 0.58}
                r={rr}
              />
            );
          })}
        </g>
      );
    case 'wild':
      return (
        <path
          d={`M ${-w - 2} ${cy - h * 0.12} L ${-w - 8} ${top + 30} L ${-w * 0.6} ${top + 22} L ${-w * 0.5} ${top - 6} L ${-w * 0.16} ${top + 12} L ${0} ${top - 10} L ${w * 0.18} ${top + 12} L ${w * 0.5} ${top - 4} L ${w * 0.62} ${top + 24} L ${w + 6} ${top + 28} L ${w + 2} ${cy - h * 0.12} Q 0 ${hairline + 4} ${-w - 2} ${cy - h * 0.12} Z`}
          fill={fill}
          stroke={dark}
          strokeWidth={0.9}
        />
      );
    case 'slick':
      return (
        <g>
          <path d={dome} fill={fill} stroke={dark} strokeWidth={0.9} />
          <path d={`M ${-w * 0.9} ${hairline + 2} Q ${-w * 0.2} ${top + 4} ${w * 0.5} ${hairline - 4}`} fill="none" stroke={light} strokeWidth={2} opacity={0.55} />
          <path d={`M ${-w * 0.2} ${top + 8} Q ${w * 0.3} ${top + 12} ${w * 0.5} ${hairline - 4}`} fill="none" stroke={dark} strokeWidth={1.1} opacity={0.6} />
          {sideburns}
        </g>
      );
    case 'side-part':
      return (
        <g>
          <path d={dome} fill={fill} stroke={dark} strokeWidth={0.9} />
          <path d={`M ${-w * 0.34} ${top + 4} Q ${-w * 0.02} ${top + 22} ${w * 0.66} ${hairline - 2}`} fill="none" stroke={dark} strokeWidth={1.3} opacity={0.7} />
          <path d={`M ${-w * 0.94} ${hairline} Q ${-w * 0.6} ${top + 14} ${-w * 0.3} ${top + 8}`} fill="none" stroke={light} strokeWidth={2.2} opacity={0.45} />
          {sideburns}
        </g>
      );
    case 'pageboy':
      return (
        <g>
          <path d={dome} fill={fill} stroke={dark} strokeWidth={0.9} />
          <path d={`M ${-w * 0.8} ${hairline - 4} Q 0 ${hairline + 18} ${w * 0.8} ${hairline - 4} Q 0 ${hairline - 18} ${-w * 0.8} ${hairline - 4} Z`} fill={fill} stroke={dark} strokeWidth={0.8} />
        </g>
      );
    case 'pixie':
      return (
        <g>
          <path d={dome} fill={fill} stroke={dark} strokeWidth={0.9} />
          <path d={`M ${-w * 0.7} ${hairline} L ${-w * 0.5} ${hairline - 10} L ${-w * 0.3} ${hairline + 2} L ${-w * 0.05} ${hairline - 8} L ${w * 0.2} ${hairline + 3} L ${w * 0.5} ${hairline - 9} L ${w * 0.7} ${hairline} Q 0 ${hairline - 4} ${-w * 0.7} ${hairline} Z`} fill={fill} />
          {sideburns}
        </g>
      );
    case 'long-wavy':
      return (
        <g>
          <path
            d={`M 0 ${top + 2} C ${-w * 0.5} ${top - 2} ${-w - 2} ${cy - h * 0.55} ${-w - 1} ${cy - h * 0.02} C ${-w * 0.82} ${hairline + 3} ${-w * 0.42} ${hairline + 7} ${-w * 0.13} ${hairline - 1} C ${-w * 0.06} ${top + 20} ${w * 0.06} ${top + 20} ${w * 0.13} ${hairline - 1} C ${w * 0.42} ${hairline + 7} ${w * 0.82} ${hairline + 3} ${w + 1} ${cy - h * 0.02} C ${w + 2} ${cy - h * 0.55} ${w * 0.5} ${top - 2} 0 ${top + 2} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={0.9}
          />
          <path d={`M 0 ${top + 3} L 0 ${hairline - 2}`} stroke={dark} strokeWidth={1.3} opacity={0.7} />
          <path d={`M ${-w * 0.12} ${top + 20} Q ${-w * 0.4} ${top + 30} ${-w * 0.62} ${hairline + 2}`} fill="none" stroke={light} strokeWidth={2.2} opacity={0.5} />
          <path d={`M ${w * 0.12} ${top + 20} Q ${w * 0.4} ${top + 30} ${w * 0.62} ${hairline + 2}`} fill="none" stroke={light} strokeWidth={2} opacity={0.4} />
          <path d={`M ${-w + 2} ${cy + h * 0.15} Q ${-w - 7} ${cy + h * 0.85} ${-w - 1} ${cy + h * 1.5}`} fill="none" stroke={fill} strokeWidth={9} strokeLinecap="round" />
          <path d={`M ${w - 2} ${cy + h * 0.15} Q ${w + 7} ${cy + h * 0.85} ${w + 1} ${cy + h * 1.5}`} fill="none" stroke={fill} strokeWidth={9} strokeLinecap="round" />
          <path d={`M ${-w + 3} ${cy + h * 0.2} Q ${-w - 5} ${cy + h * 0.85} ${-w} ${cy + h * 1.45}`} fill="none" stroke={withAlpha(light, 0.4)} strokeWidth={2.4} strokeLinecap="round" />
          <path d={`M ${w - 3} ${cy + h * 0.2} Q ${w + 5} ${cy + h * 0.85} ${w} ${cy + h * 1.45}`} fill="none" stroke={withAlpha(light, 0.3)} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    case 'bun':
    case 'updo':
    case 'long-straight':
    case 'shoulder':
    case 'ponytail':
      return (
        <g>
          <path d={dome} fill={fill} stroke={dark} strokeWidth={0.9} />
          <path d={`M ${-w * 0.86} ${hairline + 2} Q ${-w * 0.1} ${top + 8} ${w * 0.82} ${hairline}`} fill="none" stroke={light} strokeWidth={2} opacity={0.4} />
        </g>
      );
    default:
      return (
        <g>
          <path d={dome} fill={fill} stroke={dark} strokeWidth={0.9} />
          <path d={`M ${-w * 0.8} ${hairline + 1} Q 0 ${top + 8} ${w * 0.8} ${hairline}`} fill="none" stroke={light} strokeWidth={2} opacity={0.4} />
          <path d={`M ${-w * 0.55} ${hairline} Q ${-w * 0.5} ${hairline + 10} ${-w * 0.4} ${hairline + 14}`} fill="none" stroke={dark} strokeWidth={1.1} opacity={0.55} />
          <path d={`M ${-w * 0.1} ${hairline - 3} Q ${-w * 0.02} ${hairline + 8} ${w * 0.08} ${hairline + 12}`} fill="none" stroke={dark} strokeWidth={1.1} opacity={0.5} />
          <path d={`M ${w * 0.35} ${hairline - 2} Q ${w * 0.4} ${hairline + 8} ${w * 0.5} ${hairline + 12}`} fill="none" stroke={dark} strokeWidth={1.1} opacity={0.5} />
          {sideburns}
        </g>
      );
  }
};

/* ------------------------------------------------------------------ */
/* Facial hair                                                        */
/* ------------------------------------------------------------------ */

const FacialHair: React.FC<{ style: BeardStyle; w: number; h: number; fill: string; dark: string; light: string }> = ({
  style,
  w,
  h,
  fill,
  dark,
  light,
}) => {
  const cy = -18;
  const mouthY = cy + h * 0.55;
  switch (style) {
    case 'moustache':
      return (
        <g>
          <path d={`M -13 ${mouthY - 8} Q -7 ${mouthY - 13} 0 ${mouthY - 9} Q 7 ${mouthY - 13} 13 ${mouthY - 8} Q 8 ${mouthY - 6} 0 ${mouthY - 7} Q -8 ${mouthY - 6} -13 ${mouthY - 8} Z`} fill={fill} stroke={dark} strokeWidth={0.7} />
          <path d={`M -9 ${mouthY - 9} Q 0 ${mouthY - 12} 9 ${mouthY - 9}`} fill="none" stroke={light} strokeWidth={0.9} opacity={0.5} />
        </g>
      );
    case 'goatee':
      return (
        <g>
          <path d={`M -11 ${mouthY - 8} Q -6 ${mouthY - 13} 0 ${mouthY - 9} Q 6 ${mouthY - 13} 11 ${mouthY - 8} Q 5 ${mouthY - 6} 0 ${mouthY - 7} Q -5 ${mouthY - 6} -11 ${mouthY - 8} Z`} fill={fill} stroke={dark} strokeWidth={0.7} />
          <path d={`M -7 ${mouthY + 8} Q 0 ${mouthY + 4} 7 ${mouthY + 8} Q 6 ${mouthY + 18} 0 ${mouthY + 22} Q -6 ${mouthY + 18} -7 ${mouthY + 8} Z`} fill={fill} stroke={dark} strokeWidth={0.8} />
        </g>
      );
    case 'full':
      return (
        <g>
          <path
            d={`M ${-w * 0.86} ${cy - h * 0.02} Q ${-w * 0.96} ${cy + h * 0.4} ${-w * 0.5} ${cy + h * 0.74} Q 0 ${cy + h * 1.02} ${w * 0.5} ${cy + h * 0.74} Q ${w * 0.96} ${cy + h * 0.4} ${w * 0.86} ${cy - h * 0.02} Q ${w * 0.6} ${cy + h * 0.16} ${w * 0.24} ${cy + h * 0.22} Q 0 ${cy + h * 0.3} ${-w * 0.24} ${cy + h * 0.22} Q ${-w * 0.6} ${cy + h * 0.16} ${-w * 0.86} ${cy - h * 0.02} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={0.9}
          />
          <path d={`M -12 ${mouthY - 8} Q 0 ${mouthY - 13} 12 ${mouthY - 8}`} fill="none" stroke={dark} strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M -w * 0.5 ${cy + h * 0.5} Q 0 ${cy + h * 0.72} ${w * 0.5} ${cy + h * 0.5}`} fill="none" stroke={withAlpha(light, 0.4)} strokeWidth={1.4} />
        </g>
      );
    case 'long':
      return (
        <g>
          <path
            d={`M ${-w * 0.9} ${cy - h * 0.05} Q ${-w * 1.02} ${cy + h * 0.5} ${-w * 0.56} ${cy + h * 0.92} Q ${-w * 0.3} ${cy + h * 1.3} 0 ${cy + h * 1.42} Q ${w * 0.3} ${cy + h * 1.3} ${w * 0.56} ${cy + h * 0.92} Q ${w * 1.02} ${cy + h * 0.5} ${w * 0.9} ${cy - h * 0.05} Q ${w * 0.62} ${cy + h * 0.14} ${w * 0.24} ${cy + h * 0.2} Q 0 ${cy + h * 0.3} ${-w * 0.24} ${cy + h * 0.2} Q ${-w * 0.62} ${cy + h * 0.14} ${-w * 0.9} ${cy - h * 0.05} Z`}
            fill={fill}
            stroke={dark}
            strokeWidth={0.9}
          />
          <path d={`M -12 ${mouthY - 8} Q 0 ${mouthY - 13} 12 ${mouthY - 8}`} fill="none" stroke={dark} strokeWidth={2.4} strokeLinecap="round" />
          {[0.3, 0.55, 0.8].map((t) => (
            <path key={t} d={`M ${-w * 0.4} ${cy + h * t} Q 0 ${cy + h * (t + 0.12)} ${w * 0.4} ${cy + h * t}`} fill="none" stroke={withAlpha(light, 0.35)} strokeWidth={1.2} />
          ))}
        </g>
      );
    case 'stubble':
      return (
        <path
          d={`M ${-w * 0.82} ${cy + h * 0.08} Q ${-w * 0.9} ${cy + h * 0.5} ${-w * 0.44} ${cy + h * 0.78} Q 0 ${cy + h * 0.98} ${w * 0.44} ${cy + h * 0.78} Q ${w * 0.9} ${cy + h * 0.5} ${w * 0.82} ${cy + h * 0.08} Q ${w * 0.5} ${cy + h * 0.3} 0 ${cy + h * 0.34} Q ${-w * 0.5} ${cy + h * 0.3} ${-w * 0.82} ${cy + h * 0.08} Z`}
          fill={withAlpha(fill, 0.45)}
        />
      );
    case 'sideburns':
      return (
        <g fill={fill}>
          <path d={`M ${-w + 1} ${cy - h * 0.22} Q ${-w - 3} ${cy + h * 0.1} ${-w + 4} ${cy + h * 0.3} L ${-w + 11} ${cy + h * 0.22} Q ${-w + 8} ${cy} ${-w + 8} ${cy - h * 0.2} Z`} />
          <path d={`M ${w - 1} ${cy - h * 0.22} Q ${w + 3} ${cy + h * 0.1} ${w - 4} ${cy + h * 0.3} L ${w - 11} ${cy + h * 0.22} Q ${w - 8} ${cy} ${w - 8} ${cy - h * 0.2} Z`} />
        </g>
      );
    case 'muttonchops':
      return (
        <g fill={fill} stroke={dark} strokeWidth={0.8}>
          <path d={`M ${-w * 0.98} ${cy - h * 0.24} Q ${-w * 1.02} ${cy + h * 0.16} ${-w * 0.74} ${cy + h * 0.3} Q ${-w * 0.62} ${cy + h * 0.14} ${-w * 0.66} ${cy - h * 0.02} Z`} />
          <path d={`M ${w * 0.98} ${cy - h * 0.24} Q ${w * 1.02} ${cy + h * 0.16} ${w * 0.74} ${cy + h * 0.3} Q ${w * 0.62} ${cy + h * 0.14} ${w * 0.66} ${cy - h * 0.02} Z`} />
          <path d={`M -11 ${mouthY - 8} Q 0 ${mouthY - 13} 11 ${mouthY - 8} Q 5 ${mouthY - 5} 0 ${mouthY - 6} Q -5 ${mouthY - 5} -11 ${mouthY - 8} Z`} />
        </g>
      );
    case 'van-dyke':
      return (
        <g>
          <path d={`M -12 ${mouthY - 8} Q 0 ${mouthY - 14} 12 ${mouthY - 8} Q 6 ${mouthY - 4} 0 ${mouthY - 6} Q -6 ${mouthY - 4} -12 ${mouthY - 8} Z`} fill={fill} stroke={dark} strokeWidth={0.7} />
          <path d={`M -7 ${mouthY + 7} Q 0 ${mouthY + 3} 7 ${mouthY + 7} Q 5 ${mouthY + 20} 0 ${mouthY + 26} Q -5 ${mouthY + 20} -7 ${mouthY + 7} Z`} fill={fill} stroke={dark} strokeWidth={0.8} />
        </g>
      );
    default:
      return null;
  }
};

/* ------------------------------------------------------------------ */
/* Glasses                                                            */
/* ------------------------------------------------------------------ */

const Glasses: React.FC<{ style: GlassesStyle; p: ColorPalette; eyeX: number; eyeY: number }> = ({ style, p, eyeX, eyeY }) => {
  if (style === 'none') return null;
  const frame = shade(p.inkPrimary, 0.16);
  const glint = withAlpha(p.paperBase, 0.5);
  const lens = withAlpha(p.skyTop, 0.22);
  const bridge = (
    <path d={`M ${-eyeX + 8} ${eyeY - 1} Q 0 ${eyeY - 6} ${eyeX - 8} ${eyeY - 1}`} fill="none" stroke={frame} strokeWidth={1.8} />
  );
  const temples = (
    <>
      <path d={`M ${-eyeX - 9} ${eyeY - 1} Q ${-eyeX - 20} ${eyeY} ${-eyeX - 26} ${eyeY + 4}`} fill="none" stroke={frame} strokeWidth={1.6} />
      <path d={`M ${eyeX + 9} ${eyeY - 1} Q ${eyeX + 20} ${eyeY} ${eyeX + 26} ${eyeY + 4}`} fill="none" stroke={frame} strokeWidth={1.6} />
    </>
  );

  switch (style) {
    case 'round':
      return (
        <g>
          <circle cx={-eyeX} cy={eyeY} r={10.5} fill={lens} stroke={frame} strokeWidth={2.1} />
          <circle cx={eyeX} cy={eyeY} r={10.5} fill={lens} stroke={frame} strokeWidth={2.1} />
          {bridge}
          {temples}
          <path d={`M ${-eyeX - 5} ${eyeY - 5} l 4 -3`} stroke={glint} strokeWidth={1.6} strokeLinecap="round" />
          <path d={`M ${eyeX - 5} ${eyeY - 5} l 4 -3`} stroke={glint} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      );
    case 'rect':
      return (
        <g>
          <rect x={-eyeX - 11} y={eyeY - 8} width={22} height={16} rx={3} fill={lens} stroke={frame} strokeWidth={2} />
          <rect x={eyeX - 11} y={eyeY - 8} width={22} height={16} rx={3} fill={lens} stroke={frame} strokeWidth={2} />
          {bridge}
          {temples}
          <path d={`M ${-eyeX - 7} ${eyeY - 4} h 6`} stroke={glint} strokeWidth={1.4} strokeLinecap="round" />
          <path d={`M ${eyeX - 7} ${eyeY - 4} h 6`} stroke={glint} strokeWidth={1.4} strokeLinecap="round" />
        </g>
      );
    case 'thick':
      return (
        <g>
          <rect x={-eyeX - 12} y={eyeY - 9} width={24} height={18} rx={4} fill={lens} stroke={frame} strokeWidth={3.2} />
          <rect x={eyeX - 12} y={eyeY - 9} width={24} height={18} rx={4} fill={lens} stroke={frame} strokeWidth={3.2} />
          {bridge}
          {temples}
        </g>
      );
    case 'pince-nez':
      return (
        <g>
          <circle cx={-eyeX} cy={eyeY} r={8.5} fill={lens} stroke={frame} strokeWidth={1.7} />
          <circle cx={eyeX} cy={eyeY} r={8.5} fill={lens} stroke={frame} strokeWidth={1.7} />
          <path d={`M ${-eyeX + 7} ${eyeY} Q 0 ${eyeY - 3} ${eyeX - 7} ${eyeY}`} fill="none" stroke={frame} strokeWidth={1.6} />
          <path d={`M ${eyeX + 8} ${eyeY} Q ${eyeX + 18} ${eyeY + 16} ${eyeX + 10} ${eyeY + 30}`} fill="none" stroke={withAlpha(frame, 0.7)} strokeWidth={1} strokeDasharray="2 2" />
        </g>
      );
    case 'aviator':
      return (
        <g>
          <path d={`M ${-eyeX - 11} ${eyeY - 8} Q ${-eyeX} ${eyeY - 13} ${-eyeX + 11} ${eyeY - 8} Q ${-eyeX + 10} ${eyeY + 9} ${-eyeX} ${eyeY + 11} Q ${-eyeX - 10} ${eyeY + 9} ${-eyeX - 11} ${eyeY - 8} Z`} fill={lens} stroke={frame} strokeWidth={2} />
          <path d={`M ${eyeX - 11} ${eyeY - 8} Q ${eyeX} ${eyeY - 13} ${eyeX + 11} ${eyeY - 8} Q ${eyeX + 10} ${eyeY + 9} ${eyeX} ${eyeY + 11} Q ${eyeX - 10} ${eyeY + 9} ${eyeX - 11} ${eyeY - 8} Z`} fill={lens} stroke={frame} strokeWidth={2} />
          {bridge}
          {temples}
        </g>
      );
    case 'cateye':
      return (
        <g>
          <path d={`M ${-eyeX - 12} ${eyeY - 8} Q ${-eyeX - 2} ${eyeY - 12} ${-eyeX + 11} ${eyeY - 9} Q ${-eyeX + 12} ${eyeY + 7} ${-eyeX} ${eyeY + 8} Q ${-eyeX - 11} ${eyeY + 7} ${-eyeX - 12} ${eyeY - 8} Z`} fill={lens} stroke={frame} strokeWidth={2} />
          <path d={`M ${eyeX + 12} ${eyeY - 8} Q ${eyeX + 2} ${eyeY - 12} ${eyeX - 11} ${eyeY - 9} Q ${eyeX - 12} ${eyeY + 7} ${eyeX} ${eyeY + 8} Q ${eyeX + 11} ${eyeY + 7} ${eyeX + 12} ${eyeY - 8} Z`} fill={lens} stroke={frame} strokeWidth={2} />
          {bridge}
          {temples}
        </g>
      );
    default:
      return null;
  }
};

/* ------------------------------------------------------------------ */
/* Hats                                                               */
/* ------------------------------------------------------------------ */

const Hat: React.FC<{ style: HatStyle; p: ColorPalette; w: number; h: number }> = ({ style, p, w, h }) => {
  if (style === 'none') return null;
  const cy = -18;
  const top = cy - h;
  const dark = p.inkPrimary;
  const felt = p.inkSecondary;

  switch (style) {
    case 'top-hat':
      return (
        <g>
          <rect x={-w * 0.55} y={top - 46} width={w * 1.1} height={48} rx={3} fill={dark} stroke={shade(dark, 0.2)} strokeWidth={1} />
          <rect x={-w * 0.55} y={top - 8} width={w * 1.1} height={7} fill={p.accentPrimary} opacity={0.85} />
          <ellipse cx={0} cy={top - 1} rx={w * 1.18} ry={7} fill={dark} />
          <path d={`M ${-w * 0.45} ${top - 42} V ${top - 6}`} stroke={withAlpha(p.paperBase, 0.25)} strokeWidth={2} />
        </g>
      );
    case 'bowler':
      return (
        <g>
          <path d={`M ${-w * 0.9} ${top + 2} Q ${-w * 0.9} ${top - 30} 0 ${top - 32} Q ${w * 0.9} ${top - 30} ${w * 0.9} ${top + 2} Z`} fill={dark} stroke={shade(dark, 0.2)} strokeWidth={1} />
          <ellipse cx={0} cy={top + 2} rx={w * 1.12} ry={6} fill={dark} />
          <path d={`M ${-w * 0.72} ${top - 8} Q 0 ${top - 20} ${w * 0.72} ${top - 8}`} fill="none" stroke={withAlpha(p.paperBase, 0.22)} strokeWidth={2} />
        </g>
      );
    case 'cap':
      return (
        <g>
          <path d={`M ${-w * 0.9} ${top + 4} Q ${-w * 0.6} ${top - 26} ${w * 0.2} ${top - 24} Q ${w * 0.95} ${top - 22} ${w * 0.9} ${top + 2} Z`} fill={felt} stroke={shade(felt, -0.3)} strokeWidth={1} />
          <path d={`M ${w * 0.5} ${top + 2} Q ${w * 1.2} ${top + 2} ${w * 1.15} ${top + 8} Q ${w * 0.7} ${top + 10} ${w * 0.4} ${top + 7} Z`} fill={shade(felt, -0.2)} />
          <circle cx={0} cy={top - 24} r={2.4} fill={p.goldHighlight} />
        </g>
      );
    case 'beret':
      return (
        <g transform={`rotate(-8 0 ${top})`}>
          <ellipse cx={0} cy={top - 4} rx={w * 1.02} ry={18} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={1} />
          <path d={`M ${-w * 0.7} ${top - 10} Q 0 ${top - 24} ${w * 0.7} ${top - 12}`} fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={2} />
          <circle cx={0} cy={top - 22} r={3.4} fill={shade(p.accentPrimary, -0.2)} />
        </g>
      );
    case 'bonnet':
      return (
        <g>
          <path d={`M ${-w * 1.05} ${top + 16} Q ${-w * 1.15} ${cy + 8} ${-w * 0.6} ${cy + 24} L ${-w * 0.6} ${top + 10} Z`} fill={p.accentPrimary} />
          <path d={`M ${w * 1.05} ${top + 16} Q ${w * 1.15} ${cy + 8} ${w * 0.6} ${cy + 24} L ${w * 0.6} ${top + 10} Z`} fill={p.accentPrimary} />
          <path d={`M ${-w * 1.02} ${top + 16} Q 0 ${top - 16} ${w * 1.02} ${top + 16} Q 0 ${top + 4} ${-w * 1.02} ${top + 16} Z`} fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={1} />
          <path d={`M ${-w * 0.8} ${top + 6} Q 0 ${top - 8} ${w * 0.8} ${top + 6}`} fill="none" stroke={withAlpha(p.paperBase, 0.5)} strokeWidth={2} />
        </g>
      );
    case 'wizard':
      return (
        <g>
          <path d={`M ${-w * 1.05} ${top + 4} Q 0 ${top - 4} ${w * 1.05} ${top + 4} L ${w * 0.16} ${top - 70} Q ${-w * 0.1} ${top - 60} ${-w * 0.2} ${top - 74} Z`} fill={p.accentSecondary} stroke={shade(p.accentSecondary, -0.4)} strokeWidth={1} />
          <path d={`M ${-w * 0.5} ${top - 4} Q 0 ${top - 12} ${w * 0.5} ${top - 4}`} fill="none" stroke={p.goldHighlight} strokeWidth={2.4} />
          <circle cx={-w * 0.2} cy={top - 40} r={3} fill={p.goldHighlight} />
        </g>
      );
    default:
      return null;
  }
};

/* ------------------------------------------------------------------ */
/* Bust / clothing                                                    */
/* ------------------------------------------------------------------ */

const Bust: React.FC<{ look: CharacterLook; p: ColorPalette; skin: string }> = ({ look, p, skin }) => {
  const coat = p[look.outfitColor ?? 'accentSecondary'];
  const trim = p[look.trimColor ?? 'paperBase'];
  const dark = shade(coat, -0.35);
  const light = shade(coat, 0.18);
  const collar = look.collar ?? 'tie';
  const outfit = look.outfit;

  const shoulders =
    outfit === 'dress'
      ? 'M -92 100 L -92 90 Q -90 70 -66 60 Q -40 52 -24 48 L -20 38 Q 0 32 20 38 L 24 48 Q 40 52 66 60 Q 90 70 92 90 L 92 100 Z'
      : 'M -92 100 L -92 88 Q -90 64 -62 54 Q -40 47 -24 44 L -24 36 L 24 36 L 24 44 Q 40 47 62 54 Q 90 64 92 88 L 92 100 Z';

  return (
    <g>
      {/* shoulder slab with paper thickness */}
      <path d={shoulders} transform="translate(3 5)" fill={shade(coat, -0.55)} opacity={0.35} />
      <path d={shoulders} fill={coat} />
      <path d={shoulders} fill="none" stroke={shade(coat, 0.35)} strokeWidth={1} opacity={0.45} />
      <path d="M -92 88 Q -90 64 -62 54 Q -40 47 -24 44" fill="none" stroke={withAlpha(light, 0.5)} strokeWidth={2.2} />
      <path d="M 92 88 Q 90 64 62 54 Q 40 47 24 44" fill="none" stroke={withAlpha(dark, 0.5)} strokeWidth={2} />

      {/* lapels sit under the shirt so the collar opening stays visible */}
      {(outfit === 'suit' || outfit === 'tweed') && (
        <g>
          <path d="M -24 44 L -4 82 L 2 52 Z" fill={shade(coat, -0.2)} />
          <path d="M 24 44 L 4 82 L -2 52 Z" fill={shade(coat, -0.2)} />
          <path d="M -24 44 L -4 82" fill="none" stroke={withAlpha(light, 0.35)} strokeWidth={1.1} />
          <path d="M 24 44 L 4 82" fill="none" stroke={withAlpha(dark, 0.5)} strokeWidth={1.1} />
          {outfit === 'tweed' &&
            Array.from({ length: 14 }, (_, i) => (
              <line
                key={i}
                x1={-80 + (i % 7) * 24}
                y1={62 + Math.floor(i / 7) * 18}
                x2={-72 + (i % 7) * 24}
                y2={58 + Math.floor(i / 7) * 18}
                stroke={withAlpha(light, 0.35)}
                strokeWidth={1}
              />
            ))}
        </g>
      )}

      {outfit === 'dress' && (
        <g>
          <path d="M -20 38 Q 0 30 20 38 L 24 50 Q 0 44 -24 50 Z" fill={trim} />
          <path d="M -20 40 Q 0 34 20 40" fill="none" stroke={withAlpha(shade(trim, -0.35), 0.6)} strokeWidth={1} strokeDasharray="2 2" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={0} cy={54 + i * 9} r={1.8} fill={shade(trim, -0.2)} />
          ))}
          <path d="M -66 60 Q -30 78 0 78 Q 30 78 66 60" fill="none" stroke={withAlpha(light, 0.5)} strokeWidth={1.6} />
        </g>
      )}

      {outfit !== 'dress' && (
        <g>
          {/* shirt / inner garment */}
          <path d="M -17 44 L 0 80 L 17 44 Q 0 39 -17 44 Z" fill={trim} />
          <path d="M -17 44 L 0 80 L 17 44" fill="none" stroke={withAlpha(shade(trim, -0.3), 0.5)} strokeWidth={1} />
        </g>
      )}

      {outfit === 'lab-coat' && (
        <g>
          <path d="M -92 100 L -92 88 Q -90 64 -62 54 Q -40 47 -24 44 L -10 80 L -4 100 Z" fill={p.paperBase} />
          <path d="M 92 100 L 92 88 Q 90 64 62 54 Q 40 47 24 44 L 10 80 L 4 100 Z" fill={p.paperBase} />
          <path d="M -62 54 Q -40 47 -24 44 L -10 80" fill="none" stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={1.2} />
          <path d="M 62 54 Q 40 47 24 44 L 10 80" fill="none" stroke={withAlpha(p.inkSecondary, 0.4)} strokeWidth={1.2} />
          <rect x={-30} y={62} width={12} height={9} rx={1} fill="none" stroke={p.accentSecondary} strokeWidth={1} />
          <line x1={-30} y1={66.5} x2={-18} y2={66.5} stroke={p.accentSecondary} strokeWidth={0.8} />
        </g>
      )}

      {outfit === 'uniform' && (
        <g>
          <path d="M -92 100 L -92 88 Q -90 64 -62 54 Q -40 47 -24 44 L -16 100 Z" fill={shade(coat, 0.06)} />
          <path d="M 92 100 L 92 88 Q 90 64 62 54 Q 40 47 24 44 L 16 100 Z" fill={shade(coat, -0.06)} />
          <path d="M -24 44 L -16 100 M 24 44 L 16 100" stroke={withAlpha(p.goldHighlight, 0.7)} strokeWidth={1.4} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx={-10} cy={58 + i * 12} r={2.2} fill={p.goldHighlight} />
              <circle cx={10} cy={58 + i * 12} r={2.2} fill={p.goldHighlight} />
            </g>
          ))}
          <rect x={-70} y={56} width={16} height={5} rx={2} fill={p.goldHighlight} />
          <rect x={54} y={56} width={16} height={5} rx={2} fill={p.goldHighlight} />
        </g>
      )}

      {outfit === 'sweater' && (
        <g>
          <path d="M -24 44 Q 0 54 24 44 L 24 52 Q 0 62 -24 52 Z" fill={shade(coat, -0.18)} />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={-20 + i * 5} y1={45} x2={-20 + i * 5} y2={51} stroke={withAlpha(light, 0.35)} strokeWidth={1} />
          ))}
        </g>
      )}

      {outfit === 'turtleneck' && (
        <g>
          <path d="M -20 36 Q 0 30 20 36 L 20 48 Q 0 54 -20 48 Z" fill={shade(coat, -0.2)} />
          <path d="M -18 40 Q 0 36 18 40" fill="none" stroke={withAlpha(light, 0.4)} strokeWidth={1.2} />
        </g>
      )}

      {outfit === 'jacket' && (
        <g>
          <path d="M -24 44 L -6 82 L 0 46 Z" fill={shade(coat, -0.25)} />
          <path d="M 24 44 L 6 82 L 0 46 Z" fill={shade(coat, -0.25)} />
          <path d="M 0 46 L 0 100" stroke={withAlpha(p.goldHighlight, 0.65)} strokeWidth={1.6} />
          <path d="M -70 58 Q -50 64 -44 80 M 70 58 Q 50 64 44 80" fill="none" stroke={withAlpha(light, 0.35)} strokeWidth={1.2} />
        </g>
      )}

      {outfit === 'waistcoat' && (
        <g>
          <path d="M -20 44 L 0 86 L 20 44 Z" fill={shade(coat, 0.1)} />
          <path d="M -20 44 L 0 86 L 20 44" fill="none" stroke={withAlpha(dark, 0.6)} strokeWidth={1.2} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={0} cy={54 + i * 8} r={1.6} fill={p.goldHighlight} />
          ))}
          <path d="M 8 60 Q 18 66 16 78" fill="none" stroke={p.goldHighlight} strokeWidth={1.2} strokeDasharray="2 2" />
        </g>
      )}

      {collar === 'tie' && (
        <g>
          <path d="M -6 46 L 6 46 L 4 54 L -4 54 Z" fill={p.accentPrimary} />
          <path d="M -4 54 L 4 54 L 7 84 L 0 90 L -7 84 Z" fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.35)} strokeWidth={0.8} />
          <path d="M -3 58 L 3 58 L 4 80 L 0 84 Z" fill={withAlpha(p.paperBase, 0.25)} />
        </g>
      )}
      {collar === 'bow-tie' && (
        <g fill={p.accentPrimary} stroke={shade(p.accentPrimary, -0.35)} strokeWidth={0.8}>
          <path d="M -2 50 L -16 43 L -16 57 Z" />
          <path d="M 2 50 L 16 43 L 16 57 Z" />
          <circle cx={0} cy={50} r={3.2} />
        </g>
      )}
      {collar === 'necklace' && (
        <g>
          <path d="M -14 46 Q 0 66 14 46" fill="none" stroke={p.goldHighlight} strokeWidth={1.4} />
          <circle cx={0} cy={62} r={3.4} fill={p.goldHighlight} stroke={shade(p.goldHighlight, -0.4)} strokeWidth={0.7} />
        </g>
      )}
      {collar === 'scarf' && (
        <g>
          <path d="M -20 42 Q 0 54 20 42 L 18 52 Q 0 62 -18 52 Z" fill={p.accentPrimary} />
          <path d="M 8 50 L 14 80 L 6 78 L 2 50 Z" fill={shade(p.accentPrimary, -0.12)} />
        </g>
      )}
      {collar === 'cravat' && (
        <g>
          <path d="M -12 44 Q 0 38 12 44 Q 8 56 0 62 Q -8 56 -12 44 Z" fill={p.accentPrimary} />
          <path d="M -8 46 Q 0 42 8 46" fill="none" stroke={withAlpha(p.paperBase, 0.4)} strokeWidth={1.2} />
        </g>
      )}
      {collar === 'open' && (
        <g>
          <path d="M -12 44 L 0 58 L 12 44" fill="none" stroke={withAlpha(dark, 0.6)} strokeWidth={1.2} />
        </g>
      )}

      {/* neckline shadow */}
      <path d="M -20 42 Q 0 36 20 42 Q 0 50 -20 42 Z" fill={withAlpha(shade(skin, -0.4), 0.35)} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Portrait                                                           */
/* ------------------------------------------------------------------ */

export const Portrait: React.FC<PortraitProps> = ({ look, palette: p, uid }) => {
  const face = FACE[look.face ?? 'oval'];
  const w = face.w;
  const h = face.h;
  const jaw = face.jaw;
  const cy = -18;

  const skinAmount = SKIN_AMOUNT[look.skin ?? 'light'];
  const skin = mix(mix(p.paperBase, p.paperWarm, 0.35), p.paperDark, skinAmount);
  const skinShadow = shade(skin, -0.18);
  const skinLight = shade(skin, 0.16);

  const hairColorName = look.hairColor ?? 'dark-brown';
  const hair = HAIR[hairColorName](p);
  const hairLight = shade(hair, 0.24);
  const hairDark = shade(hair, -0.38);
  const beardColor =
    hairColorName === 'grey' || hairColorName === 'white' || hairColorName === 'silver'
      ? shade(hair, -0.16)
      : hairColorName === 'black' || hairColorName === 'dark-brown'
        ? hair
        : mix(hair, p.paperBase, 0.12);

  const eyeX = w * 0.42;
  const eyeY = cy - h * 0.16;
  const browY = eyeY - 12;
  const mouthY = cy + h * 0.55;
  const noseY = cy + h * 0.2;

  const expression = look.expression ?? 'neutral';
  const old = look.age === 'old';

  const faceD = facePath(w, h, jaw);
  const rightShadow = [
    `M ${w * 0.12} ${cy - h * 0.98}`,
    `C ${w * 0.55} ${cy - h * 0.98} ${w} ${cy - h * 0.5} ${w} ${cy - h * 0.06}`,
    `C ${w} ${cy + h * 0.4} ${w * 0.78 * jaw} ${cy + h * 0.82} ${w * 0.06} ${cy + h * 0.98}`,
    `C ${w * 0.4} ${cy + h * 0.72} ${w * 0.64} ${cy + h * 0.2} ${w * 0.52} ${cy - h * 0.16}`,
    `C ${w * 0.46} ${cy - h * 0.5} ${w * 0.34} ${cy - h * 0.84} ${w * 0.12} ${cy - h * 0.98} Z`,
  ].join(' ');
  const leftLight = [
    `M ${-w * 0.1} ${cy - h * 0.96}`,
    `C ${-w * 0.5} ${cy - h * 0.94} ${-w * 0.94} ${cy - h * 0.5} ${-w * 0.94} ${cy - h * 0.02}`,
    `C ${-w * 0.94} ${cy + h * 0.32} ${-w * 0.7} ${cy + h * 0.66} ${-w * 0.3} ${cy + h * 0.86}`,
    `C ${-w * 0.6} ${cy + h * 0.5} ${-w * 0.72} ${cy + h * 0.08} ${-w * 0.6} ${cy - h * 0.3}`,
    `C ${-w * 0.54} ${cy - h * 0.62} ${-w * 0.36} ${cy - h * 0.88} ${-w * 0.1} ${cy - h * 0.96} Z`,
  ].join(' ');

  return (
    <g>
      <CharacterMotif p={p} style={look.motif ?? 'none'} />

      {/* ground shadow / paper stack */}
      <ellipse cx={4} cy={96} rx={78} ry={9} fill={withAlpha(p.inkPrimary, 0.12)} />

      <Bust look={look} p={p} skin={skin} />

      <HairBack style={look.hair} w={w} h={h} fill={hair} dark={hairDark} />

      {/* neck */}
      <path d={`M -14 18 L 14 18 L 16 44 L -16 44 Z`} fill={skin} />
      <path d={`M -14 18 L 14 18 L 15 27 Q 0 35 -15 27 Z`} fill={withAlpha(skinShadow, 0.5)} />
      <path d={`M -14 30 Q 0 40 14 30 L 14 38 Q 0 46 -14 38 Z`} fill={withAlpha(skinShadow, 0.22)} />

      {/* head shadow behind face */}
      <path d={faceD} transform="translate(2.4 4.2)" fill={withAlpha(shade(skin, -0.55), 0.45)} />

      {/* face */}
      <path d={faceD} fill={skin} />
      <path d={leftLight} fill={withAlpha(skinLight, 0.4)} />
      <path d={rightShadow} fill={withAlpha(skinShadow, 0.26)} />
      <ellipse cx={-w * 0.46} cy={cy + h * 0.34} rx={w * 0.17} ry={h * 0.08} fill={withAlpha(p.accentPrimary, 0.16)} />
      <ellipse cx={w * 0.46} cy={cy + h * 0.34} rx={w * 0.17} ry={h * 0.08} fill={withAlpha(p.accentPrimary, 0.16)} />
      {old && (
        <g stroke={withAlpha(skinShadow, 0.5)} strokeWidth={1.1} fill="none">
          <path d={`M ${-w * 0.48} ${cy - h * 0.44} Q 0 ${cy - h * 0.5} ${w * 0.48} ${cy - h * 0.44}`} />
          <path d={`M ${-w * 0.4} ${cy - h * 0.32} Q 0 ${cy - h * 0.38} ${w * 0.4} ${cy - h * 0.32}`} />
          <path d={`M ${-w * 0.36} ${mouthY + 2} Q ${-w * 0.3} ${mouthY + 12} ${-w * 0.16} ${mouthY + 16}`} />
          <path d={`M ${w * 0.36} ${mouthY + 2} Q ${w * 0.3} ${mouthY + 12} ${w * 0.16} ${mouthY + 16}`} />
          <path d={`M ${-eyeX - 8} ${eyeY + 6} q 4 4 8 0`} />
          <path d={`M ${eyeX - 0} ${eyeY + 6} q 4 4 8 0`} />
        </g>
      )}
      <path d={faceD} fill="none" stroke={withAlpha(shade(skin, 0.3), 0.55)} strokeWidth={1} />

      {/* ears */}
      <g fill={skin} stroke={withAlpha(skinShadow, 0.7)} strokeWidth={0.9}>
        <ellipse cx={-w - 1} cy={cy - h * 0.05} rx={5.4} ry={9.5} />
        <ellipse cx={w + 1} cy={cy - h * 0.05} rx={5.4} ry={9.5} />
      </g>
      <path d={`M ${-w - 3} ${cy - h * 0.05} q 2 4 0 8 M ${w + 3} ${cy - h * 0.05} q -2 4 0 8`} fill="none" stroke={withAlpha(skinShadow, 0.6)} strokeWidth={1} />

      {/* brows */}
      <g stroke={hairDark} strokeWidth={old ? 2.4 : 3} strokeLinecap="round" fill="none">
        {expression === 'stern' ? (
          <>
            <path d={`M ${-eyeX - 10} ${browY - 3} L ${-eyeX + 8} ${browY + 1}`} />
            <path d={`M ${eyeX + 10} ${browY - 3} L ${eyeX - 8} ${browY + 1}`} />
          </>
        ) : expression === 'thoughtful' ? (
          <>
            <path d={`M ${-eyeX - 10} ${browY + 1} Q ${-eyeX} ${browY - 5} ${-eyeX + 9} ${browY}`} />
            <path d={`M ${eyeX - 9} ${browY - 4} Q ${eyeX} ${browY - 7} ${eyeX + 10} ${browY - 1}`} />
          </>
        ) : (
          <>
            <path d={`M ${-eyeX - 10} ${browY} Q ${-eyeX} ${browY - 5} ${-eyeX + 9} ${browY}`} />
            <path d={`M ${eyeX - 9} ${browY} Q ${eyeX} ${browY - 5} ${eyeX + 10} ${browY}`} />
          </>
        )}
      </g>

      {/* eyes */}
      <g>
        {[ -eyeX, eyeX ].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={eyeY} rx={7.4} ry={5} fill={shade(p.paperBase, 0.04)} stroke={withAlpha(skinShadow, 0.5)} strokeWidth={0.7} />
            <circle cx={x + 0.8} cy={eyeY} r={3.2} fill={p.accentSecondary} />
            <circle cx={x + 0.8} cy={eyeY} r={1.7} fill={p.inkPrimary} />
            <circle cx={x - 0.3} cy={eyeY - 1.2} r={1.05} fill={withAlpha(p.paperBase, 0.9)} />
            <path d={`M ${x - 8} ${eyeY - 1} Q ${x} ${eyeY - 6.5} ${x + 8} ${eyeY - 1}`} fill="none" stroke={withAlpha(p.inkPrimary, 0.55)} strokeWidth={1.2} />
          </g>
        ))}
      </g>

      {/* nose */}
      <g>
        <path d={`M 0 ${eyeY + 4} Q -3 ${noseY - 4} -2 ${noseY + 2} Q 0 ${noseY + 6} 3 ${noseY + 3}`} fill="none" stroke={withAlpha(skinShadow, 0.85)} strokeWidth={1.6} strokeLinecap="round" />
        <path d={`M -6 ${noseY + 3} Q 0 ${noseY + 6} 6 ${noseY + 3}`} fill="none" stroke={withAlpha(skinShadow, 0.55)} strokeWidth={1.2} />
        <ellipse cx={-5.4} cy={noseY + 3} rx={1.5} ry={1.1} fill={withAlpha(skinShadow, 0.7)} />
        <ellipse cx={5.4} cy={noseY + 3} rx={1.5} ry={1.1} fill={withAlpha(skinShadow, 0.7)} />
        <path d={`M -1 ${eyeY + 8} Q -3 ${noseY - 2} -2 ${noseY + 1}`} fill="none" stroke={withAlpha(skinLight, 0.7)} strokeWidth={1.2} />
      </g>

      {/* mouth */}
      <g>
        {expression === 'amazed' ? (
          <ellipse cx={0} cy={mouthY + 2} rx={4.6} ry={5.4} fill={withAlpha(p.accentPrimary, 0.5)} stroke={shade(p.accentPrimary, -0.4)} strokeWidth={0.8} />
        ) : (
          <>
            <path
              d={
                expression === 'smile'
                  ? `M ${-9} ${mouthY} Q 0 ${mouthY + 8} ${9} ${mouthY}`
                  : expression === 'stern'
                    ? `M ${-9} ${mouthY + 2} Q 0 ${mouthY - 1} ${9} ${mouthY + 2}`
                    : expression === 'thoughtful'
                      ? `M ${-8} ${mouthY + 1} Q 0 ${mouthY + 4} ${8} ${mouthY - 1}`
                      : `M ${-8} ${mouthY} Q 0 ${mouthY + 4} ${8} ${mouthY}`
              }
              fill="none"
              stroke={shade(p.accentPrimary, -0.28)}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <path d={`M ${-7} ${mouthY - 1} Q 0 ${mouthY - 3} ${7} ${mouthY - 1}`} fill="none" stroke={withAlpha(skinLight, 0.6)} strokeWidth={1} />
          </>
        )}
        <path d={`M -4 ${mouthY + 10} Q 0 ${mouthY + 12} 4 ${mouthY + 10}`} fill="none" stroke={withAlpha(skinShadow, 0.35)} strokeWidth={1} />
      </g>

      <FacialHair style={look.beard ?? 'none'} w={w} h={h} fill={beardColor} dark={shade(beardColor, -0.4)} light={shade(beardColor, 0.25)} />

      <HairFront style={look.hair} w={w} h={h} fill={hair} light={hairLight} dark={hairDark} />

      <Glasses style={look.glasses ?? 'none'} p={p} eyeX={eyeX} eyeY={eyeY} />

      <Hat style={look.hat ?? 'none'} p={p} w={w} h={h} />

      {look.prop && look.prop !== 'none' && (
        <g>
          {/* lapel cameo carrying the figure's signature object */}
          <circle cx={62} cy={72} r={24} fill={shade(p.paperBase, 0.02)} stroke={p.goldHighlight} strokeWidth={2.6} />
          <circle cx={62} cy={72} r={20} fill={p.paperWarm} opacity={0.55} />
          <CharacterProp p={p} style={look.prop} x={62} y={72} s={0.62} />
          <circle cx={62} cy={72} r={24} fill="none" stroke={withAlpha(p.inkPrimary, 0.2)} strokeWidth={0.9} />
          <circle cx={62} cy={72} r={27} fill="none" stroke={withAlpha(p.goldHighlight, 0.45)} strokeWidth={1} />
        </g>
      )}
    </g>
  );
};

export type { PropStyle, MotifStyle } from './props';
