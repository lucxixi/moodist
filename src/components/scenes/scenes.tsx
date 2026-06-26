import { useMemo } from 'react';

import { scenes, type ScenePreset } from '@/data/scenes';
import { useLanguage } from '@/hooks/use-language';
import { useSoundStore } from '@/stores/sound';

import { SceneHero } from './scene-hero';
import { SceneList } from './scene-list';

import styles from './scenes.module.css';

interface ScenesProps {
  mixerId: string;
  onSelectScene: (sceneId: string) => void;
  onStartBlank: () => void;
  onUseScene: () => void;
  selectedSceneId: string;
}

export function Scenes({
  mixerId,
  onSelectScene,
  onStartBlank,
  onUseScene,
  selectedSceneId,
}: ScenesProps) {
  const { language, t } = useLanguage();
  const currentSounds = useSoundStore(state => state.sounds);
  const isPlaying = useSoundStore(state => state.isPlaying);
  const override = useSoundStore(state => state.override);
  const pause = useSoundStore(state => state.pause);
  const play = useSoundStore(state => state.play);
  const unselectAll = useSoundStore(state => state.unselectAll);

  const selectedScene: ScenePreset = useMemo(
    () => scenes.find(scene => scene.id === selectedSceneId) ?? scenes[0],
    [selectedSceneId],
  );

  const sceneIsApplied = useMemo(() => {
    const sceneSounds = Object.entries(selectedScene.sounds);
    const selectedSounds = Object.entries(currentSounds).filter(
      ([, sound]) => sound.isSelected,
    );

    if (sceneSounds.length !== selectedSounds.length) return false;

    return sceneSounds.every(([id, volume]) => {
      const currentSound = currentSounds[id];

      return (
        currentSound?.isSelected &&
        Math.abs(currentSound.volume - volume) < 0.01
      );
    });
  }, [currentSounds, selectedScene.sounds]);

  const previewIsPlaying = sceneIsApplied && isPlaying;

  const applyScene = () => {
    onUseScene();
    override(selectedScene.sounds);
    play();
  };

  const previewScene = () => {
    if (previewIsPlaying) {
      pause();
      return;
    }

    onUseScene();

    if (!sceneIsApplied) {
      override(selectedScene.sounds);
    }

    play();
  };

  const startBlankMix = () => {
    unselectAll();
    pause();
    onStartBlank();
    document.getElementById(mixerId)?.scrollIntoView({ block: 'start' });
  };

  const adjustScene = () => {
    applyScene();
    document.getElementById(mixerId)?.scrollIntoView({ block: 'start' });
  };

  return (
    <div className={styles.scenes}>
      <SceneHero
        language={language}
        onAdjust={adjustScene}
        onPreview={previewScene}
        previewIsPlaying={previewIsPlaying}
        scene={selectedScene}
        t={t}
      />
      <SceneList
        language={language}
        onSelect={onSelectScene}
        onStartBlank={startBlankMix}
        scenes={scenes}
        selectedSceneId={selectedSceneId}
        t={t}
      />
    </div>
  );
}
