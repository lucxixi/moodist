import { MdTaskAlt } from 'react-icons/md/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface TodoProps {
  open: () => void;
}

export function Todo({ open }: TodoProps) {
  const { t } = useLanguage();

  return (
    <Item
      icon={<MdTaskAlt />}
      label={t('menu.todo')}
      shortcut="Shift + T"
      onClick={open}
    />
  );
}
