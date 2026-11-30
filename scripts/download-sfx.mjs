#!/usr/bin/env node
/**
 * Downloads public-domain / CC0 sound effects from Wikimedia Commons and
 * converts them to short, engine-ready mono WAV files with full attribution.
 *
 * Usage: node scripts/download-sfx.mjs [maxFiles=30]
 * Requires: node 22+, ffmpeg on PATH, network access.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT_DIR = path.join(ROOT, 'assets', 'sfx', 'downloaded');
const MANIFEST = path.join(OUT_DIR, 'manifest.json');
const MAX_FILES = Number(process.argv[2] ?? 30);
const UA = 'PaperCraftEngine/1.0 (public-domain SFX downloader; contact: local-project)';
const API = 'https://commons.wikimedia.org/w/api.php';

const QUERIES = [
  'filetype:audio paper rustle',
  'filetype:audio page turn',
  'filetype:audio paper tear',
  'filetype:audio typewriter',
  'filetype:audio clock tick',
  'filetype:audio gear machine',
  'filetype:audio footsteps',
  'filetype:audio door creak',
  'filetype:audio bell ring',
  'filetype:audio wind ambience',
  'filetype:audio rain',
  'filetype:audio telegraph',
];

const LICENSE_OK = /^(CC0|Public domain|PD-|PD |CC BY)/i;

async function api(params) {
  const url = `${API}?${new URLSearchParams({ ...params, format: 'json' })}`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Commons API failed: ${res.status}`);
  return res.json();
}

function slug(title) {
  return title.replace(/^File:/i, '').replace(/\.[^.]+$/, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'sfx';
}

async function collectCandidates() {
  const found = new Map();
  for (const query of QUERIES) {
    try {
      const data = await api({
        action: 'query', generator: 'search', gsrsearch: query, gsrnamespace: 6,
        gsrlimit: 12, prop: 'imageinfo', iiprop: 'url|size|extmetadata',
      });
      for (const page of Object.values(data?.query?.pages ?? {})) {
        const info = page.imageinfo?.[0];
        if (!info?.url || !page.title) continue;
        const meta = info.extmetadata ?? {};
        const license = meta.LicenseShortName?.value ?? 'Unknown';
        if (!LICENSE_OK.test(license)) continue;
        if ((info.size ?? 0) > 12_000_000) continue;
        if (found.has(page.title)) continue;
        found.set(page.title, {
          id: `downloaded:${slug(page.title)}`,
          name: meta.ObjectName?.value?.replace(/<[^>]*>/g, '').trim() || page.title.replace(/^File:/i, ''),
          license,
          source: info.descriptionurl ?? info.url,
          author: (meta.Artist?.value ?? 'Unknown').replace(/<[^>]*>/g, '').trim().slice(0, 160),
          originalUrl: info.url.split('?')[0],
          tags: ['sfx', 'public-domain', ...query.replace('filetype:audio ', '').split(/\s+/)],
        });
      }
    } catch (err) {
      console.warn(`  search "${query}" failed: ${err.message}`);
    }
  }
  return [...found.values()].slice(0, MAX_FILES);
}

function convertToWav(inputPath, outputPath) {
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-i', inputPath,
    '-t', '5', '-ac', '1', '-ar', '44100',
    '-af', 'afade=t=in:st=0:d=0.02,afade=t=out:st=4.6:d=0.4',
    '-c:a', 'pcm_s16le', outputPath,
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const candidates = await collectCandidates();
  console.log(`Found ${candidates.length} license-compatible audio files.`);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercraft-sfx-'));
  const manifest = [];
  let downloaded = 0;

  for (const item of candidates) {
    const ext = path.extname(new URL(item.originalUrl).pathname) || '.ogg';
    const tmp = path.join(tmpDir, `${downloaded}${ext}`);
    const wavName = `${item.id.replace('downloaded:', '')}.wav`;
    try {
      const res = await fetch(item.originalUrl, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      fs.writeFileSync(tmp, Buffer.from(await res.arrayBuffer()));
      convertToWav(tmp, path.join(OUT_DIR, wavName));
      manifest.push({ ...item, path: `assets/sfx/downloaded/${wavName}`, format: 'wav', sampleRate: 44100, channels: 1 });
      downloaded++;
      console.log(`  [${downloaded}/${candidates.length}] ${wavName} (${item.license})`);
    } catch (err) {
      console.warn(`  skipped ${item.name}: ${err.message}`);
    } finally {
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
    }
  }

  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.writeFileSync(MANIFEST, JSON.stringify({
    generatedAt: new Date().toISOString(),
    source: 'Wikimedia Commons',
    notice: 'Attribution and licence for every file are recorded below. Verify licence terms before commercial use.',
    count: manifest.length,
    assets: manifest,
  }, null, 2));
  console.log(`Saved ${manifest.length} SFX WAVs and manifest to ${OUT_DIR}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
