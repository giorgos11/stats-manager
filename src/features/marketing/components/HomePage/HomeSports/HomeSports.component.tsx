import { HomeSectionHeader } from "@/features/marketing/components/HomePage/HomeSectionHeader/HomeSectionHeader.component";
import { HomeSportCard } from "@/features/marketing/components/HomePage/HomeSportCard/HomeSportCard.component";
import { sportsGrid } from "@/features/marketing/components/HomePage/HomeSports/HomeSports.styles";
import {
  section,
  sectionInner,
} from "@/features/marketing/components/HomePage/home.shared.styles";
import { prefixedOptions } from "@/constants/tableTypes";
import { IHome, ISupportedTypes } from "@/types/dictionary";
import { TTableType } from "@/types/tableType";
import { Box } from "@mui/material";

interface IHomeSports {
  home: IHome;
  supportedTypes: ISupportedTypes;
}

const sportTagsMap: Record<Exclude<TTableType, "custom">, string[]> = {
  football: ["Goals", "Assists", "Clean Sheets"],
  basketball: ["PTS", "REB", "3PM"],
  tennis: ["Sets", "Aces", "Ladders"],
  volley: ["Kills", "Digs", "Sets"],
};

export const HomeSports = ({ home, supportedTypes }: IHomeSports) => {
  return (
    <Box component="section" id="sports" sx={section}>
      <Box sx={sectionInner}>
        <HomeSectionHeader
          eyebrowText={home.sports.eyebrow}
          title={home.sports.title}
          subtitle={home.sports.subtitle}
        />

        <Box sx={sportsGrid}>
          {prefixedOptions.map((type) => (
            <HomeSportCard
              key={type}
              type={type}
              title={supportedTypes[type]}
              description={home.sports.descriptions[type]}
              cta={home.sports.cta[type]}
              tags={sportTagsMap[type]}
            />
          ))}
          <HomeSportCard
            type="custom"
            title={supportedTypes.custom}
            description={home.sports.descriptions.custom}
            cta={home.sports.cta.custom}
            tags={["Custom Formula", "Bespoke Metrics"]}
            customBadge={home.sports.customBadge}
          />
        </Box>
      </Box>
    </Box>
  );
};
