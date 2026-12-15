import {
  section,
  sectionInner,
} from "@/features/marketing/components/HomePage/home.shared.styles";
import {
  audienceCard,
  audienceGrid,
} from "@/features/marketing/components/HomePage/HomeAudience/HomeAudience.styles";
import { HomeSectionHeader } from "@/features/marketing/components/HomePage/HomeSectionHeader/HomeSectionHeader.component";
import { sportIconBox } from "@/features/marketing/components/HomePage/HomeSportCard/HomeSportCard.styles";
import { IHome } from "@/types/dictionary";
import CheckIcon from "@mui/icons-material/Check";
import CoPresentOutlinedIcon from "@mui/icons-material/CoPresentOutlined";
import Diversity3Icon from "@mui/icons-material/Diversity3";
import SportsIcon from "@mui/icons-material/Sports";
import { Box, Typography } from "@mui/material";
import { ReactNode } from "react";

interface IHomeAudience {
  home: IHome;
}

const cards: { key: "friends" | "organizers" | "coaches"; icon: ReactNode }[] =
  [
    { key: "friends", icon: <Diversity3Icon color="primary" /> },
    { key: "organizers", icon: <SportsIcon color="primary" /> },
    { key: "coaches", icon: <CoPresentOutlinedIcon color="primary" /> },
  ];

export const HomeAudience = ({ home }: IHomeAudience) => {
  return (
    <Box component="section" sx={{ ...section, bgcolor: "action.hover" }}>
      <Box sx={sectionInner}>
        <HomeSectionHeader
          eyebrowText={home.audience.eyebrow}
          title={home.audience.title}
          subtitle={home.audience.subtitle}
        />

        <Box sx={audienceGrid}>
          {cards.map(({ key, icon }) => {
            const card = home.audience.cards[key];
            return (
              <Box key={key} sx={audienceCard}>
                <Box>
                  <Box sx={{ ...sportIconBox, mb: 2 }}>{icon}</Box>
                  <Typography sx={{ fontWeight: 700, fontSize: "18px" }}>
                    {card.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mt: 1, display: "block", lineHeight: 1.6, mb: 1 }}
                  >
                    {card.body}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    mt: "auto",
                    pt: 2,
                    borderTop: 1,
                    borderColor: "divider",
                  }}
                >
                  <CheckIcon color="success" sx={{ fontSize: 16 }} />
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontWeight: 500 }}
                  >
                    {card.note}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};
