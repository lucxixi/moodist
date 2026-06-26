import { MdOutlineTimer } from 'react-icons/md/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface CountdownProps {
  open: () => void;
}

export function Countdown({ open }: CountdownProps) {
  const { t } = useLanguage();

  return (
    <Item
      icon={<MdOutlineTimer />}
      label={t('menu.countdown')}
      shortcut="Shift + C"
      onClick={open}
    />
  );
}
