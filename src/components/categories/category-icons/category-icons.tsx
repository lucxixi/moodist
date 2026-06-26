import { sounds } from '@/data/sounds';
import { useMemo } from 'react';
import styles from './category-icons.module.css';
import { Container } from '@/components/container';
import { Tooltip } from '@/components/tooltip';
import { useLanguage } from '@/hooks/use-language';
import { translateCategory } from '@/lib/i18n';

export default function CategoryIcons() {
  const categories = useMemo(() => sounds.categories, []);
  const { language, t } = useLanguage();

  const goto = (id: string) => {
    const category = document.getElementById(`category-${id}`);
    category?.scrollIntoView();
  };

  return (
    <Container>
      <div className={styles.wrapper}>
        <h3 className={styles.title}>{t('common.categories')}</h3>
        <div className={styles.categoryIconsWrapper}>
          <Tooltip.Provider delayDuration={0}>
            {categories.map(category => {
              const title = translateCategory(
                category.id,
                category.title,
                language,
              );

              return (
                <Tooltip content={title} key={category.id} placement="bottom">
                  <button
                    aria-label={title}
                    className={styles.icon}
                    onClick={() => goto(category.id)}
                  >
                    {category.icon}
                  </button>
                </Tooltip>
              );
            })}
          </Tooltip.Provider>
        </div>
      </div>
    </Container>
  );
}
