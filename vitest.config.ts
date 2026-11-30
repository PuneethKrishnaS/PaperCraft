import path from 'node:path';
import { defineConfig } from 'vitest/config';

const r = (p: string) => path.resolve(__dirname, p);

export default defineConfig({
  resolve: {
    alias: {
      '@papercraft/project-schema': r('packages/project-schema/src/index.ts'),
      '@papercraft/animation-core': r('packages/animation-core/src/index.ts'),
      '@papercraft/paper-materials': r('packages/paper-materials/src/index.ts'),
      '@papercraft/camera-system': r('packages/camera-system/src/index.tsx'),
      '@papercraft/object-system': r('packages/object-system/src/index.tsx'),
      '@papercraft/character-system': r('packages/character-system/src/index.tsx'),
      '@papercraft/timeline': r('packages/timeline/src/index.ts'),
      '@papercraft/scene-templates': r('packages/scene-templates/src/index.ts'),
      '@papercraft/audio-engine': r('packages/audio-engine/src/index.ts'),
      '@papercraft/subtitle-engine': r('packages/subtitle-engine/src/index.ts'),
      '@papercraft/asset-manager': r('packages/asset-manager/src/index.ts'),
      '@papercraft/ai-planner': r('packages/ai-planner/src/index.ts'),
      '@papercraft/render-engine': r('packages/render-engine/src/index.ts'),
      '@papercraft/qc-engine': r('packages/qc-engine/src/index.ts'),
      '@papercraft/theme-paper-craft': r('themes/paper-craft/src/index.ts'),
    },
  },
  test: {
    include: ['tests/**/*.test.ts'],
  },
});
