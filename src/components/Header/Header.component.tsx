import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import {
  actionsBox,
  brandLink,
  brandText,
  createButton,
  navLink,
  navLinks,
  toolbar,
} from "@/components/Header/Header.styles";
import logo from "@/app/favicon.ico";
import { getUserByClerkID } from "@/services/auth";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import { AppBar, Box, Button, Chip, Toolbar, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const CustomUserButton = dynamic(() =>
  import("@/features/auth/components/CustomUserButton/CustomUserButton.component.client").then(
    (mod) => mod.CustomUserButton,
  ),
);
const LanguageSwitcher = dynamic(() =>
  import("@/components/LanguageSwitcher/LanguageSwitcher.component.client").then(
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
    <AppBar component="nav" position="sticky" elevation={0}>
      <Toolbar sx={toolbar}>
        <Box
          sx={{ display: "flex", alignItems: "center", gap: { xs: 2, md: 4 } }}
        >
          <Link href="/" style={{ textDecoration: "none" }}>
            <Box sx={brandLink}>
              <Image
                src={logo}
                alt="stats manager logo"
                width={28}
                height={28}
              />
              <Typography sx={brandText}>{dict.siteName}</Typography>
            </Box>
          </Link>

          <Box sx={navLinks} component="nav">
            <Link href={`/${lang}/#sports`} style={{ textDecoration: "none" }}>
              <Typography sx={navLink}>{dict.home.nav.sports}</Typography>
            </Link>
            <Link
              href={`/${lang}/#how-it-works`}
              style={{ textDecoration: "none" }}
            >
              <Typography sx={navLink}>{dict.home.nav.howItWorks}</Typography>
            </Link>
            <Link
              href={`/${lang}/#custom-metrics`}
              style={{ textDecoration: "none" }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <Typography sx={navLink}>
                  {dict.home.nav.customMetrics}
                </Typography>
                <Chip
                  size="small"
                  label={dict.home.nav.customMetricsNew}
                  color="primary"
                  sx={{ height: 18, fontSize: "10px", fontWeight: 700 }}
                />
              </Box>
            </Link>
          </Box>
        </Box>

        <Box sx={actionsBox}>
          <SignedIn>
            <CustomUserButton user={user} lang={lang} />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in" style={{ textDecoration: "none" }}>
              <Typography sx={navLink}>{dict.header.signIn}</Typography>
            </Link>
          </SignedOut>
          <Link href="/create" style={{ textDecoration: "none" }}>
            <Button
              variant="contained"
              color="primary"
              size="small"
              startIcon={<AddCircleOutlinedIcon />}
              sx={createButton}
              aria-label={dict.home.ctaCreateShort}
            >
              <Box
                component="span"
                sx={{ display: { xs: "none", sm: "inline" } }}
              >
                {dict.home.ctaCreateShort}
              </Box>
            </Button>
          </Link>
          <LanguageSwitcher lang={lang} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
