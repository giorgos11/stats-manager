import { HomeSectionHeader } from "@/app/components/HomePage/HomeSectionHeader.component";
import { HowItWorksStepCard } from "@/app/components/HomePage/HowItWorksStepCard.component";
import { section, sectionInner, stepsGrid } from "@/app/components/HomePage/HomePage.styles";
import { IHome } from "@/types/dictionary";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import RuleOutlinedIcon from "@mui/icons-material/RuleOutlined";
import { Box } from "@mui/material";

interface IHomeHowItWorks {
  home: IHome;
}

const steps = [
  {
    key: "create" as const,
    number: "01",
    icon: <RuleOutlinedIcon color="primary" fontSize="small" />,
  },
  {
    key: "participants" as const,
    number: "02",
    icon: <GroupsOutlinedIcon color="primary" fontSize="small" />,
  },
  {
    key: "track" as const,
    number: "03",
    icon: <InsightsOutlinedIcon color="primary" fontSize="small" />,
  },
];

export const HomeHowItWorks = ({ home }: IHomeHowItWorks) => {
  return (
    <Box component="section" id="how-it-works" sx={{ ...section, bgcolor: "action.hover" }}>
      <Box sx={sectionInner}>
        <HomeSectionHeader
          eyebrowText={home.howItWorks.eyebrow}
          title={home.howItWorks.title}
          subtitle={home.howItWorks.subtitle}
        />

        <Box sx={stepsGrid}>
          {steps.map(({ key, number, icon }) => {
            const step = home.howItWorks.steps[key];
            return (
              <HowItWorksStepCard
                key={key}
                number={number}
                title={step.title}
                body={step.body}
                note={step.note}
                icon={icon}
              />
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};
