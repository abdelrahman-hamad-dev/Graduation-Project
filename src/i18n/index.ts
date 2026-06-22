import ar from "./locales/ar";
import en from "./locales/en";
import type { Language, Translations } from "./types";

const translations: Record<Language, Translations> = { ar, en };

export function getTranslations(language: Language): Translations {
  return translations[language];
}

export function interpolate(text: string, params?: Record<string, string | number>): string {
  if (!params) return text;
  return Object.entries(params).reduce(
    (result, [key, value]) => result.replace(new RegExp(`\\{${key}\\}`, "g"), String(value)),
    text
  );
}

export function createTranslator(language: Language) {
  const dict = getTranslations(language);

  function resolve(path: string): string {
    const value = path.split(".").reduce<unknown>((acc, key) => {
      if (acc && typeof acc === "object" && key in acc) {
        return (acc as Record<string, unknown>)[key];
      }
      return undefined;
    }, dict);

    return typeof value === "string" ? value : path;
  }

  return function t(path: string, params?: Record<string, string | number>): string {
    return interpolate(resolve(path), params);
  };
}

export * from "./types";
