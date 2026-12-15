import { HomeAudience } from "@/features/marketing/components/HomePage/HomeAudience/HomeAudience.component";
import { HomeCustomMetrics } from "@/features/marketing/components/HomePage/HomeCustomMetrics/HomeCustomMetrics.component";
import { HomeFinalCta } from "@/features/marketing/components/HomePage/HomeFinalCta/HomeFinalCta.component";
import { HomeFooter } from "@/features/marketing/components/HomePage/HomeFooter/HomeFooter.component";
import { HomeHero } from "@/features/marketing/components/HomePage/HomeHero/HomeHero.component";
import { HomeHowItWorks } from "@/features/marketing/components/HomePage/HomeHowItWorks/HomeHowItWorks.component";
import { page } from "@/features/marketing/components/HomePage/HomePage.styles";
import { HomeSports } from "@/features/marketing/components/HomePage/HomeSports/HomeSports.component";
import { IRootDictionary } from "@/types/dictionary";
import { Box } from "@mui/material";

interface IHomePage {
  dict: IRootDictionary;
}

export const HomePage = ({ dict }: IHomePage) => {
  const { home } = dict;

  return (
    <Box sx={page} component="main">
      <HomeHero home={home} dict={dict} />
      <HomeSports home={home} supportedTypes={dict.supportedTypes} />
      <HomeHowItWorks home={home} />
      <HomeCustomMetrics home={home} />
      <HomeAudience home={home} />
      <HomeFinalCta home={home} />
      <HomeFooter dict={dict} />
    </Box>
  );
};
