import { useEffect, useState } from 'react';

import {
  LANGUAGE_CHANGE_EVENT,
  getStoredLanguage,
  translate,
  type Language,
} from '@/lib/i18n';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => getStoredLanguage());

  useEffect(() => {
    const handleLanguageChange = () => setLanguage(getStoredLanguage());

    window.addEventListener(LANGUAGE_CHANGE_EVENT, handleLanguageChange);

    return () =>
      window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleLanguageChange);
  }, []);

  return {
    language,
    t: (key: string, fallback?: string) => translate(key, language, fallback),
  };
}
