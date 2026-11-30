import fs from 'node:fs';
import path from 'node:path';
import {
  PAPER_CRAFT_MATERIALS,
  PAPER_CRAFT_PALETTES,
} from '@papercraft/theme-paper-craft';
import { PAPER_OBJECT_CATALOG } from '@papercraft/object-system';
import { SFX_CATALOG } from '@papercraft/audio-engine';

export type AssetCategory =
  | 'material'
  | 'palette'
  | 'character'
  | 'object'
  | 'sfx'
  | 'music'
  | 'font'
  | 'template';

export interface AssetMetadata {
  id: string;
  name: string;
  category: AssetCategory;
  license: string;
  source: string;
  dimensions?: { width: number; height: number };
  material?: string;
  tags: string[];
  version: string;
  path?: string;
}

export class AssetManager {
  private readonly assets = new Map<string, AssetMetadata>();

  constructor(seedBuiltins = true) {
    if (seedBuiltins) {
      this.registerBuiltins();
    }
  }

  private registerBuiltins(): void {
    for (const mat of Object.values(PAPER_CRAFT_MATERIALS)) {
      this.register({
        id: `material:${mat.id}`,
        name: mat.name,
        category: 'material',
        license: 'MIT-Internal',
        source: 'procedural-svg',
        material: mat.id,
        tags: ['paper', 'texture', mat.id],
        version: '1.0.0',
      });
    }

    for (const pal of Object.values(PAPER_CRAFT_PALETTES)) {
      this.register({
        id: `palette:${pal.id}`,
        name: pal.name,
        category: 'palette',
        license: 'MIT-Internal',
        source: 'theme-paper-craft',
        tags: ['palette', 'documentary', pal.id],
        version: '1.0.0',
      });
    }

    const objectNames = [
      'town',
      'mountains',
      'river',
      'tree',
      'letter',
      'envelope',
      'telegraph',
      'wire-network',
      'signal-pulse',
      'map',
      'gear',
    ];
    for (const obj of objectNames) {
      this.register({
        id: `object:${obj}`,
        name: `Paper ${obj}`,
        category: 'object',
        license: 'MIT-Internal',
        source: 'procedural-svg',
        tags: ['paper-craft', obj],
        version: '1.0.0',
      });
    }

    // 166 reusable code-generated paper objects.
    for (const def of PAPER_OBJECT_CATALOG) {
      this.register({
        id: `object:${def.id}`,
        name: def.name,
        category: 'object',
        license: 'MIT-Internal',
        source: 'procedural-svg-catalog',
        material: def.primaryColorKey,
        tags: ['paper-craft', def.category, ...def.tags],
        version: '1.0.0',
      });
    }

    // 157 deterministic procedural sound effects.
    for (const def of SFX_CATALOG) {
      this.register({
        id: `sfx:${def.id}`,
        name: def.name,
        category: 'sfx',
        license: 'procedural-synthesized',
        source: 'audio-engine:synthesizeSfxById',
        tags: [def.category, def.family, ...def.tags],
        version: '1.0.0',
      });
    }

    this.registerDownloadedSfx();
  }

  /** Registers any public-domain / CC0 files fetched by scripts/download-sfx.mjs. */
  private registerDownloadedSfx(): void {
    const manifestPath = path.resolve('assets/sfx/downloaded/manifest.json');
    if (!fs.existsSync(manifestPath)) return;
    try {
      const data = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as {
        assets?: { id: string; name: string; license: string; source: string; path: string; tags: string[] }[];
      };
      for (const item of data.assets ?? []) {
        this.register({
          id: item.id,
          name: item.name,
          category: 'sfx',
          license: item.license,
          source: item.source,
          path: item.path,
          tags: ['downloaded', ...(item.tags ?? [])],
          version: '1.0.0',
        });
      }
    } catch {
      // A corrupt optional manifest must never prevent the engine from starting.
    }
  }

  register(asset: AssetMetadata): void {
    this.assets.set(asset.id, asset);
  }

  get(id: string): AssetMetadata | undefined {
    return this.assets.get(id);
  }

  list(category?: AssetCategory): AssetMetadata[] {
    const all = Array.from(this.assets.values());
    return category ? all.filter((a) => a.category === category) : all;
  }

  search(query: string): AssetMetadata[] {
    const q = query.toLowerCase();
    return Array.from(this.assets.values()).filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  saveManifest(filePath: string): void {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(this.list(), null, 2), 'utf8');
  }
}
