'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import type { Locale, LocalizedText } from '@/domain/entities/locale';
import { resolveLocalizedText } from '@/domain/entities/locale';
import { UI_DICTIONARY, type UIDictionary } from '@/infrastructure/i18n/dictionary';

export type Theme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';
const LOCALE_STORAGE_KEY = 'portfolio-locale';
const PREF_CHANGE_EVENT = 'portfolio-preferences-change';

interface PreferencesContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  theme: Theme;
  toggleTheme: () => void;
  t: UIDictionary;
  localize: (text: LocalizedText) => string;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function subscribePreferences(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(PREF_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(PREF_CHANGE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'th';
  } catch {
    return 'th';
  }
}

function getThemeSnapshot(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

const getServerLocale = (): Locale => 'th';
const getServerTheme = (): Theme => 'dark';

function emitPreferenceChange() {
  window.dispatchEvent(new Event(PREF_CHANGE_EVENT));
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribePreferences,
    getLocaleSnapshot,
    getServerLocale,
  );
  const theme = useSyncExternalStore(
    subscribePreferences,
    getThemeSnapshot,
    getServerTheme,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const setLocale = useCallback((nextLocale: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage write failures.
    }
    emitPreferenceChange();
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'th' ? 'en' : 'th');
  }, [locale, setLocale]);

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage write failures.
    }
    emitPreferenceChange();
  }, [theme]);

  const localize = useCallback(
    (text: LocalizedText) => resolveLocalizedText(text, locale),
    [locale],
  );

  const value = useMemo<PreferencesContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      theme,
      toggleTheme,
      t: UI_DICTIONARY[locale],
      localize,
    }),
    [locale, setLocale, toggleLocale, theme, toggleTheme, localize],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return ctx;
}
