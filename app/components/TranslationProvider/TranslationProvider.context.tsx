"use client";

import { IRootDictionary } from "@/types/dictionary";
import { createContext, useContext } from "react";

const TranslationContext = createContext<unknown | undefined>(undefined);

interface ITranslationProvider {
  dict: IRootDictionary;
  children: React.ReactNode;
}

export const TranslationProvider = ({
  dict,
  children,
}: ITranslationProvider) => (
  <TranslationContext.Provider value={dict}>
    {children}
  </TranslationContext.Provider>
);

export const useTranslation = () => {
  const translationContext = useContext(TranslationContext);

  if (!translationContext) {
    throw new Error("No translationContext found");
  }

  return translationContext as IRootDictionary;
};
