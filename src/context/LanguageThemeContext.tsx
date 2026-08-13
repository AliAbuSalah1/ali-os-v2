import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, Direction, Theme, TRANSLATIONS } from '../i18n/translations';

interface LanguageThemeContextType {
  lang: Language;
  dir: Direction;
  theme: Theme;
  t: typeof TRANSLATIONS['en'];
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const LanguageThemeContext = createContext<LanguageThemeContextType | undefined>(undefined);

const LANG_STORAGE_KEY = 'ali-os-language';
const THEME_STORAGE_KEY = 'ali-os-theme';

export const LanguageThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
    return 'en';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark';
  });

  const dir: Direction = lang === 'ar' ? 'rtl' : 'ltr';

  // Synchronize document attributes on language change
  useEffect(() => {
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang, dir]);

  // Synchronize theme class on theme change
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleLanguage = () => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const setLanguage = (newLang: Language) => {
    setLangState(newLang);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const t = TRANSLATIONS[lang];

  return (
    <LanguageThemeContext.Provider
      value={{
        lang,
        dir,
        theme,
        t,
        toggleLanguage,
        setLanguage,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </LanguageThemeContext.Provider>
  );
};

export const useLanguageTheme = () => {
  const context = useContext(LanguageThemeContext);
  if (!context) {
    throw new Error('useLanguageTheme must be used within a LanguageThemeProvider');
  }
  return context;
};
