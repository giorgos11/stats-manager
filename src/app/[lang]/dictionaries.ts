// Define and export the dictionaries object
export const dictionaries = {
  en: () =>
    import("../../dictionaries/en.json").then((module) => module.default),
  el: () =>
    import("../../dictionaries/el.json").then((module) => module.default),
};

export type TLocale = keyof typeof dictionaries;
export type TDictionary = Awaited<ReturnType<(typeof dictionaries)[TLocale]>>;

export async function getDictionary(locale: TLocale = "en") {
  return dictionaries[locale]();
}

export const dictionaryCodes: TLocale[] = ["el", "en"];

export const defaultDictionary = "el";
