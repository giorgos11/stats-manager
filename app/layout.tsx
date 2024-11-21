import { ClerkProvider } from "@clerk/nextjs";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import "./globals.css";

export const metadata = {
  title: "Stats Manager",
  description:
    "Game stats, leagues, standings and every other stat you want to store, all of them in once place!",
};

import theme from "@/theme/theme.constants.client";
import { Header } from "../components/Header/Header.component";
import { SnackbarProvider } from "../components/Snackbars/SnackbarProvider.context.client";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <AppRouterCacheProvider>
            <ThemeProvider theme={theme}>
              <SnackbarProvider>
                <CssBaseline />
                <Header />
                {children}
              </SnackbarProvider>
            </ThemeProvider>
          </AppRouterCacheProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
