import { Sounds } from '@/components/sounds';

import styles from './category.module.css';

import type { Category } from '@/data/types';
import { useLanguage } from '@/hooks/use-language';
import { translateCategory } from '@/lib/i18n';

interface CategoryProps extends Category {
  functional?: boolean;
}

export function Category({
  functional = true,
  icon,
  id,
  sounds,
  title,
}: CategoryProps) {
  const { language } = useLanguage();
  const translatedTitle = translateCategory(id, title, language);

  return (
    <div className={styles.category} id={`category-${id}`}>
      <div className={styles.iconContainer}>
        <div className={styles.tail} />
        <div aria-hidden="true" className={styles.icon}>
          {icon}
        </div>
      </div>

      <div className={styles.title}>{translatedTitle}</div>

      <Sounds functional={functional} id={id} sounds={sounds} />
    </div>
  );
}
