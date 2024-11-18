import { ClerkProvider, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import {
  AppBar,
  CssBaseline,
  ThemeProvider,
  Toolbar,
  Typography,
} from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import Image from "next/image";
import Link from "next/link";

import "./globals.css";

export const metadata = {
  title: "Stats Manager",
  description:
    "Game stats, leagues, standings and every other stat you can think of all in once place!",
};

import logo from "@/app/favicon.ico";
import theme from "@/theme/theme.constants.client";
import { SnackbarProvider } from "./components/Snackbars/SnackbarProvider.context.client";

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
                <AppBar component="nav" position="static">
                  <Toolbar
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid",
                      borderColor: "grey.800",
                      bgcolor: "grey.900",
                    }}
                  >
                    <Link href="/">
                      <Image
                        src={logo}
                        alt="stats manager"
                        width={24}
                        height={24}
                      />
                    </Link>
                    <SignedIn>
                      <UserButton />
                    </SignedIn>
                    <SignedOut>
                      <Link href="/sign-in">
                        <Typography>Sign in</Typography>
                      </Link>
                    </SignedOut>
                  </Toolbar>
                </AppBar>

                {children}
              </SnackbarProvider>
            </ThemeProvider>
          </AppRouterCacheProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
