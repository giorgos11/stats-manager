import {
  footer,
  footerBottom,
  footerBrand,
  footerGrid,
  footerHeading,
  footerLink,
} from "@/features/marketing/components/HomePage/HomeFooter/HomeFooter.styles";
import { SignInWrapper } from "@/features/auth/components/SignInWrapper/SignInWrapper.component";
import { IRootDictionary } from "@/types/dictionary";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
import { Suspense } from "react";

interface IHomeFooter {
  dict: IRootDictionary;
}

export const HomeFooter = ({ dict }: IHomeFooter) => {
  const { home } = dict;

  return (
    <Box component="footer" sx={footer}>
      <Box sx={footerGrid}>
        <Box sx={footerBrand}>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 1.5 }}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: 1.5,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <QueryStatsIcon sx={{ fontSize: 18 }} />
            </Box>
            <Typography
              color="text.primary"
              sx={{ fontWeight: 700, fontSize: "16px" }}
            >
              {dict.siteName}
            </Typography>
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", maxWidth: 360, mb: 2, lineHeight: 1.6 }}
          >
            {home.footer.blurb}
          </Typography>
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ fontFamily: "monospace" }}
          >
            © 2026 {home.footer.rights}
          </Typography>
        </Box>

        <Box>
          <Typography sx={footerHeading}>{home.footer.product}</Typography>
          <Link href="#sports" style={{ textDecoration: "none" }}>
            <Typography component="span" sx={footerLink} variant="caption">
              {dict.supportedTypes.football}
            </Typography>
          </Link>
          <Link href="#sports" style={{ textDecoration: "none" }}>
            <Typography component="span" sx={footerLink} variant="caption">
              {dict.supportedTypes.basketball}
            </Typography>
          </Link>
          <Link href="#custom-metrics" style={{ textDecoration: "none" }}>
            <Typography component="span" sx={footerLink} variant="caption">
              {home.nav.customMetrics}
            </Typography>
          </Link>
        </Box>

        <Box>
          <Typography sx={footerHeading}>{home.footer.features}</Typography>
          <Link href="#how-it-works" style={{ textDecoration: "none" }}>
            <Typography component="span" sx={footerLink} variant="caption">
              {home.nav.howItWorks}
            </Typography>
          </Link>
          <Link href="#product-preview" style={{ textDecoration: "none" }}>
            <Typography component="span" sx={footerLink} variant="caption">
              {home.preview.standings}
            </Typography>
          </Link>
          <Link href="#custom-metrics" style={{ textDecoration: "none" }}>
            <Typography component="span" sx={footerLink} variant="caption">
              {dict.actions.customStats}
            </Typography>
          </Link>
        </Box>

        <Box>
          <Typography sx={footerHeading}>{home.footer.account}</Typography>
          <Suspense>
            <SignInWrapper>
              <Link href="/sign-in" style={{ textDecoration: "none" }}>
                <Typography component="span" sx={footerLink} variant="caption">
                  {dict.header.signIn}
                </Typography>
              </Link>
            </SignInWrapper>
          </Suspense>
          <Link href="/create" style={{ textDecoration: "none" }}>
            <Typography component="span" sx={footerLink} variant="caption">
              {home.ctaCreateShort}
            </Typography>
          </Link>
        </Box>
      </Box>

      <Box sx={footerBottom}>
        <Typography variant="caption">{home.footer.tagline}</Typography>
      </Box>
    </Box>
  );
};
