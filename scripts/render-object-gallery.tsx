#!/usr/bin/env tsx
/**
 * Generates labeled HTML contact sheets for every object in PAPER_OBJECT_CATALOG.
 * Each card renders the real PaperCatalogObject component to static SVG.
 * Screenshot the generated pages with scripts/screenshot-gallery.sh to get PNGs.
 */
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PaperCatalogObject, PAPER_OBJECT_CATALOG } from '@papercraft/object-system';
import { resolvePalette } from '@papercraft/theme-paper-craft';

const OUT_DIR = path.resolve('assets/object-gallery');
const PER_PAGE = 24;
const palette = resolvePalette('historical-documentary');

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function objectSvg(id: string, seed: number): string {
  const element = React.createElement(PaperCatalogObject, {
    id, palette, size: 160, frame: 0, fps: 30, seed,
  });
  const body = renderToStaticMarkup(element);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -130 260 260" width="180" height="180">${body}</svg>`;
}

function pageHtml(objects: typeof PAPER_OBJECT_CATALOG, page: number, totalPages: number): string {
  const cards = objects.map((def) => `
    <div class="card">
      <div class="art">${objectSvg(def.id, def.seed)}</div>
      <div class="name">${escapeHtml(def.name)}</div>
      <div class="id">${escapeHtml(def.id)}</div>
      <div class="cat">${escapeHtml(def.category)}</div>
    </div>`).join('\n');

  return `<!doctype html><html><head><meta charset="utf-8"><title>Paper Object Catalog — page ${page}</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; padding:24px 28px 40px; background:#EFE7D6; color:#2F2A24;
         font-family:Georgia,"DejaVu Serif",serif; }
  header { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:18px;
           border-bottom:2px solid #B9A88C; padding-bottom:10px; }
  h1 { font-size:26px; margin:0; letter-spacing:.5px; }
  .meta { font-size:14px; color:#6B5E4A; }
  .grid { display:grid; grid-template-columns:repeat(4, 270px); grid-auto-rows:228px; gap:14px; }
  .card { background:#FBF6EA; border:1px solid #C9BBA2; border-radius:8px;
          box-shadow:0 3px 8px rgba(60,45,25,.12); display:flex; flex-direction:column;
          align-items:center; justify-content:flex-start; padding:8px 8px 6px; overflow:hidden; }
  .art { height:158px; display:flex; align-items:center; justify-content:center; }
  .name { font-size:15px; font-weight:bold; margin-top:2px; white-space:nowrap; }
  .id { font:11px monospace; color:#7B6A52; }
  .cat { font-size:10px; letter-spacing:.8px; text-transform:uppercase; color:#9A6A43; }
</style></head><body>
<header><h1>Paper-Craft Object Catalog</h1>
<div class="meta">Page ${page} / ${totalPages} &nbsp;•&nbsp; ${PAPER_OBJECT_CATALOG.length} objects &nbsp;•&nbsp; historical-documentary palette</div></header>
<div class="grid">${cards}</div>
</body></html>`;
}

function main(): void {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const totalPages = Math.ceil(PAPER_OBJECT_CATALOG.length / PER_PAGE);
  for (let p = 0; p < totalPages; p++) {
    const slice = PAPER_OBJECT_CATALOG.slice(p * PER_PAGE, (p + 1) * PER_PAGE);
    const file = path.join(OUT_DIR, `page-${String(p + 1).padStart(2, '0')}.html`);
    fs.writeFileSync(file, pageHtml(slice, p + 1, totalPages));
  }
  const index = `<!doctype html><html><head><meta charset="utf-8"><title>Object Gallery</title></head>
<body style="font-family:Georgia,serif;background:#EFE7D6;padding:40px">
<h1>${PAPER_OBJECT_CATALOG.length} paper objects — ${totalPages} labeled contact sheets</h1>
<ul>${Array.from({ length: totalPages }, (_, i) =>
    `<li><a href="page-${String(i + 1).padStart(2, '0')}.png">Page ${i + 1}</a></li>`).join('')}</ul>
</body></html>`;
  fs.writeFileSync(path.join(OUT_DIR, 'index.html'), index);
  console.log(`Generated ${totalPages} HTML contact sheets in ${OUT_DIR}`);
}

main();
