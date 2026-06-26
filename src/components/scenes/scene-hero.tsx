import { BsPauseFill, BsPlayFill } from 'react-icons/bs/index';
import { LuSlidersHorizontal } from 'react-icons/lu/index';

import { getSceneLayers } from '@/data/scene-layers';
import type { ScenePreset } from '@/data/scenes';
import type { Language } from '@/lib/i18n';

import { SceneLayers } from './scene-layers';

import styles from './scenes.module.css';

interface SceneHeroProps {
  language: Language;
  onAdjust: () => void;
  onPreview: () => void;
  previewIsPlaying: boolean;
  scene: ScenePreset;
  t: (key: string, fallback?: string) => string;
}

export function SceneHero({
  language,
  onAdjust,
  onPreview,
  previewIsPlaying,
  scene,
  t,
}: SceneHeroProps) {
  const title = scene.title[language] ?? scene.title.zh;
  const description = scene.description[language] ?? scene.description.zh;
  const tags = scene.tags[language] ?? scene.tags.zh;
  const layers = getSceneLayers(scene.sounds, language);

  return (
    <section className={styles.hero} aria-labelledby="scene-title">
      <img
        alt=""
        aria-hidden="true"
        className={styles.heroImage}
        src={scene.backgroundImage}
      />
      <div className={styles.heroOverlay} />
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>{t('scene.eyebrow')}</p>
        <h1 className={styles.heroTitle} id="scene-title">
          {title}
        </h1>
        <p className={styles.heroDescription}>{description}</p>
        <div className={styles.tags}>
          {tags.map(tag => (
            <span className={styles.tag} key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className={styles.heroActions}>
          <button
            aria-pressed={previewIsPlaying}
            className={styles.primaryAction}
            onClick={onPreview}
            type="button"
          >
            {previewIsPlaying ? (
              <BsPauseFill aria-hidden="true" />
            ) : (
              <BsPlayFill aria-hidden="true" />
            )}
            {previewIsPlaying ? t('scene.pausePreview') : t('scene.preview')}
          </button>
          <button
            className={styles.secondaryAction}
            onClick={onAdjust}
            type="button"
          >
            <LuSlidersHorizontal aria-hidden="true" />
            {t('scene.useAndAdjust')}
          </button>
        </div>
      </div>
      <div className={styles.heroLayers}>
        <SceneLayers layers={layers} title={t('scene.layersTitle')} />
      </div>
    </section>
  );
}
