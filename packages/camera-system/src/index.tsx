import React from 'react';
import { applyEasing, clamp, lerp } from '@papercraft/animation-core';
import type { CameraConfig, CameraKeyframe } from '@papercraft/project-schema';

export interface CameraState {
  x: number;
  y: number;
  zoom: number;
  tiltDeg: number;
  rollDeg: number;
  orbitDeg: number;
  focusDepth: number;
}

export const NEUTRAL_CAMERA: CameraState = {
  x: 0,
  y: 0,
  zoom: 1,
  tiltDeg: 0,
  rollDeg: 0,
  orbitDeg: 0,
  focusDepth: 5,
};

export function evaluateCameraAtFrame(
  config: CameraConfig,
  frame: number,
  durationInFrames: number,
  targetOverrides?: Record<string, { x: number; y: number }>,
): CameraState {
  const kfs = [...config.keyframes].sort((a, b) => a.atProgress - b.atProgress);
  if (kfs.length === 0) return NEUTRAL_CAMERA;

  const progress = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);

  if (kfs.length === 1 || progress <= kfs[0].atProgress) {
    return keyframeToState(kfs[0], targetOverrides);
  }
  if (progress >= kfs[kfs.length - 1].atProgress) {
    return keyframeToState(kfs[kfs.length - 1], targetOverrides);
  }

  let left: CameraKeyframe = kfs[0];
  let right: CameraKeyframe = kfs[kfs.length - 1];
  for (let i = 0; i < kfs.length - 1; i++) {
    if (progress >= kfs[i].atProgress && progress <= kfs[i + 1].atProgress) {
      left = kfs[i];
      right = kfs[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, right.atProgress - left.atProgress);
  const localT = applyEasing((progress - left.atProgress) / span, right.easing);

  const a = keyframeToState(left, targetOverrides);
  const b = keyframeToState(right, targetOverrides);

  return {
    x: lerp(a.x, b.x, localT),
    y: lerp(a.y, b.y, localT),
    zoom: lerp(a.zoom, b.zoom, localT),
    tiltDeg: lerp(a.tiltDeg, b.tiltDeg, localT),
    rollDeg: lerp(a.rollDeg, b.rollDeg, localT),
    orbitDeg: lerp(a.orbitDeg, b.orbitDeg, localT),
    focusDepth: lerp(a.focusDepth, b.focusDepth, localT),
  };
}

function keyframeToState(
  kf: CameraKeyframe,
  targetOverrides?: Record<string, { x: number; y: number }>,
): CameraState {
  const override = kf.trackTargetId ? targetOverrides?.[kf.trackTargetId] : undefined;
  return {
    x: override ? override.x + kf.x : kf.x,
    y: override ? override.y + kf.y : kf.y,
    zoom: kf.zoom,
    tiltDeg: kf.tiltDeg,
    rollDeg: kf.rollDeg,
    orbitDeg: kf.orbitDeg,
    focusDepth: kf.focusDepth,
  };
}

export interface CameraRigProps {
  camera: CameraState;
  width: number;
  height: number;
  children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  camera,
  width,
  height,
  children,
}) => {
  const transform = [
    'perspective(2200px)',
    `scale(${camera.zoom.toFixed(4)})`,
    `translate3d(${(-camera.x).toFixed(2)}px, ${(-camera.y).toFixed(2)}px, 0px)`,
    `rotateX(${camera.tiltDeg.toFixed(3)}deg)`,
    `rotateY(${camera.orbitDeg.toFixed(3)}deg)`,
    `rotateZ(${camera.rollDeg.toFixed(3)}deg)`,
  ].join(' ');

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '50% 50%',
          transform,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export interface DepthLayerProps {
  zDepth: number; // 0 (sky) .. 10 (close foreground)
  camera: CameraState;
  parallaxStrength?: number;
  depthOfField?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * Projects a paper plane at `zDepth` with physically motivated parallax and subtle focus falloff.
 */
export const DepthLayer: React.FC<DepthLayerProps> = ({
  zDepth,
  camera,
  parallaxStrength = 1.0,
  depthOfField = false,
  children,
  style,
}) => {
  // Neutral plane is z=5; layers closer than 5 move faster opposite camera, farther layers move slower
  const depthDelta = zDepth - 5;
  const parallaxX = -camera.x * depthDelta * 0.08 * parallaxStrength;
  const parallaxY = -camera.y * depthDelta * 0.05 * parallaxStrength;
  const blurPx = depthOfField
    ? clamp((Math.abs(zDepth - camera.focusDepth) - 1.5) * 0.65, 0, 3.5)
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        transform: `translate3d(${parallaxX.toFixed(2)}px, ${parallaxY.toFixed(2)}px, 0px)`,
        filter: blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
