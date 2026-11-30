import type { ObjectArt } from './kit';
import { ABSTRACT_ART } from './abstract';
import { ARCHITECTURE_ART } from './architecture';
import { DOCUMENTS_ART } from './documents';
import { HOUSEHOLD_ART } from './household';
import { INSTRUMENTS_ART } from './instruments';
import { MACHINES_ART } from './machines';
import { NATURE_ART } from './nature';
import { SIGNAGE_ART } from './signage';
import { VEHICLES_ART } from './vehicles';

/**
 * Registry of hand-composed, high-detail paper-craft drawings.
 * Any catalog id present here is rendered by its bespoke artwork instead of
 * the generic parametric fallback.
 */
export const DETAILED_ART: Record<string, ObjectArt> = {
  ...ARCHITECTURE_ART,
  ...NATURE_ART,
  ...VEHICLES_ART,
  ...MACHINES_ART,
  ...INSTRUMENTS_ART,
  ...DOCUMENTS_ART,
  ...HOUSEHOLD_ART,
  ...SIGNAGE_ART,
  ...ABSTRACT_ART,
};

export type { ArtProps, ObjectArt } from './kit';
