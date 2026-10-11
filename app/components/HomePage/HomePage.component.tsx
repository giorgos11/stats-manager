import { page } from "@/app/components/HomePage/HomePage.styles";
import { HomeAudience } from "@/app/components/HomePage/HomeAudience/HomeAudience.component";
import { HomeCustomMetrics } from "@/app/components/HomePage/HomeCustomMetrics/HomeCustomMetrics.component";
import { HomeFinalCta } from "@/app/components/HomePage/HomeFinalCta/HomeFinalCta.component";
import { HomeFooter } from "@/app/components/HomePage/HomeFooter/HomeFooter.component";
import { HomeHero } from "@/app/components/HomePage/HomeHero/HomeHero.component";
import { HomeHowItWorks } from "@/app/components/HomePage/HomeHowItWorks/HomeHowItWorks.component";
import { HomeSports } from "@/app/components/HomePage/HomeSports/HomeSports.component";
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
