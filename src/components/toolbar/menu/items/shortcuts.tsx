import { MdKeyboardCommandKey } from 'react-icons/md/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface ShortcutsProps {
  open: () => void;
}

export function Shortcuts({ open }: ShortcutsProps) {
  const { t } = useLanguage();

  return (
    <Item
      icon={<MdKeyboardCommandKey />}
      label={t('menu.shortcuts')}
      shortcut="Shift + H"
      onClick={open}
    />
  );
}
