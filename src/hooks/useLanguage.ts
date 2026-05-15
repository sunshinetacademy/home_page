import { useState, useCallback, useEffect } from 'react';
import { translations, type Language, type TranslationType } from '@/i18n/translations';

export function useLanguage() {
  const [lang, setLang] = useState<Language>('ar');
  const [dir, setDir] = useState<'rtl' | 'ltr'>('rtl');

  const toggleLanguage = useCallback(() => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    setDir(newLang === 'ar' ? 'rtl' : 'ltr');
  }, [lang]);

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    document.body.dir = dir;
    document.body.style.fontFamily = lang === 'ar' ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif";
  }, [lang, dir]);

  const t = translations[lang] as TranslationType;

  return { lang, dir, toggleLanguage, t };
}
