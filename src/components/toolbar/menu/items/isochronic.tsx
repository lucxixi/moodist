import { TbWaveSine } from 'react-icons/tb/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface IsochronicProps {
  open: () => void;
}

export function Isochronic({ open }: IsochronicProps) {
  const { t } = useLanguage();

  return (
    <Item icon={<TbWaveSine />} label={t('menu.isochronic')} onClick={open} />
  );
}
