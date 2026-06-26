import { FaHeadphonesAlt } from 'react-icons/fa/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface BinauralProps {
  open: () => void;
}

export function Binaural({ open }: BinauralProps) {
  const { t } = useLanguage();

  return (
    <Item
      icon={<FaHeadphonesAlt />}
      label={t('menu.binaural')}
      onClick={open}
    />
  );
}
