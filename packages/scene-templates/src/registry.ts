import type React from 'react';
import type { SceneTemplateType } from '@papercraft/project-schema';
import type { SceneTemplateProps } from './SharedStage';
import {
  CinematicEndingScene,
  DiagramScene,
  DocumentScene,
  EnvironmentRevealScene,
  ObjectAssemblyScene,
} from './TelegraphScenes';
import {
  CharacterInteractionScene,
  ComparisonScene,
  HistoricalPortraitScene,
  MachineRevealScene,
  PaperMapScene,
  PaperTransitionScene,
  QuestionScene,
  QuoteScene,
  TimelineScene,
} from './DocumentaryTemplates';

export type SceneTemplateComponent = React.FC<SceneTemplateProps>;

export class SceneTemplateRegistry {
  private readonly map = new Map<SceneTemplateType, SceneTemplateComponent>();

  register(type: SceneTemplateType, component: SceneTemplateComponent): void {
    this.map.set(type, component);
  }

  get(type: SceneTemplateType): SceneTemplateComponent {
    const comp = this.map.get(type);
    if (!comp) {
      throw new Error(`Scene template "${type}" is not registered.`);
    }
    return comp;
  }

  has(type: SceneTemplateType): boolean {
    return this.map.has(type);
  }

  list(): SceneTemplateType[] {
    return Array.from(this.map.keys());
  }
}

export function createDefaultSceneRegistry(): SceneTemplateRegistry {
  const registry = new SceneTemplateRegistry();
  registry.register('HistoricalPortraitScene', HistoricalPortraitScene);
  registry.register('MachineRevealScene', MachineRevealScene);
  registry.register('PaperMapScene', PaperMapScene);
  registry.register('TimelineScene', TimelineScene);
  registry.register('DocumentScene', DocumentScene);
  registry.register('QuoteScene', QuoteScene);
  registry.register('DiagramScene', DiagramScene);
  registry.register('ComparisonScene', ComparisonScene);
  registry.register('EnvironmentRevealScene', EnvironmentRevealScene);
  registry.register('CharacterInteractionScene', CharacterInteractionScene);
  registry.register('ObjectAssemblyScene', ObjectAssemblyScene);
  registry.register('PaperTransitionScene', PaperTransitionScene);
  registry.register('QuestionScene', QuestionScene);
  registry.register('CinematicEndingScene', CinematicEndingScene);
  return registry;
}

export const defaultSceneRegistry = createDefaultSceneRegistry();
