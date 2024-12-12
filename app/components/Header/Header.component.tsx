import logo from "@/app/favicon.ico";
import { getUserByClerkID } from "@/utils/auth";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { CustomUserButton } from "../CustomUserButton/CustomUserButton.component.client";
import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher.component.client";

export const Header = async () => {
  const user = await getUserByClerkID();
  const t = await getTranslations();

  return (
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
        <Link href="/" as="image">
          <Image
            src={logo}
            alt="stats manager"
            width={24}
            height={24}
            priority
          />
        </Link>

        <Box
          sx={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
        >
          <SignedIn>
            <CustomUserButton user={user} />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in">
              <Typography>{t("header.signIn")}</Typography>
            </Link>
          </SignedOut>
          <LanguageSwitcher />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
