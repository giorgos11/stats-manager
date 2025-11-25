import { elGR, enUS } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { CssBaseline, ThemeProvider } from "@mui/material";

import "./globals.css";

import theme from "@/theme/theme.constants.client";
import { Header } from "../components/Header/Header.component";
import { SnackbarProvider } from "../components/Snackbars/SnackbarProvider.context.client";
import { SuspenseWithLoader } from "../components/SuspenseWithLoader/SuspenseWithLoader.component";
import { TranslationProvider } from "../components/TranslationProvider/TranslationProvider.context";
import { dictionaryCodes, getDictionary, TLocale } from "./dictionaries";

const clerkLocaleMap = {
  en: enUS,
  el: elGR,
};

interface IRootLayout {
  children: React.ReactNode;
  params: Promise<{ lang: TLocale }>;
}

export async function generateMetadata({ params }: IRootLayout) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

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
  const dict = await getDictionary(lang);

  return (
    <SuspenseWithLoader>
      <TranslationProvider dict={dict}>
        <ClerkProvider localization={clerkLocaleMap[lang]}>
          <html lang={lang}>
            <body>
              <ThemeProvider theme={theme}>
                <CssBaseline />
                <header>
                  <SuspenseWithLoader>
                    <Header lang={lang} />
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
