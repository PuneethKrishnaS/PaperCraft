#!/usr/bin/env tsx
/**
 * Renders a labeled PNG preview sheet for a subset of the famous-figure
 * catalog. Useful while authoring portrait recipes.
 *
 *   npx tsx scripts/preview-characters.tsx --era=pioneers --out=/tmp/opencode/pioneers.png
 *   npx tsx scripts/preview-characters.tsx --ids=charles-babbage,ada-lovelace --out=/tmp/opencode/two.png
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FAMOUS_CHARACTER_CATALOG, FamousCharacter } from '@papercraft/character-system';
import { resolvePalette } from '@papercraft/theme-paper-craft';

const args = new Map<string, string>();
for (const raw of process.argv.slice(2)) {
  const [k, v] = raw.replace(/^--/, '').split('=');
  args.set(k, v ?? 'true');
}

const era = args.get('era');
const ids = args.get('ids')?.split(',').map((s) => s.trim()).filter(Boolean);
const out = path.resolve(args.get('out') ?? '/tmp/opencode/preview-characters.png');
const cols = Number(args.get('cols') ?? 4);
const cell = Number(args.get('cell') ?? 250);

const palette = resolvePalette(args.get('palette') ?? 'historical-documentary');

let items = FAMOUS_CHARACTER_CATALOG;
if (ids?.length) items = items.filter((o) => ids.includes(o.id));
else if (era) items = items.filter((o) => o.era === era);

if (items.length === 0) {
  console.error('No matching characters.');
  process.exit(1);
}

function svgFor(id: string): string {
  const el = React.createElement(FamousCharacter, { id, palette, size: cell - 70 });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-108 -108 216 216" width="${cell - 70}" height="${cell - 70}">${renderToStaticMarkup(el)}</svg>`;
}

const rows = Math.ceil(items.length / cols);
const cards = items
  .map(
    (o) => `<div class="card"><div class="art">${svgFor(o.id)}</div>
      <div class="name">${o.name}</div><div class="meta">${o.years} · ${o.era}</div></div>`,
  )
  .join('\n');

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Preview</title>
<style>
 *{box-sizing:border-box} body{margin:0;padding:18px;background:#EFE7D6;color:#2F2A24;font-family:Georgia,serif}
 h1{font-size:20px;margin:0 0 12px;border-bottom:2px solid #B9A88C;padding-bottom:8px}
 .grid{display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:12px}
 .card{background:#FBF6EA;border:1px solid #C9BBA2;border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;height:${cell}px}
 .art{height:${cell - 62}px;display:flex;align-items:center;justify-content:center}
 .name{font-size:13px;font-weight:bold;white-space:nowrap}
 .meta{font:10px monospace;color:#7B6A52}
</style></head><body><h1>${items.length} characters · ${era ?? (ids ? 'custom' : 'all')}</h1>
<div class="grid">${cards}</div></body></html>`;

const htmlPath = out.replace(/\.png$/, '.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(htmlPath, html);

const width = cols * cell + 36 + (cols - 1) * 12;
const height = 18 + 40 + rows * (cell + 12) + 24;

function findShell(): string | undefined {
  const roots = [
    path.join(os.homedir(), '.config/HyperFrames/cli-browser'),
    path.join(os.homedir(), '.cache/remotion'),
  ];
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    for (const version of fs.readdirSync(root)) {
      const bin = path.join(root, version, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
      if (fs.existsSync(bin)) return bin;
    }
  }
  return undefined;
}

const shell = findShell();
if (!shell) {
  console.error(`No chrome-headless-shell found. HTML is at ${htmlPath}`);
  process.exit(1);
}

execFileSync(
  shell,
  [
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--virtual-time-budget=4000',
    `--window-size=${width},${height}`,
    `--screenshot=${out}`,
    `file://${htmlPath}`,
  ],
  { stdio: 'ignore' },
);

console.log(`${items.length} characters -> ${out}`);
