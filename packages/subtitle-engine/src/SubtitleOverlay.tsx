import React from 'react';
import type { SubtitleStyle } from '@papercraft/project-schema';
import type { SubtitleCue } from './index';

export interface SubtitleOverlayProps {
  cues: SubtitleCue[];
  style: SubtitleStyle;
  currentSec: number;
  width: number;
}

/**
 * Independent mobile-safe Unicode subtitle overlay supporting word highlighting
 * and emphasis styling without obscuring primary scene action.
 */
export const SubtitleOverlay: React.FC<SubtitleOverlayProps> = ({
  cues,
  style,
  currentSec,
  width,
}) => {
  const active = cues.find((c) => currentSec >= c.startSec && currentSec <= c.endSec);
  if (!active) return null;

  const boxStyle: React.CSSProperties = {
    position: 'absolute',
    left: Math.round(width * 0.07),
    right: Math.round(width * 0.07),
    ...(style.position === 'top'
      ? { top: style.safeMarginBottom }
      : { bottom: style.safeMarginBottom }),
    display: 'flex',
    justifyContent: 'center',
    pointerEvents: 'none',
    zIndex: 50,
  };

  return (
    <div style={boxStyle}>
      <div
        style={{
          background: style.backgroundColor,
          padding: '14px 26px',
          borderRadius: 10,
          border: '1px solid rgba(244, 236, 216, 0.25)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.38)',
          textAlign: 'center',
          maxWidth: '100%',
        }}
      >
        <div
          style={{
            fontFamily: style.fontFamily,
            fontSize: style.fontSize,
            lineHeight: 1.38,
            color: style.textColor,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.26em',
          }}
        >
          {active.words.map((w, i) => {
            const isSpoken = currentSec >= w.startSec && currentSec <= w.endSec;
            const color = isSpoken || w.isEmphasis ? style.highlightColor : style.textColor;
            return (
              <span
                key={i}
                style={{
                  color,
                  fontWeight: w.isEmphasis || isSpoken ? 700 : 400,
                  transition: 'color 90ms linear',
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
