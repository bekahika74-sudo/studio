
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';

import en from './locales/en.json';
import ar from './locales/ar.json';
import pt from './locales/pt.json';
import de from './locales/de.json';
import es from './locales/es.json';

export const locales = { en, ar, pt, de, es };

export const localeDetails = [
    { id: 'en', name: 'English' },
    { id: 'es', name: 'Español' },
    { id: 'de', name: 'Deutsch' },
    { id: 'pt', name: 'Português' },
    { id: 'ar', name: 'العربية' },
];

export type Locale = keyof typeof locales;

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [storedLocale, setStoredLocale] = useLocalStorage<Locale>('muscle-mentor-locale', 'en');
  const [locale, setLocale] = useState<Locale>(storedLocale);

  useEffect(() => {
    setLocale(storedLocale);
  }, [storedLocale]);
  
  useEffect(() => {
    document.documentElement.lang = locale;
    if (locale === 'ar') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
  }, [locale]);

  const t = useCallback((key: string, params?: Record<string, string | number>): string => {
    const lang = locales[locale] || locales.en;
    let text = key.split('.').reduce((obj: any, k) => obj?.[k], lang);

    if (text === undefined) {
        // Fallback to English if key not found
        text = key.split('.').reduce((obj: any, k) => obj?.[k], locales.en);
        if (text === undefined) {
            return key; // return key if not found in english either
        }
    }

    if (params && typeof text === 'string') {
      Object.keys(params).forEach(pKey => {
        text = text.replace(`{${pKey}}`, String(params[pKey]));
      });
    }

    return text;
  }, [locale]);
  
  const handleSetLocale = (newLocale: Locale) => {
      setStoredLocale(newLocale);
      setLocale(newLocale);
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale: handleSetLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
