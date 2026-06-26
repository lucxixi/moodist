import { Modal } from '@/components/modal';
import { useLanguage } from '@/hooks/use-language';
import { New } from './new';
import { List } from './list';

import styles from './presets.module.css';

interface PresetsModalProps {
  onClose: () => void;
  show: boolean;
}

export function PresetsModal({ onClose, show }: PresetsModalProps) {
  const { t } = useLanguage();

  return (
    <Modal show={show} onClose={onClose}>
      <h2 className={styles.title}>{t('preset.title')}</h2>
      <New />
      <div className={styles.divider} />
      <List close={onClose} />
    </Modal>
  );
}
