import { MdOutlineAvTimer } from 'react-icons/md/index';

import { Item } from '../item';

import { usePomodoroStore } from '@/stores/pomodoro';
import { useLanguage } from '@/hooks/use-language';

interface PomodoroProps {
  open: () => void;
}

export function Pomodoro({ open }: PomodoroProps) {
  const running = usePomodoroStore(state => state.running);
  const { t } = useLanguage();

  return (
    <Item
      active={running}
      icon={<MdOutlineAvTimer />}
      label={t('menu.pomodoro')}
      shortcut="Shift + P"
      onClick={open}
    />
  );
}
