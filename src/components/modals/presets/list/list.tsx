import { FaPlay, FaRegTrashAlt } from 'react-icons/fa/index';

import styles from './list.module.css';

import { useLanguage } from '@/hooks/use-language';
import { useSoundStore } from '@/stores/sound';
import { usePresetStore } from '@/stores/preset';

interface ListProps {
  close: () => void;
}

export function List({ close }: ListProps) {
  const { t } = useLanguage();
  const presets = usePresetStore(state => state.presets);
  const changeName = usePresetStore(state => state.changeName);
  const deletePreset = usePresetStore(state => state.deletePreset);
  const override = useSoundStore(state => state.override);
  const play = useSoundStore(state => state.play);

  return (
    <div className={styles.list}>
      <h3 className={styles.title}>
        {t('preset.listTitle')} {presets.length > 0 && `(${presets.length})`}
      </h3>

      {!presets.length && <p className={styles.empty}>{t('preset.empty')}</p>}

      {presets.map(preset => (
        <div className={styles.preset} key={preset.id}>
          <input
            placeholder={t('preset.untitled')}
            type="text"
            value={preset.label}
            onChange={e => changeName(preset.id, e.target.value)}
          />
          <button
            aria-label={t('preset.delete')}
            onClick={() => deletePreset(preset.id)}
          >
            <FaRegTrashAlt aria-hidden="true" />
          </button>
          <button
            aria-label={t('preset.load')}
            className={styles.primary}
            onClick={() => {
              override(preset.sounds);
              play();
              close();
            }}
          >
            <FaPlay aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
