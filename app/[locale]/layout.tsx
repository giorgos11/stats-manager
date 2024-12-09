import { routing } from "@/i18n/routing";
import { elGR, enUS } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import "./globals.css";

import { getTranslations } from "next-intl/server";

import theme from "@/theme/theme.constants.client";
import { Locale } from "@/types/locale";
import { connection } from "next/server";
import { Header } from "../components/Header/Header.component";
import { SnackbarProvider } from "../components/Snackbars/SnackbarProvider.context.client";

const clerkLocaleMap = {
  en: enUS,
  el: elGR,
};

export async function generateMetadata({}) {
  const t = await getTranslations();

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    openGraph: {
      title: t("meta.title"),
      description: t("meta.description"),
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface IRootLayout {
  children: React.ReactNode;
  params: { locale: Locale };
}

export default async function RootLayout({ children, params }: IRootLayout) {
  await connection(); //TODO: check if this is needed when version is stable

  const { locale } = await params;
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <ClerkProvider localization={clerkLocaleMap[locale]}>
      <html lang={locale}>
        <body>
          <NextIntlClientProvider messages={messages}>
            <AppRouterCacheProvider>
              <ThemeProvider theme={theme}>
                <SnackbarProvider>
                  <CssBaseline />
                  <Header />
                  {children}
                </SnackbarProvider>
              </ThemeProvider>
            </AppRouterCacheProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
