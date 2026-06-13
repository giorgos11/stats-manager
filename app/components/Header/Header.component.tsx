import {
  actionsBox,
  toolbar,
} from "@/app/components/Header/Header.styles";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import logo from "@/app/favicon.ico";
import { getUserByClerkID } from "@/utils/auth";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const CustomUserButton = dynamic(() =>
  import("../CustomUserButton/CustomUserButton.component.client").then(
    (mod) => mod.CustomUserButton,
  ),
);
const LanguageSwitcher = dynamic(() =>
  import("../LanguageSwitcher/LanguageSwitcher.component.client").then(
    (mod) => mod.LanguageSwitcher,
  ),
);

interface IHeader {
  lang: TLocale;
}

export const Header = async ({ lang }: IHeader) => {
  const user = await getUserByClerkID();
  const dict = await getDictionary(lang);

  return (
    <AppBar component="nav" position="static">
      <Toolbar sx={toolbar}>
        <Link href="/">
          <Image src={logo} alt="stats manager" width={24} height={24} />
        </Link>

        <Box sx={actionsBox}>
          <SignedIn>
            <CustomUserButton user={user} lang={lang} />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in">
              <Typography>{dict.header.signIn}</Typography>
            </Link>
          </SignedOut>
          <LanguageSwitcher lang={lang} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
