import { sounds } from '@/data/sounds';
import { translateSound, type Language } from '@/lib/i18n';

export interface SceneLayer {
  id: string;
  label: string;
  value: number;
}

const soundLabels = new Map(
  sounds.categories
    .flatMap(category => category.sounds)
    .map(sound => [sound.id, sound.label]),
);

export function getSceneLayers(
  sceneSounds: Record<string, number>,
  language: Language,
): Array<SceneLayer> {
  return Object.entries(sceneSounds).map(([id, volume]) => {
    const fallback = soundLabels.get(id) ?? id;

    return {
      id,
      label: translateSound(id, fallback, language),
      value: Math.round(volume * 100),
    };
  });
}
