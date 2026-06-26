import { RiPlayListFill } from 'react-icons/ri/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface PresetsProps {
  open: () => void;
}

export function Presets({ open }: PresetsProps) {
  const { t } = useLanguage();

  return (
    <Item
      icon={<RiPlayListFill />}
      label={t('menu.presets')}
      shortcut="Shift + Alt + P"
      onClick={open}
    />
  );
}
