import "server-only";

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  uk: () => import("./dictionaries/uk.json").then((module) => module.default),
};

export type Locale = keyof typeof dictionaries;
export const hasLocale = (locale: string): locale is Locale => Object.hasOwn(dictionaries, locale);
export const getDictionary = (locale: Locale) => dictionaries[locale]();
