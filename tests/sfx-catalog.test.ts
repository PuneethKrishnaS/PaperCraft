import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  SFX_CATALOG,
  getSfxDefinition,
  sfxIdSet,
  synthesizeSfxById,
} from '@papercraft/audio-engine';

const CATEGORY_MINIMUMS: Record<string, number> = {
  paper: 12,
  mechanical: 18,
  impact: 12,
  'whoosh-movement': 12,
  footsteps: 10,
  'historical-machines': 12,
  'electric-signal': 10,
  'ambient-weather': 12,
  'bells-music': 10,
  'animal-nature': 10,
  'ui-interface': 10,
};

const KNOWN_IDS = [
  'paper-page-turn',
  'paper-crumple',
  'paper-tear-slow',
  'gears-meshing',
  'clock-tick',
  'typewriter-return',
  'camera-shutter',
  'steam-hiss',
  'train-whistle',
  'telegraph-morse-a',
  'spark-gap',
  'rain-light',
  'wind-through-valley',
  'wooden-door-creak',
  'boot-steps-gravel',
  'coin-drop',
  'glass-clink',
  'church-bell',
  'ui-confirm',
];

/** One representative id per major synthesis family. */
const FAMILY_SAMPLES: [string, string][] = [
  ['rustle', 'paper-page-turn'],
  ['click-train', 'gears-meshing'],
  ['tonal-sweep', 'train-whistle'],
  ['bell', 'church-bell'],
  ['filtered-noise', 'rain-light'],
  ['footsteps', 'boot-steps-gravel'],
  ['spark', 'spark-gap'],
  ['noise-burst', 'paper-tear-quick'],
];

describe('procedural SFX catalog', () => {
  let tmpDir: string;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercraft-sfx-catalog-'));
  });

  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('exposes at least 120 unique, kebab-case ids with CC0-equivalent licensing', () => {
    expect(SFX_CATALOG.length).toBeGreaterThanOrEqual(120);
    const ids = SFX_CATALOG.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
    for (const entry of SFX_CATALOG) {
      expect(entry.license).toBe('procedural-CC0-equivalent');
      expect(entry.name.length).toBeGreaterThan(0);
      expect(entry.tags.length).toBeGreaterThan(0);
      expect(typeof entry.params).toBe('object');
    }
  });

  it('meets the minimum entry count for every category', () => {
    const counts = new Map<string, number>();
    for (const entry of SFX_CATALOG) {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    }
    for (const [category, minimum] of Object.entries(CATEGORY_MINIMUMS)) {
      expect(counts.get(category) ?? 0, category).toBeGreaterThanOrEqual(minimum);
    }
  });

  it('provides sfxIdSet() with all known ids and single-entry lookup', () => {
    const ids = sfxIdSet();
    expect(ids.size).toBe(SFX_CATALOG.length);
    for (const id of KNOWN_IDS) {
      expect(ids.has(id), id).toBe(true);
      expect(getSfxDefinition(id)?.id).toBe(id);
    }
    expect(getSfxDefinition('not-a-real-sfx-id')).toBeUndefined();
  });

  it('renders representative ids as non-silent, deterministic 16-bit mono WAV files', () => {
    for (const [family, id] of FAMILY_SAMPLES) {
      expect(getSfxDefinition(id)?.family, id).toBe(family);

      const first = synthesizeSfxById(id, path.join(tmpDir, `${id}-a.wav`));
      const second = synthesizeSfxById(id, path.join(tmpDir, `${id}-b.wav`));

      expect(fs.existsSync(first)).toBe(true);
      expect(fs.existsSync(second)).toBe(true);

      const buf = fs.readFileSync(first);
      expect(buf.length).toBeGreaterThan(44);
      expect(buf.toString('ascii', 0, 4)).toBe('RIFF');
      expect(buf.toString('ascii', 8, 12)).toBe('WAVE');
      expect(buf.readUInt16LE(22)).toBe(1); // mono
      expect(buf.readUInt32LE(24)).toBe(44100);

      let peak = 0;
      for (let off = 44; off + 1 < buf.length; off += 2) {
        peak = Math.max(peak, Math.abs(buf.readInt16LE(off)));
      }
      expect(peak, `${id} should not be silent`).toBeGreaterThan(100);
      expect(peak).toBeLessThanOrEqual(Math.round(0.98 * 32767));

      expect(fs.readFileSync(second).equals(buf), `${id} should be deterministic`).toBe(true);
    }
  });

  it('falls back to a soft neutral tone for unknown ids', () => {
    const out = synthesizeSfxById('unknown-id-for-fallback-test', path.join(tmpDir, 'unknown.wav'));
    const buf = fs.readFileSync(out);
    expect(buf.length).toBeGreaterThan(44);
    expect(buf.toString('ascii', 0, 4)).toBe('RIFF');
    expect(buf.toString('ascii', 8, 12)).toBe('WAVE');
    let peak = 0;
    for (let off = 44; off + 1 < buf.length; off += 2) {
      peak = Math.max(peak, Math.abs(buf.readInt16LE(off)));
    }
    expect(peak).toBeGreaterThan(100);
  });
});
