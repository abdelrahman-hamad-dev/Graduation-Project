import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LANGUAGE,
  STORAGE_KEY,
  createTranslator,
  getTranslations,
  type Direction,
  type Language
} from "../i18n";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  dir: Direction;
  t: ReturnType<typeof createTranslator>;
  translations: ReturnType<typeof getTranslations>;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "ar" || stored === "en") return stored;
  } catch {
    // localStorage may be unavailable
  }
  return DEFAULT_LANGUAGE;
}

function getDirection(language: Language): Direction {
  return language === "ar" ? "rtl" : "ltr";
}

export function LanguageProvider(props: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(loadStoredLanguage);

  const dir = getDirection(language);
  const translations = useMemo(() => getTranslations(language), [language]);
  const t = useMemo(() => createTranslator(language), [language]);

  function setLanguage(next: Language) {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage may be unavailable
    }
  }

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.title = translations.app.title;
  }, [language, dir, translations.app.title]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, dir, t, translations }),
    [language, dir, t, translations]
  );

  return <LanguageContext.Provider value={value}>{props.children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
