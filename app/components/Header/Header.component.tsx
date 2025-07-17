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
          <Image src={logo} alt="stats manager" width={24} height={24} />
        </Link>

        <Box
          sx={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
        >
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
