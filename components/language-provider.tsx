'use client';

import * as React from 'react';
import { dictionaries, LOCALES, type Locale, type UiDictionary } from '@/config/i18n';

const STORAGE_KEY = 'farrux-portfolio-locale';
const LOCALE_EVENT = 'farrux-locale-change';

function subscribeLocale(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'uz' || stored === 'ru' || stored === 'us') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'us';
}

function getServerLocaleSnapshot(): Locale {
  return 'us';
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: UiDictionary;
}

const LanguageContext = React.createContext<LanguageContextValue>({
  locale: 'us',
  setLocale: () => {},
  t: dictionaries.us,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = React.useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );

  React.useEffect(() => {
    const meta = LOCALES.find((item) => item.code === locale);
    if (meta) {
      document.documentElement.lang = meta.htmlLang;
    }
  }, [locale]);

  const setLocale = React.useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
    }),
    [locale, setLocale]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return React.useContext(LanguageContext);
}
