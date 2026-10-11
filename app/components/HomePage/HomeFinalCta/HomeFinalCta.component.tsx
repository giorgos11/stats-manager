import {
  ctaRow,
  primaryCta,
  secondaryCta,
} from "@/app/components/HomePage/home.shared.styles";
import {
  finalCtaInner,
  finalCtaSection,
  perkRow,
} from "@/app/components/HomePage/HomeFinalCta/HomeFinalCta.styles";
import { sectionTitle } from "@/app/components/HomePage/HomeSectionHeader/HomeSectionHeader.styles";
import { SignInWrapper } from "@/app/components/SignInWrapper/SignInWrapper.component";
import { IHome } from "@/types/dictionary";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import MilitaryTechOutlinedIcon from "@mui/icons-material/MilitaryTechOutlined";
import { Box, Button, Chip, Typography } from "@mui/material";
import Link from "next/link";
import { Suspense } from "react";

interface IHomeFinalCta {
  home: IHome;
}

export const HomeFinalCta = ({ home }: IHomeFinalCta) => {
  const { finalCta } = home;
  const perks = [
    finalCta.perks.noInstall,
    finalCta.perks.shareLink,
    finalCta.perks.freeMetrics,
  ];

  return (
    <Box component="section" id="create-competition" sx={finalCtaSection}>
      <Box sx={finalCtaInner}>
        <Chip
          icon={<MilitaryTechOutlinedIcon sx={{ fontSize: 16 }} />}
          label={finalCta.badge}
          variant="outlined"
          sx={{ color: "primary.light", borderColor: "primary.dark" }}
        />
        <Typography
          component="h2"
          sx={{ ...sectionTitle, fontSize: { xs: "1.75rem", sm: "2.75rem" } }}
        >
          {finalCta.title}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ fontSize: { xs: "1rem", sm: "1.15rem" }, maxWidth: 560 }}
        >
          {finalCta.subtitle}
        </Typography>
        <Box sx={ctaRow}>
          <Link href="/create" style={{ textDecoration: "none" }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddCircleOutlinedIcon />}
              sx={primaryCta}
            >
              {finalCta.ctaCreate}
            </Button>
          </Link>

          <Suspense>
            <SignInWrapper>
              <Link href="/sign-in" style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  sx={{
                    ...secondaryCta,
                    bgcolor: "transparent",
                    borderColor: "grey.700",
                    color: "common.white",
                    "&:hover": { bgcolor: "grey.800", borderColor: "grey.600" },
                  }}
                >
                  {finalCta.ctaSignIn}
                </Button>
              </Link>
            </SignInWrapper>
          </Suspense>
        </Box>
        <Box sx={perkRow}>
          {perks.map((perk) => (
            <Box
              key={perk}
              sx={{ display: "flex", alignItems: "center", gap: 0.75 }}
            >
              <CheckCircleOutlinedIcon color="success" sx={{ fontSize: 16 }} />
              <span>{perk}</span>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
