"use client";

import { IRootDictionary } from "@/types/dictionary";
import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";

const TranslationContext = createContext<unknown | undefined>(undefined);

interface ITranslationProvider {
  dict: IRootDictionary;
  children: ReactNode;
}

export const TranslationProvider = ({
  dict,
  children,
}: ITranslationProvider) => (
  <SuspenseWithLoader>
    <TranslationContext.Provider value={dict}>
      {children}
    </TranslationContext.Provider>
  </SuspenseWithLoader>
);

export const useTranslation = () => {
  const translationContext = useContext(TranslationContext);

  if (!translationContext) {
    throw new Error("No translationContext found");
  }

  return translationContext as IRootDictionary;
};
