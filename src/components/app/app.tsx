import { useMemo, useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { BiSolidHeart } from 'react-icons/bi/index';
import { Howler } from 'howler';

import { useSoundStore } from '@/stores/sound';

import { Container } from '@/components/container';
import { StoreConsumer } from '@/components/store-consumer';
import { Buttons } from '@/components/buttons';
import { Categories } from '@/components/categories';
import { SharedModal } from '@/components/modals/shared';
import { Toolbar } from '@/components/toolbar';
import { SnackbarProvider } from '@/contexts/snackbar';
import { MediaControls } from '@/components/media-controls';
import { Scenes } from '@/components/scenes';
import { useLanguage } from '@/hooks/use-language';

import { sounds } from '@/data/sounds';
import { getSceneText, scenes } from '@/data/scenes';
import { FADE_OUT } from '@/constants/events';

import type { Sound } from '@/data/types';
import { subscribe } from '@/lib/event';
import sceneStyles from '@/components/scenes/scenes.module.css';

const MIXER_ID = 'moodist-mixer';
type MixerBase = 'blank' | 'scene';

export function App() {
  const categories = useMemo(() => sounds.categories, []);
  const { language, t } = useLanguage();
  const [selectedSceneId, setSelectedSceneId] = useState(scenes[0].id);
  const [mixerBase, setMixerBase] = useState<MixerBase>('scene');

  const favorites = useSoundStore(useShallow(state => state.getFavorites()));
  const pause = useSoundStore(state => state.pause);
  const lock = useSoundStore(state => state.lock);
  const unlock = useSoundStore(state => state.unlock);

  const favoriteSounds = useMemo(() => {
    const favoriteSounds = categories
      .map(category => category.sounds)
      .flat()
      .filter(sound => favorites.includes(sound.id));

    /**
     * Reorder based on the order of favorites
     */
    return favorites.map(favorite =>
      favoriteSounds.find(sound => sound.id === favorite),
    );
  }, [favorites, categories]);

  useEffect(() => {
    const onChange = () => {
      const { ctx } = Howler;

      if (ctx && !document.hidden) {
        setTimeout(() => {
          ctx.resume();
        }, 100);
      }
    };

    document.addEventListener('visibilitychange', onChange, false);

    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribe(FADE_OUT, (e: { duration: number }) => {
      lock();

      setTimeout(() => {
        pause();
        unlock();
      }, e.duration);
    });

    return unsubscribe;
  }, [pause, lock, unlock]);

  const allCategories = useMemo(() => {
    const favorites = [];

    if (favoriteSounds.length) {
      favorites.push({
        icon: <BiSolidHeart />,
        id: 'favorites',
        sounds: favoriteSounds as Array<Sound>,
        title: 'Favorites',
      });
    }

    return [...favorites, ...categories];
  }, [favoriteSounds, categories]);

  const selectedScene = useMemo(
    () => scenes.find(scene => scene.id === selectedSceneId) ?? scenes[0],
    [selectedSceneId],
  );

  const selectedSceneTitle = getSceneText(selectedScene.title, language);
  const mixerTitle =
    mixerBase === 'blank'
      ? t('scene.mixerTitleBlank')
      : t('scene.mixerTitleWithScene').replace('{scene}', selectedSceneTitle);

  const selectScene = (sceneId: string) => {
    setSelectedSceneId(sceneId);
    setMixerBase('scene');
  };

  return (
    <SnackbarProvider>
      <StoreConsumer>
        <MediaControls />
        <Scenes
          mixerId={MIXER_ID}
          selectedSceneId={selectedSceneId}
          onSelectScene={selectScene}
          onStartBlank={() => setMixerBase('blank')}
          onUseScene={() => setMixerBase('scene')}
        />
        <Container wide>
          <div id="app" />
          <section id={MIXER_ID}>
            <div className={sceneStyles.mixerIntro}>
              <p className={sceneStyles.eyebrow}>{t('scene.mixerEyebrow')}</p>
              <h2 className={sceneStyles.mixerTitle}>{mixerTitle}</h2>
            </div>
            <Buttons />
            <Categories categories={allCategories} />
          </section>
        </Container>

        <Toolbar />
        <SharedModal />
      </StoreConsumer>
    </SnackbarProvider>
  );
}
