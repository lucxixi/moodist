import { useMemo, useState } from 'react';

import type { ScenePreset } from '@/data/scenes';
import type { ScenePurpose } from '@/data/scenes';
import type { Language } from '@/lib/i18n';

import styles from './scenes.module.css';

type SceneFilter = 'all' | ScenePurpose;

const sceneFilters: Array<SceneFilter> = [
  'all',
  'focus',
  'rest',
  'work',
  'nature',
  'sleep',
];

interface SceneListProps {
  language: Language;
  onSelect: (sceneId: string) => void;
  onStartBlank: () => void;
  scenes: Array<ScenePreset>;
  selectedSceneId: string;
  t: (key: string, fallback?: string) => string;
}

export function SceneList({
  language,
  onSelect,
  onStartBlank,
  scenes,
  selectedSceneId,
  t,
}: SceneListProps) {
  const [activeFilter, setActiveFilter] = useState<SceneFilter>('all');
  const filteredScenes = useMemo(
    () =>
      activeFilter === 'all'
        ? scenes
        : scenes.filter(scene => scene.purposes.includes(activeFilter)),
    [activeFilter, scenes],
  );
  const countCopy = t(
    'scene.filteredCount',
    `${filteredScenes.length} / ${scenes.length}`,
  )
    .replace('{visible}', String(filteredScenes.length))
    .replace('{total}', String(scenes.length));

  return (
    <section className={styles.listSection} aria-labelledby="featured-scenes">
      <div className={styles.sectionHeader}>
        <div>
          <p className={styles.eyebrow}>{t('scene.listEyebrow')}</p>
          <h2 className={styles.sectionTitle} id="featured-scenes">
            {t('scene.listTitle')}
          </h2>
        </div>
        <div className={styles.sectionActions}>
          <p className={styles.sceneCount}>{countCopy}</p>
          <button
            className={styles.blankMixButton}
            onClick={onStartBlank}
            type="button"
          >
            {t('scene.startBlank')}
          </button>
        </div>
      </div>
      <div
        aria-label={t('scene.filterLabel')}
        className={styles.filterBar}
        role="group"
      >
        {sceneFilters.map(filter => (
          <button
            aria-pressed={activeFilter === filter}
            className={styles.filterButton}
            data-active={activeFilter === filter}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            type="button"
          >
            {t(`scene.filter.${filter}`)}
          </button>
        ))}
      </div>
      <div className={styles.sceneGrid}>
        {filteredScenes.map(scene => {
          const selected = scene.id === selectedSceneId;
          const title = scene.title[language] ?? scene.title.zh;
          const tags = scene.tags[language] ?? scene.tags.zh;

          return (
            <button
              aria-pressed={selected}
              className={styles.sceneCard}
              data-selected={selected}
              key={scene.id}
              onClick={() => onSelect(scene.id)}
              type="button"
            >
              <img
                alt=""
                aria-hidden="true"
                className={styles.cardImage}
                src={scene.backgroundImage}
              />
              <span className={styles.cardShade} />
              <span className={styles.cardContent}>
                {selected && (
                  <span className={styles.cardStatus}>
                    {t('scene.currentShort')}
                  </span>
                )}
                <span className={styles.cardTitle}>{title}</span>
                <span className={styles.cardTags}>
                  {tags.slice(0, 2).map(tag => (
                    <span className={styles.cardTag} key={tag}>
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
