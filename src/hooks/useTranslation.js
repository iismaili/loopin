import { useState, useEffect } from 'react';
import { translations } from '../utils/i18n';

export function useTranslation() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const loadLang = () => {
      const savedSettings = localStorage.getItem('loopin_settings');
      if (savedSettings) {
        try {
          const parsed = JSON.parse(savedSettings);
          if (parsed.language) {
            setLang(parsed.language);
          }
        } catch (e) {
          console.error(e);
        }
      } else {
        // Fallback to browser language if available and supported, otherwise English
        const browserLang = navigator.language.split('-')[0];
        if (translations[browserLang]) {
          setLang(browserLang);
        }
      }
    };

    loadLang();
    window.addEventListener('storage', loadLang);
    return () => window.removeEventListener('storage', loadLang);
  }, []);

  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  return { t, lang };
}
