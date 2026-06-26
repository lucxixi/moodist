import { IoMdFlower } from 'react-icons/io/index';

import { Item } from '../item';
import { useLanguage } from '@/hooks/use-language';

interface BreathingExerciseProps {
  open: () => void;
}

export function BreathingExercise({ open }: BreathingExerciseProps) {
  const { t } = useLanguage();

  return (
    <Item
      icon={<IoMdFlower />}
      label={t('menu.breathing')}
      shortcut="Shift + B"
      onClick={open}
    />
  );
}
