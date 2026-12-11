import { useLayoutEffect, useState } from 'react';
import { LanguageContext } from './useLanguage.js';
import { messages } from './messages.js';

const STORAGE_KEY = 'frame:language';

function getSavedLanguage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'uk';
  } catch {
    return 'uk';
  }
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getSavedLanguage);

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The current language still applies when storage is unavailable.
    }
  }, [language]);

  return (
    <LanguageContext value={{ language, setLanguage, copy: messages[language] }}>
      {children}
    </LanguageContext>
  );
}
