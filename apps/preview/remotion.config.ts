import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Config } from '@remotion/cli/config';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

Config.overrideWebpackConfig((currentConfiguration) => {
  return {
    ...currentConfiguration,
    resolve: {
      ...currentConfiguration.resolve,
      alias: {
        ...currentConfiguration.resolve?.alias,
        '@papercraft/project-schema': path.join(rootDir, 'packages/project-schema/src/index.ts'),
        '@papercraft/animation-core': path.join(rootDir, 'packages/animation-core/src/index.ts'),
        '@papercraft/paper-materials': path.join(rootDir, 'packages/paper-materials/src/index.ts'),
        '@papercraft/camera-system': path.join(rootDir, 'packages/camera-system/src/index.tsx'),
        '@papercraft/object-system': path.join(rootDir, 'packages/object-system/src/index.tsx'),
        '@papercraft/character-system': path.join(rootDir, 'packages/character-system/src/index.tsx'),
        '@papercraft/timeline': path.join(rootDir, 'packages/timeline/src/index.ts'),
        '@papercraft/scene-templates': path.join(rootDir, 'packages/scene-templates/src/index.ts'),
        '@papercraft/audio-engine': path.join(rootDir, 'packages/audio-engine/src/index.ts'),
        '@papercraft/subtitle-engine': path.join(rootDir, 'packages/subtitle-engine/src/index.ts'),
        '@papercraft/asset-manager': path.join(rootDir, 'packages/asset-manager/src/index.ts'),
        '@papercraft/ai-planner': path.join(rootDir, 'packages/ai-planner/src/index.ts'),
        '@papercraft/theme-paper-craft': path.join(rootDir, 'themes/paper-craft/src/index.ts'),
      },
    },
  };
});
