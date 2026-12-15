import {
  ctaRow,
  primaryCta,
  pulseDot,
  secondaryCta,
  sectionInner,
} from "@/features/marketing/components/HomePage/home.shared.styles";
import {
  badge,
  heroAccent,
  heroContent,
  heroSection,
  heroSubtitle,
  heroTitle,
  trustText,
} from "@/features/marketing/components/HomePage/HomeHero/HomeHero.styles";
import { HomePreview } from "@/features/marketing/components/HomePage/HomePreview/HomePreview.component";
import { IHome, IRootDictionary } from "@/types/dictionary";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";

interface IHomeHero {
  home: IHome;
  dict: IRootDictionary;
}

export const HomeHero = ({ home, dict }: IHomeHero) => {
  return (
    <Box component="section" sx={heroSection}>
      <Box sx={sectionInner}>
        <Box sx={heroContent}>
          <Box sx={badge}>
            <Box sx={pulseDot} />
            <span>{home.badge}</span>
          </Box>

          <Typography component="h1" sx={heroTitle}>
            {home.headline}
            <br />
            <Box component="span" sx={heroAccent}>
              {home.headlineAccent}
            </Box>
          </Typography>

          <Typography sx={heroSubtitle} component="h2">
            {home.subtitle}
          </Typography>

          <Box sx={ctaRow}>
            <Link href="/create" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddCircleOutlinedIcon />}
                sx={primaryCta}
              >
                {home.ctaCreate}
              </Button>
            </Link>
            <Link href="#how-it-works" style={{ textDecoration: "none" }}>
              <Button
                variant="outlined"
                startIcon={<PlayCircleOutlinedIcon />}
                sx={secondaryCta}
              >
                {home.ctaHowItWorks}
              </Button>
            </Link>
          </Box>

          <Typography sx={trustText}>{home.trust}</Typography>
        </Box>

        <HomePreview home={home} dict={dict} />
      </Box>
    </Box>
  );
};
