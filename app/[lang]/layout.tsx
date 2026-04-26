import { elGR, enUS } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { CssBaseline, ThemeProvider } from "@mui/material";
import type { ReactNode } from "react";

import "@/app/[lang]/globals.css";

import theme from "@/theme/theme.constants.client";
import { Header } from "@/app/components/Header/Header.component";
import { SnackbarProvider } from "@/app/components/Snackbars/SnackbarProvider.context.client";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { TranslationProvider } from "@/app/components/TranslationProvider/TranslationProvider.context";
import { dictionaryCodes, getDictionary, TLocale } from "@/app/[lang]/dictionaries";

const clerkLocaleMap = {
  en: enUS,
  el: elGR,
};

interface IRootLayout {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: IRootLayout) {
  const { lang } = await params;
  const dict = await getDictionary(lang as TLocale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export async function generateStaticParams() {
  return dictionaryCodes.map((lang) => ({
    lang,
  }));
}

export default async function RootLayout({ children, params }: IRootLayout) {
  const { lang } = await params;
  const langTyped = lang as TLocale;
  const dict = await getDictionary(langTyped);

  return (
    <SuspenseWithLoader>
      <TranslationProvider dict={dict}>
        <ClerkProvider localization={clerkLocaleMap[langTyped]}>
          <html lang={lang}>
            <body>
              <ThemeProvider theme={theme}>
                <CssBaseline />
                <header>
                  <SuspenseWithLoader>
                    <Header lang={langTyped} />
                  </SuspenseWithLoader>
                </header>
                <SnackbarProvider>{children}</SnackbarProvider>
              </ThemeProvider>
            </body>
          </html>
        </ClerkProvider>
      </TranslationProvider>
    </SuspenseWithLoader>
  );
}
