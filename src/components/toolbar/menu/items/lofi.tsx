import { IoIosMusicalNote } from 'react-icons/io/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface LofiProps {
  open: () => void;
}

export function Lofi({ open }: LofiProps) {
  const { t } = useLanguage();

  return (
    <Item icon={<IoIosMusicalNote />} label={t('menu.lofi')} onClick={open} />
  );
}
