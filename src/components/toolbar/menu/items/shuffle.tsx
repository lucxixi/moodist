import { BiShuffle } from 'react-icons/bi/index';

import { useSoundStore } from '@/stores/sound';
import { useLanguage } from '@/hooks/use-language';

import { Item } from '../item';

export function Shuffle() {
  const shuffle = useSoundStore(state => state.shuffle);
  const locked = useSoundStore(state => state.locked);
  const { t } = useLanguage();

  return (
    <Item
      disabled={locked}
      icon={<BiShuffle />}
      label={t('menu.shuffle')}
      onClick={shuffle}
    />
  );
}
