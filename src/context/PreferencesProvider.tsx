import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { dictionaries, type Lang } from '../i18n';
import {
  LANG_KEY,
  PreferencesContext,
  THEME_KEY,
  readStorage,
  writeStorage,
  type Theme,
} from './preferences';

function initialTheme(): Theme {
  const stored = readStorage(THEME_KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function initialLang(): Lang {
  const stored = readStorage(LANG_KEY);
  if (stored === 'en' || stored === 'es') return stored;
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#070a09' : '#f4f6f1');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dictionaries[lang].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', dictionaries[lang].meta.description);
  }, [lang]);

  const setTheme = useCallback((next: Theme) => {
    writeStorage(THEME_KEY, next);
    setThemeState(next);
  }, []);
  const setLang = useCallback((next: Lang) => {
    writeStorage(LANG_KEY, next);
    setLangState(next);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
      lang,
      setLang,
      toggleLang: () => setLang(lang === 'en' ? 'es' : 'en'),
      t: dictionaries[lang],
    }),
    [theme, lang, setTheme, setLang],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
