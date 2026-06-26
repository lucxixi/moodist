import { IoSettingsSharp } from 'react-icons/io5/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface SettingsProps {
  open: () => void;
}

export function Settings({ open }: SettingsProps) {
  const { t } = useLanguage();

  return (
    <Item
      icon={<IoSettingsSharp />}
      label={t('menu.settings')}
      shortcut="Shift + G"
      onClick={open}
    />
  );
}
