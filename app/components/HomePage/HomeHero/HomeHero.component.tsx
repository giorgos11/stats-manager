import {
  badge,
  heroAccent,
  heroContent,
  heroSection,
  heroSubtitle,
  heroTitle,
  trustText,
} from "@/app/components/HomePage/HomeHero/HomeHero.styles";
import {
  ctaRow,
  primaryCta,
  pulseDot,
  secondaryCta,
  sectionInner,
} from "@/app/components/HomePage/home.shared.styles";
import { HomePreview } from "@/app/components/HomePage/HomePreview/HomePreview.component";
import { IHome, IRootDictionary } from "@/types/dictionary";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import { Box, Button, Typography } from "@mui/material";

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

          <Typography sx={heroSubtitle}>{home.subtitle}</Typography>

          <Box sx={ctaRow}>
            <Button
              href="/create"
              variant="contained"
              color="primary"
              startIcon={<AddCircleOutlinedIcon />}
              sx={primaryCta}
            >
              {home.ctaCreate}
            </Button>
            <Button
              href="#how-it-works"
              variant="outlined"
              startIcon={<PlayCircleOutlinedIcon />}
              sx={secondaryCta}
            >
              {home.ctaHowItWorks}
            </Button>
          </Box>

          <Typography sx={trustText}>{home.trust}</Typography>
        </Box>

        <HomePreview home={home} dict={dict} />
      </Box>
    </Box>
  );
};
