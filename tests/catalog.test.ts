import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  PAPER_OBJECT_CATALOG,
  PAPER_OBJECT_SHAPES,
  PaperCatalogObject,
  getPaperObjectDefinition,
  listPaperObjects,
} from '@papercraft/object-system';
import { resolvePalette } from '@papercraft/theme-paper-craft';

const palette = resolvePalette('historical-documentary');

describe('paper object catalog', () => {
  it('contains at least 120 renderer-ready definitions', () => {
    expect(PAPER_OBJECT_CATALOG.length).toBeGreaterThanOrEqual(120);
  });

  it('has unique kebab-case ids', () => {
    const ids = PAPER_OBJECT_CATALOG.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it('covers every category with at least five entries', () => {
    const counts = new Map<string, number>();
    for (const item of PAPER_OBJECT_CATALOG) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    expect(counts.size).toBeGreaterThanOrEqual(9);
    for (const [category, count] of counts) {
      expect(count, `${category} has too few objects`).toBeGreaterThanOrEqual(5);
    }

    const minimums: Record<string, number> = {
      architecture: 20,
      nature: 20,
      vehicles: 12,
      machines: 15,
      instruments: 12,
      documents: 12,
      household: 12,
      signage: 8,
      abstract: 10,
    };
    for (const [category, minimum] of Object.entries(minimums)) {
      expect(counts.get(category) ?? 0, `${category} is under-represented`).toBeGreaterThanOrEqual(minimum);
    }
  });

  it('uses only real palette color keys', () => {
    for (const item of PAPER_OBJECT_CATALOG) {
      expect(item.primaryColorKey in palette, `${item.id} primary color`).toBe(true);
      expect(item.accentColorKey in palette, `${item.id} accent color`).toBe(true);
      expect(item.name.length).toBeGreaterThan(0);
      expect(item.description.length).toBeGreaterThan(0);
      expect(item.tags.length).toBeGreaterThan(0);
      expect(Number.isInteger(item.seed)).toBe(true);
    }
  });

  it('looks up definitions by id and falls back for unknown ids', () => {
    const first = PAPER_OBJECT_CATALOG[0];
    const target = PAPER_OBJECT_CATALOG.find((item) => item.id === 'steam-locomotive');
    expect(target).toBeDefined();
    expect(getPaperObjectDefinition('steam-locomotive')).toBe(target);
    expect(getPaperObjectDefinition('definitely-not-an-object')).toBe(first);
    expect(listPaperObjects('architecture').every((o) => o.category === 'architecture')).toBe(true);
    expect(listPaperObjects().length).toBe(PAPER_OBJECT_CATALOG.length);
  });

  it('renders deterministically and distinguishes different objects', () => {
    const render = (id: string, frame: number, seed?: number) =>
      renderToStaticMarkup(
        React.createElement(PaperCatalogObject, { id, palette, frame, fps: 30, seed, size: 180 }),
      );

    const a = render('lighthouse', 24);
    const b = render('lighthouse', 24);
    const c = render('lighthouse', 24, 777);
    const d = render('covered-bridge', 24);

    expect(a).toBe(b);
    expect(a).not.toBe(c);
    expect(a).not.toBe(d);
    expect(a).toContain('data-paper-object="lighthouse"');
    expect(d).toContain('data-paper-object="covered-bridge"');
  });

  it('renders every entry with a valid shape family', () => {
    const shapes = new Set<string>(PAPER_OBJECT_SHAPES);
    for (const item of PAPER_OBJECT_CATALOG) {
      expect(shapes.has(item.shape), `${item.id} has invalid shape`).toBe(true);
      expect(() =>
        renderToStaticMarkup(
          React.createElement(PaperCatalogObject, { id: item.id, palette, frame: 0, fps: 30 }),
        ),
      ).not.toThrow();
    }
  });
});
