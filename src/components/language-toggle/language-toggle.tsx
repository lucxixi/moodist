import { useEffect } from 'react';

import { setStoredLanguage, translate } from '@/lib/i18n';
import { useLanguage } from '@/hooks/use-language';

import styles from './language-toggle.module.css';

function applyStaticTranslations(language: 'zh' | 'en') {
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (!key) return;

    element.textContent = translate(key, language, element.textContent ?? '');
  });
}

export function LanguageToggle() {
  const { language, t } = useLanguage();
  const nextLanguage = language === 'zh' ? 'en' : 'zh';

  useEffect(() => {
    applyStaticTranslations(language);
  }, [language]);

  const handleToggle = () => {
    setStoredLanguage(nextLanguage);
  };

  return (
    <button
      aria-label={t('language.toggle.aria')}
      className={styles.toggle}
      type="button"
      onClick={handleToggle}
    >
      <span className={language === 'zh' ? styles.active : undefined}>
        {t('language.zh')}
      </span>
      <span aria-hidden="true" className={styles.divider}>
        /
      </span>
      <span className={language === 'en' ? styles.active : undefined}>
        {t('language.en')}
      </span>
    </button>
  );
}
