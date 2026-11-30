import React from 'react';
import type { ColorPalette } from '@papercraft/project-schema';
import { getFamousCharacterDefinition, type FamousCharacterDefinition } from './catalog';
import { Portrait, type CharacterLook } from './detail/kit';
import { getFamousCharacterLook } from './detail/looks';

export interface FamousCharacterProps {
  id: string;
  palette: ColorPalette;
  /** Rendered size in scene units (the art box is 200 x 200). */
  size?: number;
  frame?: number;
  seed?: number;
}

/**
 * Renders one detailed paper-craft portrait from the computing-history
 * catalog. Every id resolves to a bespoke look; unknown ids fall back to the
 * first catalog entry so callers never crash.
 */
export const FamousCharacter: React.FC<FamousCharacterProps> = ({
  id,
  palette,
  size = 160,
}) => {
  const definition = getFamousCharacterDefinition(id);
  const look = getFamousCharacterLook(definition.id);

  return (
    <g
      transform={`scale(${(size / 200).toFixed(5)})`}
      data-famous-character={definition.id}
      data-character-detail="rich"
    >
      <Portrait look={look} palette={palette} uid={definition.id} />
    </g>
  );
};

export interface FamousCharacterPortraitProps {
  definition: FamousCharacterDefinition;
  look: CharacterLook;
  palette: ColorPalette;
  size?: number;
}

/** Lower-level entry point when a caller already has a definition and look. */
export const FamousCharacterPortrait: React.FC<FamousCharacterPortraitProps> = ({
  definition,
  look,
  palette,
  size = 160,
}) => (
  <g
    transform={`scale(${(size / 200).toFixed(5)})`}
    data-famous-character={definition.id}
    data-character-detail="rich"
  >
    <Portrait look={look} palette={palette} uid={definition.id} />
  </g>
);
