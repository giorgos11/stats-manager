import { elGR, enUS } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { CssBaseline, ThemeProvider } from "@mui/material";

import "./globals.css";

import theme from "@/theme/theme.constants.client";
import { Header } from "../components/Header/Header.component";
import { SuspenseWithLoader } from "../components/SuspenseWithLoader/SuspenseWithLoader.component";
import { TranslationProvider } from "../components/TranslationProvider/TranslationProvider.context";
import { getDictionary, TLocale } from "./dictionaries";

const clerkLocaleMap = {
  en: enUS,
  el: elGR,
};

interface IRootLayout {
  children: React.ReactNode;
  params: { lang: TLocale };
}

// export async function generateMetadata({ params }: IRootLayout) {
//   const { locale } = await params;
//   const t = await getTranslations({ locale });

//   return {
//     title: t("meta.title"),
//     description: t("meta.description"),
//     openGraph: {
//       title: t("meta.title"),
//       description: t("meta.description"),
//     },
//   };
// }

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "el" }];
}

export default async function RootLayout({ children, params }: IRootLayout) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <TranslationProvider dict={dict}>
      <ClerkProvider localization={clerkLocaleMap[lang]}>
        <html lang={"en"}>
          <body>
            <SuspenseWithLoader>
              <ThemeProvider theme={theme}>
                <CssBaseline />
                <header>
                  <Header lang={lang} />
                </header>
                {children}
              </ThemeProvider>
            </SuspenseWithLoader>
          </body>
        </html>
      </ClerkProvider>
    </TranslationProvider>
  );
}
