import {
  dictionaryCodes,
  getDictionary,
  TLocale,
} from "@/app/[lang]/dictionaries";
import "@/app/[lang]/globals.css";
import { Header } from "@/app/components/Header/Header.component";
import { SnackbarProvider } from "@/app/components/Snackbars/SnackbarProvider.context.client";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { TranslationProvider } from "@/app/components/TranslationProvider/TranslationProvider.context";
import theme from "@/theme/theme.constants.client";
import { elGR, enUS } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { ReactNode } from "react";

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
  return dictionaryCodes.map((lang) => ({ lang }));
}

const RootLayoutWrapper = async ({ children, params }: IRootLayout) => {
  const { lang } = await params;
  const langTyped = lang as TLocale;
  const dict = await getDictionary(langTyped);
  return (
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
          <GoogleAnalytics
            gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""}
          />
        </html>
      </ClerkProvider>
    </TranslationProvider>
  );
};

export default async function RootLayout({ children, params }: IRootLayout) {
  return (
    <SuspenseWithLoader>
      <RootLayoutWrapper params={params}>{children}</RootLayoutWrapper>
    </SuspenseWithLoader>
  );
}
